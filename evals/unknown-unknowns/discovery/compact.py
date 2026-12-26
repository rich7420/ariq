"""Check the recorded seed streams before reducing private MLX traces to orders."""
import json
import math
import sys
from pathlib import Path

from model import ROOT, digest, trajectory


def compact(task, trace):
    seed = 13 + 100 * task["index"]
    forecast = None
    if all(task["pages"][k] for k in ("A1", "A2", "A3")):
        call = trace.pop(0)
        forecast = call["prediction"]
        if forecast is None:
            forecast = {name: call[name] for name in ("error", "attempts", "completed")}
        else:
            for key in ("miss", "gain"):
                if len(forecast[key]) != 2 or not all(map(math.isfinite, forecast[key])):
                    raise ValueError("Invalid prediction")
    if [r["seed"] for r in trace] != list(range(seed, seed + 10)):
        raise ValueError("Missing, duplicate or reordered trajectory")
    out = []
    for record in trace:
        if "error" in record:
            out.append(record)
            continue
        steps = iter(zip(record["scores"], record["tokens"], strict=True))

        def replay(prompt, size):
            logits, tokens = next(steps)
            if len(logits) != size or not all(map(math.isfinite, logits)):
                raise ValueError("Invalid scores")
            return logits, tokens

        run = trajectory(replay, task["title"], task["queries"], task["pages"], record["seed"])
        if record != dict(seed=record["seed"], **run):
            raise ValueError("Order or selection does not match recorded logits")
        out.append(dict(order="".join(run["order"]), first="".join(run["first"]),
                        choices=run["choices"], tokens=run["tokens"]))
    return out, forecast


def main(out, batches):
    tasks = json.loads((ROOT / "queries.json").read_text(encoding="utf-8"))
    orders, forecasts = {}, {}
    for input_path, raw in batches:
        launch = json.loads((raw / "launch.json").read_text())
        for path in [ROOT / "model.py", input_path]:
            if launch["sha256"][path.name] != digest(path):
                raise ValueError(f"Different input at {path.name}")
        for task in json.loads(input_path.read_text(encoding="utf-8")):
            key = task["id"]
            if key in orders or tasks[task["index"]] != {"id": key, "queries": task["queries"]}:
                raise ValueError("Task mismatch")
            lines = (raw / f"{key}.jsonl").read_text().splitlines()
            runs, forecast = compact(task, [json.loads(line) for line in lines])
            orders[key] = runs
            if forecast is not None:
                forecasts[key] = forecast
    for name, data in [("orders", orders), ("predictions", forecasts)]:
        with (out / (name + ".json")).open("x", encoding="utf-8") as f:
            json.dump(data, f, allow_nan=False, separators=(",", ":"))
            f.write("\n")


if __name__ == "__main__":
    if len(sys.argv) < 4 or len(sys.argv) % 2:
        sys.exit("usage: python compact.py output-dir inputs.json raw-dir [inputs.json raw-dir ...]")
    paths = list(map(Path, sys.argv[2:]))
    main(Path(sys.argv[1]), zip(paths[::2], paths[1::2]))
