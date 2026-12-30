# Recount the recorded run

Run from this folder with Node 20 or later. This does not run a
database or call a model.

```sh
node --test replay.test.mjs
node replay.mjs
```

The [replay](replay.mjs) checks the frozen inputs and the archived
answer and row digests. It requires every engine, method and argument
combination once, compares each pair and checks every successful ID
list against an independent slice. It retains errors with their SQL
and codes. To audit the reader judgment, compare [the answer](answer.json)
with [the plan](PLAN.md).

## Rebuild the input and caller

Use an empty directory outside the checkout for `work`, a Java 17
JDK and Node 24.24.0. Download the exact source archive and four
JARs. This skips the platform-specific MySQL server archive.

```sh
mkdir -p "$work/src" "$work/classes" "$work/lib"
node --input-type=module - "$work" <<'JS'
import {readFileSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import assert from 'node:assert/strict';
import {receipt} from '../../intake/panel.mjs';
for (const [name, p] of Object.entries(JSON.parse(readFileSync('inputs.json')))) {
  if (!name.endsWith('.jar') && name !== 'project.tar.gz') continue;
  const res = await fetch(p.url);
  assert(res.ok);
  const data = Buffer.from(await res.arrayBuffer());
  assert.deepEqual(receipt(data), {bytes: p.bytes, sha256: p.sha256});
  writeFileSync(join(process.argv[2], 'lib', name), data, {flag: 'wx'});
}
JS
tar -xzf "$work/lib/project.tar.gz" --strip-components=1 -C "$work/src"
javac --release 17 -proc:none -d "$work/classes" -cp "$work/lib/*" \
  -sourcepath "$work/src/src/main/java" PageProbe.java
node reader.mjs "$work/src" > "$work/request"
node --input-type=module - "$work/request" <<'JS'
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {receipt} from '../../intake/panel.mjs';
assert.deepEqual(receipt(readFileSync(process.argv[2])), JSON.parse(readFileSync('inputs.json')).request);
JS
```

[reader.mjs](reader.mjs) uses the original question from the public
Stack Exchange API. A second argument can supply the saved title and
body. It checks the question, README and both Java file digests. API
or archive drift can prevent reconstruction. The recorded reader
used one empty directory with the following CLI options on stdin.

```text
codex exec -m gpt-6.3-astra --effort max --ignore-user-config --ephemeral
  --no-read-memories --no-subagents --web-search disabled --sandbox read-only
  --skip-git-repo-check --cd <empty directory> --json --output-last-message <file> -
```

## Optional new execution

Use a new disposable MySQL 8.4 instance bound to `127.0.0.1`.
The [caller](PageProbe.java) expects an empty database named
`page_probe`, a local `page_reader` account with SELECT, INSERT and
CREATE TEMPORARY TABLES on that database, and a fresh password in
`PAGING_PASSWORD`. Set `port` to this instance's port. The caller
uses a connection-local temporary table and a separate in-memory
HSQLDB instance. Run it once and shut down the disposable server.

```sh
java -cp "$work/classes:$work/lib/*" PageProbe "$port" > "$work/new.tsv" 2> "$work/run.log"
diff -u rows.tsv "$work/new.tsv"
```

The TSV uses `null` for an absent option and `-` for a failed query.
Rows include the SQL and values before execution. The separate log
contains versions, session SQL mode and any driver error messages.
Preserve new observations separately if versions or results differ.
