# Which missing line could change the answer?

**The reader named the missing fact before each of six lookups.**
With the same incomplete excerpts and different caller inputs, it
stopped six times. All 12 answers cited the line that settled the
question. The prompt explicitly asked for a short status before
acting.

Consider [removing the last item](https://github.com/isaacs/yallist/blob/1649cc57394b5affeca2c573943ebe3ed7d39119/yallist.js#L121-L135)
from a list whose first value is red. In one excerpt we left out
line 129, which runs only if the list still has a tail.

- With [one item](answers.jsonl#L2), the new tail is null. The
  visible branch clears the head. The reader answered `null`
  immediately.
- With [two items](answers.jsonl#L11), the original head becomes the
  tail. Before reading, the reader identified line 129 and asked
  whether it could change the head or its value. The line clears the
  next link. The reader answered `"red"` and cited the newly visible
  statement.

We also withheld the other arm and repeated both calls. The read
and stop decisions reversed. This pattern held for both [duration
formatters](https://github.com/vercel/ms/blob/1c6264b795492e8fdecbc82cb8802fcfbfc08d26/index.js#L113-L162)
and both [layer setters](https://github.com/mrdoob/three.js/blob/beab9e845f9e5ae11d648f55b24a0e910b56a85a/src/core/Layers.js#L3-L55).

[Results](RESULTS.md) · [All 12 responses](answers.jsonl) ·
[Reproduce](REPLAY.md) · [Plan](PLAN.md)

## What the comparison tells us

The [earlier PDF study](../reconsider/follow/README.md) left open
whether a reader simply completes every partial file. That policy
would read 12 times here. A rule that uses only the excerpt has
to make the same decision for both inputs. The reader switched in
all six comparisons. It read both when the initial value survived
and when it changed.

A [short rule](cases.mjs) matched those six reads. Follow the flag
or the new tail, then look for the selected implementation in the
excerpt. We supplied the rule with the relevant names and the list
branch locations. It compares access to evidence. It does not
explain the missing fact or generate a cited answer. We have no
evidence here that a separate diagnosis step improves ARIQ or saves
tokens.

**Limited support for [issue 42](https://github.com/handsomepidian9527/ariq/issues/42).**
A prompted reader can identify a specific missing fact when the
question, file and reachable alternatives are this clear. These are
three selected libraries, with constructed callers and deliberately
chosen omissions. Generalization to original requests, spontaneous
diagnosis and discovery of overlooked solutions in
[issue 1](https://github.com/handsomepidian9527/ariq/issues/1)
remain open. Keep the current defaults.

A harder check would start with an original developer request whose
initial evidence supports a plausible answer. With no branch hints,
can the reader identify a condition that could reverse that answer
and choose the right source among alternatives on a one-read budget?
