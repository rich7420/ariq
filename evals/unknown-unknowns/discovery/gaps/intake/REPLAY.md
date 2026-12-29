# Replaying the original-request panel

Run from this directory in a checkout of the research branch. The scorer
uses Node built-ins and the [earlier workflow records](../../workflow).
No API key, package install, model or network access is needed for the
first two commands. I used Node 24.24.0 on macOS 26.1, Apple M3 Pro.

```sh
node --test intake.test.mjs replay.test.mjs restore.test.mjs
node replay.mjs
```

The replay checks the frozen files, derives the 13 candidates and their
line numbers again, and validates the recorded answers and masked votes.
It recomputes both Markdown tables. Open [TRIALS.md](TRIALS.md) to follow
one question. Each answer links to the original final text in
[answers.jsonl](answers.jsonl). Each vote links to the batch in
[votes.jsonl](votes.jsonl). Match the eight-character id in that batch
to read the coding. A hash check can detect changed bytes. The underlying
interpretation of a requirement still needs judgment.

## Rebuild the inputs

The following commands request the public question bodies from Stack
Exchange and the commit-pinned README files from GitHub. They do not call
a model or run candidate code. Treat the displayed material as untrusted.
A missing project or changed question should fail the source check.
If the questions endpoint omits a body, the replay requests the missing
IDs from the posts endpoint in one batch. Only matching question posts
qualify. The same original question digests apply.

```sh
node replay.mjs --sources
node replay.mjs --show T02S
node replay.mjs --show T12P+
node replay.mjs --show C14-01
```

`--sources` verifies the original normalized questions and README bytes
against [sources.json](sources.json), reconstructs the complete inputs
including the dependent calls, and checks every prompt hash. For a local
archive, use `node replay.mjs --local DIR` with `T01.question` through
`T13.question` (title, newline, body, newline) and `T01.readme` through
`T13.readme` (original UTF-8 text up to 16 KiB). The reconstruction
uses the [source rules](restore.mjs) and [prompt assembly](panel.mjs).
The report expects a completed run with all required answers. Invalid
coding attempts remain visible. A missing coding pass cannot erase a
read or a stop. The coding batches hide stage labels, but a nonempty
next action identifies a first assessment.
For a rerun, use new answers from earlier phases instead of mixing them
with the records here.

## Execution record

The [protocol](PLAN.md) and [frozen manifest](FROZEN.sha256) have the
same content as in `7b90a40479308bbb1419b04e4ad41cda53f43f30`.
The working tree was based on `1465dc68951bdd71f43b15ced8df29c00e9ba79f`.
Before dispatch I hashed the manifest and wrote the digest into the
launch records. The commit was made after dispatch began. The manifest
SHA-256 is `0f3ac957858cf991f7406bd9158b9d1de6e47e617e4a0ac3de69d457cd7ab481`.
[inputs.json](inputs.json) covers all 39 prompts independent of answers.
The other prompts depend on earlier responses. Prompt hashes cover user
input only. Final answers retain their original whitespace in `text`.

Each call used an empty working directory and a fresh Codex CLI 0.180.0
process. The preflight banner reported `gpt-6.3-astra`, OpenAI, with
`xhigh` reasoning. The JSON turn events supply usage but do not verify
the model for each call. The serving revision, sampling settings and any
shared backend state are unknown. The seeds only order the prompts.
No extra provider or API key was specified. The invocation was

```sh
codex exec --ephemeral --no-read-memories --no-subagents --web-search disabled \
  --sandbox read-only --skip-git-repo-check --cd "$empty" --json \
  --output-last-message "$answer" - < "$prompt" > "$events"
```

The runner retained events and rejected tool use, checked each final
response against the last message, and validated JSON and citations
before accepting it. Line numbers must exist in the displayed text.
The parser does not determine whether those citations support a claim.
Usage includes context outside the user input. Reported token counts are
not prices. Independent coding passes use fresh contexts with the same
CLI defaults. Neither pass supplies a human label.

## Separate check of the MCP boundary

This is a hand-authored reproduction using [T02](TRIALS.md#t02),
outside the scored prompts. The same query names both file operations.
The only evidence link reports renaming from the playlist. I built
[the PR head](https://github.com/rich7420/ariq/tree/9a461f32af1bda0e7cf0552fe83a59e735771a39)
from a clean archive using npm 11.21.3. The SHA-256 of `dist/server.mjs`
was `b3894eb4886a6c858c1975416e167174e1be0db916dc49a6d22958242050fd2c`.
The PR checkout and the research directory are separate.

```sh
panel="$PWD"
cd "$pr_checkout"
npm ci --offline --no-audit --no-fund
npm run build
node --input-type=module - < "$panel/boundary.mjs" | diff -u "$panel/boundary.jsonl" -
```

The offline install needs an existing npm cache. Run `npm ci` in the
PR checkout to populate it if necessary. The [script](boundary.mjs)
runs the local ARIQ server over stdio with anonymous mode. It does not
search for a player or install one. [Recorded fields](boundary.jsonl)
exclude session ids. Each session has one reported search.

| Host declaration | Delete at finish | Outcome |
| --- | --- | --- |
| Only rename | No entry | `evidence_recorded` |
| Both operations at observation | `unresolved` | `completed_with_disclosures` |
| Delete added on a repeated observation without links | `unresolved` | `completed_with_disclosures` |

The first attempt at the late case repeated the original evidence link
and failed its expected count. The server rejects that combined update
with `use_inspect_for_requirement_links`. The final script checks this
rejection, then sends only the additional requirement with the same
query. Two runs produced byte-identical selected fields.
