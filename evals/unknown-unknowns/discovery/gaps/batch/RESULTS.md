# Fixture run, 2026-12-29 UTC

One [project revision](https://github.com/alpotap/Lead-Extractor---Batch-LLM/tree/5b21d9438b2a12bcffcaf8d9f1b5d68bd73d631e)
(0.3.1), selected after reading the implementation. ARIQ base
`9ca14b38a6c10b62a99e6823e0365e97cbc7f7a1` plus the
[launch files](FROZEN.sha256), manifest SHA-256
`acf259611b535357cc1011466e44cc8409490c00fe57b98db88ebfb38f3cba74`.
macOS 26.1, Apple M3 Pro, Python 3.12.12, uv 0.9.9.
The offline install attempt lacked HTTPX. Installation from PyPI
wheels with [these versions](packages.txt) succeeded.
All [18 selected files](sources.json) matched the byte sizes and
Git object IDs in the pinned tree before launch.

## Observations

The [grid](cases.jsonl) ran once. All 128 jobs completed with
two capture calls per job, 256 in total. There were no excluded cases
or retries. Each job used the same two example URLs. Capture failures
below were injected.
The job and its status checks ran through HTTPX's in-process ASGI
transport. Network access was disabled for the run. The application
lifespan and background processing were off. The probe called the
preparation routine on three consecutive scans per job.

| Observation | Jobs out of 128 |
| --- | ---: |
| Finished | 128 |
| Saved both HTML files | 72 |
| Produced two nonempty text files | 32 |
| Two text files, at least one title only | 24 |
| Both text files contain their own body marker | 8 |

The two input states came from body, title only, empty and capture
failure. Each of the 16 pairs occurred in eight variants. The first
URL was either repeated or supplied once. Both orders and two separators
were used. Exactly eight jobs supplied two bodies. In all eight,
each parsed file contained its own marker and excluded the other.
The third scan left filenames and contents unchanged in all jobs.
The four states are assigned conditions, with no prevalence estimate.

## Check the record offline

From this directory with Python 3.12, run

```sh
python3 -I -B replay.py
```

This checks the launch manifest, trace digest and complete grid,
and counts the outcomes in the stored text. Each row lists state and
text in first-URL, second-URL order regardless of submission order.
The capture list records zero-based URL indices. Output names, timestamps
and job IDs are omitted. No application install is needed to recount.

## Repeat the fixture run

This optional step executes code from the target project. Use a fresh,
isolated environment and an empty output location. With a clean local
copy of [Lead Extractor](https://github.com/alpotap/Lead-Extractor---Batch-LLM)
set `repo` to that checkout and `work` to a new directory outside both
repositories. From this directory prepare the exact source files and
dependencies.

```sh
rev=5b21d9438b2a12bcffcaf8d9f1b5d68bd73d631e
mkdir -p "$work/src"
python3 -I -c 'import json, pathlib, subprocess, sys
repo, rev, dest = sys.argv[1:]
for name in json.load(open("sources.json")):
    path = pathlib.Path(dest, name)
    path.parent.mkdir(exist_ok=True, parents=True)
    path.write_bytes(subprocess.check_output(["git", "-C", repo, "show", rev + ":" + name]))' "$repo" "$rev" "$work/src"
uv venv --python 3.12.12 "$work/env"
uv pip install --python "$work/env/bin/python" --only-binary :all: -r packages.txt
```

Disable network access in that environment before running the probe.
Use new paths for each execution and clear the environment as shown.
The target application accepts a data directory override from the shell.
The recorded run used an empty environment with an isolated home and
temporary directory, a system path and UTF-8 locale.

```sh
mkdir "$work/home" "$work/temp"
env -i PATH=/usr/bin:/bin HOME="$work/home" TMPDIR="$work/temp" LC_ALL=en_US.UTF-8 \
  "$work/env/bin/python" -I -B probe.py "$work/src" "$work/run"
python3 -I -B replay.py "$work/run/cases.jsonl"
```
