"""Create four local two-URL jobs with the same short field notes."""
import asyncio
import hashlib
import importlib.util
import json
from pathlib import Path
import sys


parent = Path(__file__).resolve().parents[1]
assert hashlib.sha256((parent / "probe.py").read_bytes()).hexdigest() == (
    "299262dfa24b0707552370a2d1aa371b15a1d6f3a142bcc8f56715f0e99cc8b1")
spec = importlib.util.spec_from_file_location("batch_probe", parent / "probe.py")
probe = importlib.util.module_from_spec(spec)
spec.loader.exec_module(probe)

notes = ("Six irises bloomed along the north bank this morning.",
         "The first maple leaf opened next to the footbridge today.")
menu = "Click here for account settings, support and information."
assert len(menu.encode()) == len(notes[1].encode())


def page(state, note):
    lead = f"<nav><p>{menu}</p></nav>" if state == "menu" else ""
    content = (f"<p>{note}</p>" if state == "body" else
               f'<svg width="600" height="30"><text x="4" y="20">{note}</text></svg>')
    html = ("<html><head><title>Field journal</title></head>"
            f"<body>{lead}<article>{content}</article></body></html>")
    return html.ljust(280)


async def collect(source, out):
    out.mkdir()
    probe.page, probe.MARKERS = page, notes
    app = probe.load(source)
    captured = {}
    for name, states in [("P", ("body", "body")), ("T", ("body", "svg")),
                         ("N", ("body", "menu")), ("F", ("svg", "body"))]:
        folder = out / name
        await probe.run(app, folder, states, False, "\n", False)
        job = json.loads((folder / "job.json").read_text())
        assert job["saved"] == 2 and job["finished"] and job["failed"] == 0
        del job["id"]
        files = {}
        for i, item in enumerate(job["results"]):
            alias = f"web_example_org_{i+1:02d}.html"
            stem = item["file"]
            item["file"] = alias
            root = folder / "data/ingest"
            html = (root / "incoming" / stem).read_text()
            text = (root / "parsed" / (stem + ".parsed.txt")).read_text()
            assert notes[i] in html and text.strip()
            files["data/ingest/incoming/" + alias] = html
            files["data/ingest/parsed/" + alias + ".parsed.txt"] = text
        files["job.json"] = json.dumps(job, indent=2) + "\n"
        captured[name] = files
    with (out / "records.json").open("x") as stream:
        json.dump(captured, stream, indent=2)
        stream.write("\n")


if __name__ == "__main__":
    if not __debug__ or not sys.flags.isolated:
        raise SystemExit("Use python -I -B capture.py PINNED_SOURCE NEW_PATH")
    asyncio.run(collect(*[Path(x).resolve() for x in sys.argv[1:]]))
