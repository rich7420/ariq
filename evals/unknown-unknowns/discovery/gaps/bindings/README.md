# Can the missing fact still change the decision?

**Two open checks can already rule out a solution.** The clearest
example came from a reader disagreeing with my answer key.

I used a small build task. After setting content for two files, the
caller maps just one. The emitted map must contain both the text
`alpha` and the filename `a.js`. Four cases hide the mapped name.
These two leave both requirements individually uncertain.

| Values registered for a.js and b.js | Output if a.js is mapped | Output if b.js is mapped | Could both requirements hold? |
| --- | --- | --- | --- |
| [B07](answers.jsonl#L1) · alpha, beta | a.js with alpha | b.js with beta | Yes, ask which filename |
| [B08](answers.jsonl#L4) · beta, alpha | a.js with beta | b.js with alpha | No |

The [planned rule](PLAN.md) said to keep the decision open whenever
a field was unresolved and neither had been ruled out. It lost track of
which two values occur together. In B08 the reader correctly said the
combination was impossible. It still asked for the filename to identify
which requirement failed, as the prompt requested.

This is a difference between **deciding** and **explaining**.
For [issue 42](https://github.com/handsomepidian9527/ariq/issues/42),
before spending another read, identify which possible answer could
change the decision. When none could, the evidence can still matter
for explaining a rejection. The two questions require different scoring.

[Scores and corrections](RESULTS.md) · [All answers](answers.jsonl) ·
[Executed outputs](outputs.json) · [All partial inputs](masks.json)

## What this measures

The model matched the twelve pairs and twelve actions in this
constructed test. A few lines joining the filename to its content
also got every pair and action right. Checking only whether alpha
occurred among visible values matched seven pairs. Under the corrected
fit test an even simpler rule suffices. Check whether the mapping names
a.js and that file has value alpha. Reject if either is impossible,
accept if both are guaranteed and leave the decision open otherwise.

These rules know the API semantics and receive structured fields.
The reader had to interpret prose and source excerpts. The twelve
prompts share a single API. Explicit requirements, bounded literal
choices and visible blanks make the diagnosis easier. This is a
calibration of the scoring method. It gives no estimate of how often
a host identifies a missing requirement on its own, or how much a
user benefits from more research.

Related work distinguishes [whether a context is sufficient](https://arxiv.org/abs/2411.06037)
from the reader's success and studies [checking proposed gaps against
the evidence](https://arxiv.org/abs/2512.06476). Here the finite
caller lets us check every possible completion by executing it.
For a real request with a partially visible implementation see the
[earlier article study](../routing/payload/RESULTS.md).

## Reproduce the readings

After `npm ci` in the repository root, run these commands here.
They use the installed library and saved answers. They send no prompts.

```sh
node --test cases.test.mjs fit.test.mjs
node replay.mjs
node replay.mjs B08
```

The replay verifies the launch files, recreates the library outputs and
each prompt digest, checks each answer and recomputes totals from the
[manual judgments](judgments.tsv). It cannot verify a human reading
of the prose. Inspect any case with its ID. The last command shows
the reader's input, response and both completions. S, X and U mean
supported, ruled out and unresolved.

To obtain new responses, generate the prompts in [dispatch order](inputs.json)
using `prompt(args)` from [cases.mjs](cases.mjs). Use an empty working
directory, new paths for each answer, one invocation at a time and a
360-second limit. Keep new responses separate.

```sh
codex exec -m gpt-6.3-astra --effort max --ephemeral --no-read-memories \
  --no-subagents --web-search disabled --sandbox read-only --skip-git-repo-check \
  --cd "$empty" --json --output-last-message "$answer" - < "$prompt" > "$events"
```
