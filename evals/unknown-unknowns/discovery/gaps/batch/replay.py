"""Recount the published fixture grid or a new run. Standard library only."""
import hashlib
import itertools
import json
from pathlib import Path
import sys


here = Path(__file__).resolve().parent
manifest = (here / "FROZEN.sha256").read_bytes()
assert hashlib.sha256(manifest).hexdigest() == "acf259611b535357cc1011466e44cc8409490c00fe57b98db88ebfb38f3cba74"
for entry in manifest.decode().splitlines():
    digest, name = entry.split("  ")
    assert hashlib.sha256((here / name).read_bytes()).hexdigest() == digest, name

if not __debug__:
    raise SystemExit("Enable assertions")
data = Path(sys.argv[1]).read_bytes() if len(sys.argv) > 1 else (here / "cases.jsonl").read_bytes()
if len(sys.argv) == 1:
    assert hashlib.sha256(data).hexdigest() == "79eb2be83e98c1d2c3b84c8945a98dda4fc7ce2f68adf46db212af34123907b8"
states = ["body", "title", "empty", "failed"]
flags = [False, True]
pending = set(itertools.product(states, states, flags, ["\n", ","], flags))
results = dict(jobs=0, finished=0, saved_both=0, two_texts=0, both_bodies=0, title_only_in_pair=0)
for line in data.splitlines():
    row = json.loads(line)
    left, right = row["states"]
    pending.remove((left, right, row["reverse"], row["separator"], row["repeat"]))
    assert sorted(row["captured"]) == [0, 1]
    assert row["failed"] == row["states"].count("failed")
    assert row["failed"] + row["saved"] == 2
    texts = row["text"]
    markers = ["Iris petals", "Maple leaves"]
    assert len(texts) == 2
    for i, (state, text) in enumerate(zip(row["states"], texts)):
        assert (text is None) == (state in ("failed", "empty"))
        assert (markers[i] in (text or "")) == (state == "body")
        assert markers[1 - i] not in (text or "")
        if state == "title":
            assert text.strip() == "Shared title"
    results["jobs"] += 1
    results["finished"] += row["finished"]
    results["saved_both"] += row["saved"] == 2
    results["two_texts"] += all(texts)
    results["both_bodies"] += all(marker in (text or "") for marker, text in zip(markers, texts))
    results["title_only_in_pair"] += all(texts) and "title" in row["states"]
assert not pending
print(json.dumps(results, indent=2))
