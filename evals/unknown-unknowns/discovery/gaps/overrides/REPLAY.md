# Check the twelve records

From this directory, Node 20 or later. These commands need no
network access, model or third-party packages.

```sh
node --test score.test.mjs
node replay.mjs
```

[The replay](replay.mjs) checks the frozen inputs, joins each prompt
digest to one answer in dispatch order, checks the final text digests,
then recounts calls, line coverage, input pairs and costs.
[readings.json](readings.json) contains the manual coding of the
public status, final value and one decisive citation per response.
The script checks citation visibility and the recorded value against
the plan. Review [answers.jsonl](answers.jsonl) alongside the [rubric](PLAN.md)
to judge the coding. The script cannot decide what a sentence means.

`beforeRead` contains public commentary completed before the first
MCP file call, or before the final answer for a stop. `call` contains
the arguments, actual range, permalink, content digest and call
counters. The saved client arguments, server content, CLI tool event
and numbered source lines were compared for every read. The public
records omit local paths, thread IDs and private transport logs.

## Check the callers and the simple rule

Choose a **new** directory outside the checkout for `work`. Run
these commands here. The first downloads four exact source files
and compares their bytes and SHA-256 with [pins.json](pins.json).
The second executes the pinned library code and compares its results
to [values.json](values.json). The third recomputes the branch rule
using the actual excerpts and checks [its recorded choices](branch-reads.json).

```sh
mkdir "$work"
node --input-type=module - "$work" <<'JS'
import {writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {pins, source} from './cases.mjs';
const dir = process.argv[2];
for (const [key, p] of Object.entries(pins)) {
  const r = await fetch('https://raw.githubusercontent.com/' + p.repo + '/' + p.rev + '/' + p.path);
  if (!r.ok) throw Error(key + ' HTTP ' + r.status);
  writeFileSync(join(dir, p.local), Buffer.from(await r.arrayBuffer()), {flag: 'wx'});
  source(dir, key);
  console.log(key, p.sha256);
}
JS
node check.mjs "$work" | cmp - values.json
node replay.mjs "$work"
```

To inspect any input, replace `yallist-01` with a case ID.

```sh
node --input-type=module - "$work" yallist-01 <<'JS'
import {packets} from './cases.mjs';
const [dir, id] = process.argv.slice(2);
process.stdout.write(packets(dir).find(r => r.id === id).body);
JS
```

## Host settings

The study used independent CLI processes with a fresh anonymous
MCP server per request. See the [plan](PLAN.md) for limits. To
supply the same tool, build the [pinned server](../reconsider/slices/README.md#reproduce)
and launch it with `ARIQ_ANONYMOUS=1` and `ARIQ_OVERRIDE_FIXTURE`
set to the absolute path of the case's local input file.
Use `node --import ./fixture.mjs "$app/dist/server.mjs"` from here.
The fixture serves only that file at the recorded commit. Enable
only `ariq_read_file` in the host.

Each prompt went on stdin with the MCP configuration and an
empty working directory. The common CLI arguments were

```text
codex exec -m gpt-6.3-astra --effort max --ignore-user-config --ephemeral
  --no-read-memories --no-subagents --web-search disabled --sandbox read-only
  --skip-git-repo-check -c <MCP configuration> --cd <empty directory>
  --json --output-last-message <answer file> -
```

A fresh model run can give different answers. The earlier commands
verify the recorded run without starting a new one.
