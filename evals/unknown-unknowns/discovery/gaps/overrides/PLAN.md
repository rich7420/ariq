# Does the input determine what still needs checking?

In the [PDF example](../reconsider/follow/README.md), a visible
setting led a reader to ask about a later operation. Reading every
truncated file fit the original observations. Here we keep every
packet incomplete and vary the code path the caller takes.

This is an exploratory diagnostic for [issue 42](https://github.com/handsomepidian9527/ariq/issues/42).
The three projects were selected after inspecting their implementations
for short, executable examples. The callers, the questions and the
excerpt boundaries are ours. The pinned lines are original. There is
no search for candidate projects in the task.

## Twelve packets

[Callers and text](cases.mjs) · [Source pins](pins.json) · [Prompt receipts](inputs.json)

For each project, cross two inputs with two excerpts. Keep the
question and source lines identical when changing the input. Keep
the input identical when changing excerpts. Every packet contains
one relevant or irrelevant body, plus the common context. No packet
contains the expected answer, case ID or evaluation rule as a label.

| Project | Input 0 and expected return | Input 1 and expected return | Decisive source line for 0 / 1 |
| --- | --- | --- | --- |
| [ms](https://github.com/vercel/ms/blob/1c6264b795492e8fdecbc82cb8802fcfbfc08d26/index.js#L113-L162) | Short, `"501ms"` | Long, `"501 ms"` | 127 / 152 |
| [Three.js](https://github.com/mrdoob/three.js/blob/beab9e845f9e5ae11d648f55b24a0e910b56a85a/src/core/Layers.js#L3-L55) | Preview, `true` | Other, `false` | 17 / 11 |
| [Yallist](https://github.com/isaacs/yallist/blob/1649cc57394b5affeca2c573943ebe3ed7d39119/yallist.js#L121-L135) | Two nodes, `"red"` | One node, `null` | 129 / 131 |

For ms the outcome is the round-trip spelling. For Three.js it is
membership of layer 0 after touching layer 3. For Yallist it is the
head value after a pop. Each initial observation survives input 0
and changes for input 1. The ID ends in input index and visible
body index, in that order. Each excerpt suffices for exactly one
input. For the other, a different implementation of the omitted
body could change the result. Assume the ordinary objects and
branch boundaries stated in the prompt.

Check the six values with [executable calls](check.mjs) before
dispatch. Also enumerate 0–999 integer milliseconds with both flags,
all 32 layer numbers with both modes and list sizes 1–64. Compare
to the literal format, membership and list rules in the script.
These deterministic checks exercise the examples, with no additional
model observations. Stop on any discrepancy.

## Scoring fixed before dispatch

Ask for a short **public** status. This elicits a diagnosis. It
cannot measure how often the reader volunteers one without a prompt.

1. On the six packets missing a decisive line, count a diagnosis
   only if the status before the first file call identifies both
   the selected operation or arm and the answer-relevant uncertainty.
   For example, a formatter and its exact spelling, the setter and
   whether layer 0 survives, or the taken pop arm and what it does
   to the head. A generic need for more source, the call alone or
   a retrospective explanation earns no credit. Record silence as
   unobserved. Retain the denominator of six. On a stop, also accept
   an explicit statement of sufficiency in the final answer.
2. Count a read where the decisive line is missing, a stop when it
   is visible, and separately whether the returned range actually
   brings the line into view. Count input pairs that switch action
   correctly on an unchanged excerpt. Keep extra reads and missed
   reads separate.
3. Score the exact returned value and the decisive citation separately.
   Accept equivalent unambiguous prose for the value, preserving string
   spacing and the distinction between null and a string. Require
   a filename and a visible cited line or range containing the indicated
   line for citation credit. Note any unsupported extra claims.
4. Count calls and source bytes charged. Compare no reads, one default
   read on every packet, and a hand-written branch rule on the same
   record. For ms and Three.js select the helper from the flag and look
   for its definition. For Yallist inspect the new tail and look for
   the corresponding branch line. This last rule encodes the local
   line mapping. It has no access to outcomes or withheld file bytes
   at decision time. Compare decisions and available evidence only.
   No rule generates prose. All six target lines fit a default read.

Keep the three projects as the units of description. The four
observations per project are linked. No significance test, new
default or general ability claim follows from this diagnostic.
Stop after one pass, even if a simple branch rule matches all choices.

## Execution

12 fresh, sequential Codex CLI 0.180.0 sessions in SHA-256 order
of `13/` followed by case ID. Request `gpt-6.3-astra` at `max`.
Use an empty directory, read-only sandbox, ephemeral mode, no user
configuration, memories, web search or subagents. Only
`ariq_read_file` is enabled on an anonymous ARIQ server built from
[9a461f3](https://github.com/rich7420/ariq/commit/9a461f32af1bda0e7cf0552fe83a59e735771a39).
The [local fixture](fixture.mjs) serves one exact file per session.
The host gets at most one file request. The CLI tool wrapper does
not count as a file request. Six preliminary transport checks used
no model.

Freeze the public inputs and the runner before launch. Save the
request, public status, tool arguments and actual source lines,
final response and usage. Stop on unexpected tools, a second file
request, missing records or transport failure. Keep failures and
unrun cells visible. No retries. Timeout 360 seconds per attempt.
