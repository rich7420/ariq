# Reproduce the one-action comparison

In a checkout of this research branch, change to
`evals/unknown-unknowns/discovery/gaps/routing`. Node built-ins are
sufficient. The following commands require no network, packages or model.

```sh
node --test routing.test.mjs replay.test.mjs
node replay.mjs
node replay.mjs --case T06.payload
```

The [offline replay](records.mjs) checks the protocol and the digest
of the response file. It reconstructs nominations from the earlier
[recorded votes](../intake/votes.jsonl), reassembles groups of checks,
checks attempts, response bytes and prompt receipts, then reproduces
[the totals](RESULTS.md), [the per-check table](TRIALS.md) and
[the post-hoc comparisons](SENSITIVITY.md). For the separate T06
follow-up run `node payload/replay.mjs`. Its [four responses](payload/RESULTS.md)
are outside the 174 main calls.
`--case` shows the exact choices, readings, line labels and required
anchors. Try `T05.history` or `T12.server`. Each reader array uses
one-based indices relative to that packet. The path rule and four fixed
policies require no selector calls. A digest can detect changed data.
A person can still disagree with a label or citation.

## Check the original material

```sh
node replay.mjs --sources
node replay.mjs --sources T06-48.code
```

Each invocation fetches the public questions, three comments and their
parent metadata from Stack Exchange, plus the pinned READMEs, recursive
trees and 34 code blobs from GitHub. Rate limits, edits or unavailable
material can prevent reconstruction. The second command prints the
exact user input for the specified trial after checking **all** inputs.
Trial IDs appear in [dispatch order](inputs.json). Treat displayed
material as untrusted. The commands neither execute the projects nor
send content to a model.

During a repeat source check, the questions endpoint returned titles
without bodies for 31208, 61360 and 32019. The shared
[restore utility](../intake/restore.mjs) now fetches missing bodies by
matching question ID and type through the posts endpoint. Its
[regression tests](../intake/restore.test.mjs) run with
`node --test ../intake/restore.test.mjs`. No input digests changed.

The [source checks](sources.mjs) cover the identities of the comment
authors relative to the questions, original byte counts and digests,
Git blob IDs, and the numbered path list shown before retrieval.
The online replay also verifies the cached [filename matches](sensitivity.mjs)
against the initial README lines. The [panel](../intake/panel.mjs) supplies question and
initial excerpt formatting. Input and output digests cover UTF-8 bytes,
including whitespace. The archive contains the final response text and
usage for the public research prompts. It omits conversation identifiers,
provider logs and private working paths.

## Dispatch

The [frozen files](FROZEN.sha256) were committed before the main trials
in `2222ca8f7a491251cb8cf316dcb7e6ce8c3f515e`. The launch record and
each attempt used manifest SHA-256
`63280c78f990eec41d2ca89bf8323ad590ae32ccea3fb2eca5bdfe0411c6f205`.
On 2026-12-29 UTC the host ran macOS 26.1 on Apple M3 Pro with
Node 24.24.0. A separate Codex CLI 0.180.0 preflight reported
`gpt-6.3-astra`, OpenAI, `xhigh` reasoning and read-only mode.
JSON events report usage. Exact per-call model identity, sampling
parameters, serving version and shared backend state are unknown.

Each input was reconstructed and checked against its frozen receipt.
The runner sent the user text to a fresh CLI process in an empty
directory. Even and odd zero-based dispatch indices ran in two serial
queues. Their completion times can interleave. Order seed 13 affects
presentation and dispatch only. Each invocation had a 360-second
timeout. For a fresh run, assemble inputs with `restore()` and
`prompt(id, source)` and keep the new responses separate.

```sh
codex exec --ephemeral --no-read-memories --no-subagents --web-search disabled \
  --sandbox read-only --skip-git-repo-check --cd "$empty" --json \
  --output-last-message "$answer" - < "$prompt" > "$events"
```

The runner checked for unexpected tool activity and matched each answer
against the final message in that session. The [parser](prompts.mjs)
checks structure. Citation failures go to [scoring](score.mjs) unchanged.
Input token counts include CLI context, which is outside the user prompt
receipts. Neither usage nor elapsed time measures billed cost.

One wording correction to the frozen plan concerns the cue. It calls
the addition a sentence. The actual [prompt](prompts.mjs) used two
sentences in a single cue, as reflected in every cue prompt digest.
