"""Make a key-free score file without redistributing guesses or public question text."""
import hashlib
import json
import re
import sys
from pathlib import Path

from propose import LIMIT, digest, parse, trials


def words(text):
    return set(re.findall("[a-z0-9]+", text.lower()))


def compact(tasks, records, eos):
    rows = {}
    dictionary = {}
    for expected, item in zip(trials(tasks), records, strict=True):
        task, arm, seed, _ = expected
        if (task, arm, seed) != (item["id"], item["arm"], item["seed"]):
            raise ValueError("Unexpected trial")
        row = rows.setdefault(task, {"id": task})
        tokens = item["output"]
        if "error" in item:
            result = "error"
        else:
            if not tokens or len(tokens) > LIMIT or any(t in eos for t in tokens[:-1]):
                raise ValueError("Invalid token trace")
            ended = tokens[-1] in eos
            if not ended and len(tokens) != LIMIT:
                raise ValueError("Incomplete response")
            result = parse(item["text"], ended)
            if result != item["result"]:
                raise ValueError("Inconsistent response")
            if "/" in result:
                result = dictionary.setdefault(result, len(dictionary))
        row.setdefault(arm, []).append([result, item.get("input"), len(tokens)])
    for task in tasks:
        title = words(task["title"])
        row = rows[task["id"]]
        row["order"] = hashlib.sha256("\n".join(task["names"]).lower().encode()).hexdigest()
        row["overlap"] = [len(title & words(name)) for name in task["names"]]
    names = [[hashlib.sha256(s.encode()).hexdigest() for s in (name, name.split("/")[1])]
             for name in dictionary]
    return {"rows": list(rows.values()), "names": names}


if __name__ == "__main__":
    inputs, run, output = map(Path, sys.argv[1:])
    launch = json.loads((run / "launch.json").read_text())
    if digest(inputs) != launch["hashes"][inputs.name]:
        raise ValueError("Inputs changed since launch")
    with (run / "trials.jsonl").open() as handle:
        data = compact(json.loads(inputs.read_text()), map(json.loads, handle), launch["eos"])
    with output.open("x") as handle:
        json.dump(data, handle, separators=(",", ":"))
        handle.write("\n")
