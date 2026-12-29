# Two taps at registration. Still two after cropping?

**The host identified a gap in our own control question.** We had
expected it to stop. The [visible setting](https://github.com/scroco/xanpdfscrollview/blob/604ff6b06e800bce90ff5264b4aba51d3139331a/Classes/XANPDFScrollView.m#L278-L284)
requires two taps. But we asked how many taps the view requires
*with cropping enabled*. Before reading further, the
[host](focus.jsonl#L2) said it wanted to check whether the rest
of `updateLayout` changed that count.

That was a reasonable check. The [crop setter](https://github.com/scroco/xanpdfscrollview/blob/604ff6b06e800bce90ff5264b4aba51d3139331a/Classes/XANPDFScrollView.m#L258-L264)
calls the method. The supplied response stopped at line 400,
[inside the method](https://github.com/scroco/xanpdfscrollview/blob/604ff6b06e800bce90ff5264b4aba51d3139331a/Classes/XANPDFScrollView.m#L369-L424).
The host read through its end. The remaining lines contain no
further explicit assignment to the tap count. Its final answer
said two and cited only lines it already had. A reader following
those citations would still miss the end of the method.

We retained the missed stop. After seeing that result, we changed
just the question to ask how many taps were configured *at initial
registration*. This time the [host](registration.jsonl#L1) cited
lines 281–283 and stopped. That narrower observation is post-hoc.
It cannot establish why the first reader continued.

[All results](RESULTS.md) · [Reproduce](REPLAY.md) · [Original request](PLAN.md) ·
[Two focused questions](FOCUS.md) · [Narrower control](REGISTRATION.md)

## What this adds to the original request

In the four [recommendation sessions](answers.jsonl), the two readers
given lines 1–400 requested exactly 401–495. Each located the handler
and cited it when reporting that cropping still allowed double-tap
zoom. Both readers given all 495 lines stopped. All readers had the
file path, the endpoints and permission for one more call. The shorter
records also included a truncation message. Always finishing
a truncated file makes exactly the same choices on these four packets.
Requesting 600 lines on the first read would also expose the action
on this particular file in [one call](../slices/README.md).

The original task was to recommend a phone PDF reader. The four
answers all declined. With the [Android tag](https://softwarerecs.stackexchange.com/questions/19706/pdf-reader-that-zooms-to-omit-leftright-vertical-margins),
the documented iOS target may already settle that recommendation.
The prompt also asked about conflicts and missing evidence. The zoom
finding addresses that part of the request.

## What remains open

For [issue 42](https://github.com/handsomepidian9527/ariq/issues/42)
the strongest observation is a specific, checkable question the host
voiced before a read. In this example, evidence for an initial value
leaves open what happens after a user action. A reviewer can ask which
later operation could change the value and whether the cited passage
covers it.

The evidence for selective spending remains inconclusive. The planned
focused pair did not distinguish the reader from always finishing the
tail. The single post-hoc stop under narrower wording warrants a new
test on unrelated projects where a later operation sometimes does
and sometimes does not change the value. Keep the current defaults.
No new project or solution was discovered in this follow-up. It
measures neither human learning nor a general advantage for
[issue 1](https://github.com/handsomepidian9527/ariq/issues/1).
