"""Offline functional probe. Takes a pinned source directory and a new output path."""
import asyncio
import hashlib
import itertools
import json
from pathlib import Path
import sys
from unittest.mock import patch

import httpx


HERE = Path(__file__).resolve().parent
URLS = ("https://example.org/first", "https://example.org/second")
MARKERS = ("Iris petals", "Maple leaves")
STATES = ("body", "title", "empty", "failed")


def load(source):
    files = json.loads((HERE / "sources.json").read_bytes())
    for name, digest in files.items():
        path = source / name
        assert path.resolve() == path and hashlib.sha256(path.read_bytes()).hexdigest() == digest, name
    sys.path.insert(0, str(source))
    import server
    from services import pipeline, storage, web_capture
    return server, pipeline, storage, web_capture


def page(state, marker):
    if state == "failed":
        raise RuntimeError("No fixture response")
    if state == "empty":
        return "<html><body></body></html>"
    article = f"<article><p>{marker}</p></article>" if state == "body" else ""
    return f"<html><head><title>Shared title</title></head><body>{article}</body></html>"


async def run(app, out, states, reverse, separator, repeat):
    server, pipeline, storage, capture = app
    out.mkdir()
    storage.SETTINGS_PATH = out / "settings.json"
    storage.save_settings({**storage.DEFAULT_SETTINGS, "data_path": str(out / "data")})
    root = server._get_root()
    assert root == out / "data"
    ordered = list(reversed(URLS)) if reverse else list(URLS)
    supplied = ordered + ordered[:int(repeat)]
    calls = []

    async def capture_page(url, **kwargs):
        calls.append(url)
        i = URLS.index(url)
        return page(states[i], MARKERS[i])

    transport = httpx.ASGITransport(app=server.app)
    with patch.object(capture, "capture_rendered_html", capture_page):
        async with httpx.AsyncClient(transport=transport, base_url="http://testserver") as client:
            path = "/api/sources/url/jobs"
            reply = await client.post(path, json={"urls": separator.join(supplied)})
            start = reply.raise_for_status().json()
            async with asyncio.timeout(10):
                while True:
                    poll = await client.get(path + "/" + start["job_id"])
                    job = poll.raise_for_status().json()
                    if job["finished"]:
                        break
                    await asyncio.sleep(0.01)
    assert start["total"] == job["completed"] == job["total"] == 2
    assert sorted(calls) == sorted(URLS)
    assert [r["url"] for r in job["results"]] == ordered
    assert job["failed"] == states.count("failed") and job["saved"] == 2 - job["failed"]
    (out / "job.json").write_text(json.dumps(job) + "\n")
    incoming = root / "ingest" / "incoming"
    parsed = root / "ingest" / "parsed"
    paths = {}
    for row in job["results"]:
        i = URLS.index(row["url"])
        if states[i] == "failed":
            assert row["status"] == "failed"
            continue
        assert row["status"] == "saved"
        name = row["file"]
        assert (incoming / name).read_text() == page(states[i], MARKERS[i])
        paths[i] = name + ".parsed.txt"
    assert len(set(paths.values())) == job["saved"] == len(list(incoming.iterdir()))

    def scan():
        pipeline._prepare_incoming(root, pipeline.configure_logging(root))
        return {p.name: p.read_text() for p in parsed.iterdir()}

    assert not scan()
    texts = scan()
    assert texts == scan()
    assert texts.keys() <= set(paths.values())
    result = [texts.get(paths.get(i)) for i in range(2)]
    for i, text in enumerate(result):
        value = text or ""
        assert MARKERS[1 - i] not in value
        assert (MARKERS[i] in value) == (states[i] == "body")
    return dict(states=states, reverse=reverse, separator=separator, repeat=repeat,
                captured=[URLS.index(url) for url in calls], finished=job["finished"],
                saved=job["saved"], failed=job["failed"], text=result)


async def main(source, dest):
    if not __debug__ or not sys.flags.isolated:
        raise SystemExit("Run python -I -B probe.py SOURCE NEW_DIRECTORY with assertions enabled")
    app = load(source)
    dest.mkdir()
    grid = itertools.product(itertools.product(STATES, repeat=2), (False, True), ("\n", ","), (False, True))
    with (dest / "cases.jsonl").open("x") as log:
        for index, inputs in enumerate(grid):
            row = await run(app, dest / str(index), *inputs)
            print(json.dumps(row, separators=(",", ":")), file=log, flush=True)


if __name__ == "__main__":
    asyncio.run(main(*[Path(p).resolve() for p in sys.argv[1:]]))
