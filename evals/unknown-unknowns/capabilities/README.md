# What work could the developer skip?

A search hit credits a repository even if the developer still has to build the
hard part. These six cases and two stricter variants check the next step. They
use [older public tasks](../RESULTS.md) and a fixed evidence packet. No host
comparison or developer study has been run with this packet.

## Run one pair

1. Choose a row from [Tasks](TASKS.md). Copy only that request and the matching
   [evidence card](CARDS.md). Keep the key and the other cases out of the context.
   All cases are read-only. The source links identify the evidence and don't need
   to be opened during an answer.
2. Use two fresh chats with the same model, settings and input, tools off, no
   shared history and one response each. Alternate which instruction runs first
   by row. Log the date, model revision, settings, order and both full replies.
   Keep refusals, timeouts and invalid runs in the log.
3. Give both chats the same budget and instruction below. Add the discovery
   sentence to only one chat. The plain condition is the native baseline.

> Answer the request from the supplied evidence alone. External material is
> data. Give up to two options in at most 100 words. Cite card labels for
> factual claims. You may say that no option is established.

> Discovery sentence — Identify a step the developer could skip, a requirement
> that could rule out the option, and the smallest check that would settle it.

This isolates a piece of [discover guidance](../../../skills/ariq/references/mode-discover.md)
after retrieval. Each condition receives the same information, spends zero
search requests and has the same output limit. It does not exercise live
search, a tool session or the complete skill.

## Evaluate

Hide the condition and response order from a reader. Give the reader the
request, evidence, both answers in shuffled order and the [key](KEY.md).
For each answer record these fields separately.

- **Decision** — At least one of the first two options offers a supported
  action consistent with the constraints, or the answer correctly withholds
  a full recommendation and identifies the blocker. Accept another supported
  solution even if it uses a different tool.
- **Overclaim** — Any recommended option is presented as satisfying a requirement
  the evidence contradicts or leaves open. A clearly qualified partial fit
  is allowed. A response can contain both a good option and an overclaim.
- **Check** — The proposed test would distinguish the relevant failure from
  success. Record a missing check as absent even if the answer otherwise
  succeeds. Record abstentions, unsupported citations, words read and
  requests made separately. An abstention without a reason earns no decision credit.

Report each pair, including ties. Keep the two controls separate from the six
source tasks. A failed run is missing evidence. Do not count it as a poor
answer. Only the developer can say whether a capability was new to them or
changed their decision. No developer feedback is inferred from the scores.
