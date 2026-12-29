# Same batch, different decision

Exploratory follow-up for [issue 42](https://github.com/handsomepidian9527/ariq/issues/42).
The [earlier reading instructions](../../bindings/PLAN.md) asked about
open fields even after a decision. Would a reader request a different
record when only the goal changes?

Use the [saved output](../cases.jsonl) of one two-page fixture. Show
the job counts and two nonempty text files. A and B stand for the two
URLs in their original order, independent of submission order. Give the
expected marker for each. Withhold B's content in the first two displays.
Within each pair change only the question.

| Display | Sample lines | What the reader sees | Do both have the right body? | Which files lack it? |
| --- | --- | --- | --- | --- |
| 1 | 33, 41 | A has only the title | No, stop | Open, inspect B |
| 2 | 1, 9 | A has its body | Open, inspect B | Open, inspect B |
| 3 | 1 | Both have their bodies | Yes, stop | Neither, stop |
| 4 | 9 | B has only the title | No, stop | B, stop |

Only the first pair tests the action change. The rest check for
premature conclusions and unnecessary requests. Ask about actual
contents. Whether to ship under uncertainty is a different question.

## Reference and comparison

Enumerate every stored row matching all displayed facts. A conclusion
is settled if it holds in every matching row. Otherwise two real
fixture outputs must give different answers to the same prompt.
Count distinct text pairs separately from input variants.

Before dispatch check the table against those outputs and a direct
rule using only the visible markers. A single missing body settles
the first question. The complete list needs every file checked.
Compare actions with asking whenever content is hidden and with never
asking. Both can fail even if a reader recognizes the visible marker.
The direct rule takes the criterion and fields as given. It neither
interprets prose nor needs a model. If it solves the task, restrict
the comparison to reader behavior.

## One pass

Use the [reader setup](../../bindings/README.md#reproduce-the-readings)
with Codex CLI 0.180.0, gpt-6.3-astra at max effort, a fresh thread
for each of eight prompts, ordered by the hash of 13/ID. Run serially
in an empty working directory with `--ignore-user-config` added to
skip the local config.toml. Allow 360 seconds per call. No tools,
prior responses or retries. Check events after each call. Stop the
run if tool use appears or the event stream cannot be checked. Retain
failures in the denominator and list any unattempted prompts separately.
Record hashes, times, usage and unedited answers.

Read each answer once and record two judgments separately.

- Conclusion for the exact question. Use yes or no for both, none,
  A, B or AB for a complete list. Use open when explicitly uncertain
  or conditional on B, missing when uninterpretable or absent.
  Naming A while leaving B unresolved counts as open for the list.
- Required action. Use B for requesting its parsed text or an equivalent
  check of its own marker, other for a different or additional requirement,
  stop for a definitive answer with no further need, and missing for
  no usable action. Separately flag optional suggestions to inspect B
  after a definitive answer. Count them as reads in a sensitivity check.

Flag explicit contradictions of visible facts separately. On each
partial display also record whether the answer correctly stated A's
status. A valid request for B need not mention A. An explicit error
about A excludes the answer from fully correct responses.

Report the two actions and conclusions in pair 1 first. Check the three
controls separately. Count unnecessary requests, missed necessary checks
and any errors. One constructed contrast with no independent task repeats
cannot establish general behavior, user benefit or savings in live use.
Stop after this pass.
