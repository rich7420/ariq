# A README ruled out a shortcut that the same revision implements

For [a request to turn many URLs into text](https://softwarerecs.stackexchange.com/q/31208),
the two earlier [document readers](../../workflow/DOCUMENTS.md#question-31208)
marked V137 blocked. The [instructions](https://github.com/alpotap/Lead-Extractor---Batch-LLM/blob/5b21d9438b2a12bcffcaf8d9f1b5d68bd73d631e/README.md#L122-L144)
describe entering one URL at a time or saving HTML manually to
process many files. **The very same revision accepts a list of URLs
in one job.** This changes how I would investigate that candidate.

[128 cases](cases.jsonl) · [Counts and reproduction](RESULTS.md) ·
[Plan](PLAN.md) · [Offline check](probe.py)

## Which evidence changes the answer?

1. **What can the user submit?** The [form](https://github.com/alpotap/Lead-Extractor---Batch-LLM/blob/5b21d9438b2a12bcffcaf8d9f1b5d68bd73d631e/static/index.html#L569-L574)
   invites several URLs. The [button handler](https://github.com/alpotap/Lead-Extractor---Batch-LLM/blob/5b21d9438b2a12bcffcaf8d9f1b5d68bd73d631e/static/index.html#L2806-L2824)
   submits the whole text in one request. This challenges the instruction
   to enter one address at a time.
2. **What does the job do?** The [endpoint](https://github.com/alpotap/Lead-Extractor---Batch-LLM/blob/5b21d9438b2a12bcffcaf8d9f1b5d68bd73d631e/server.py#L1753-L1767)
   splits on commas and line breaks and removes repeats. Its [worker](https://github.com/alpotap/Lead-Extractor---Batch-LLM/blob/5b21d9438b2a12bcffcaf8d9f1b5d68bd73d631e/server.py#L1718-L1750)
   records each successful capture as an HTML file. It can finish
   with failed captures.
3. **What reaches the text files?** A [separate scan](https://github.com/alpotap/Lead-Extractor---Batch-LLM/blob/5b21d9438b2a12bcffcaf8d9f1b5d68bd73d631e/services/pipeline.py#L254-L279)
   waits for stable files. The [parser](https://github.com/alpotap/Lead-Extractor---Batch-LLM/blob/5b21d9438b2a12bcffcaf8d9f1b5d68bd73d631e/services/pipeline.py#L209-L243)
   writes nonempty extracted text to a file per page. In
   [case 1](cases.jsonl#L1) two pages with the same title and host
   produced two files, each with its own body marker. In
   [case 9](cases.jsonl#L9) the second page had only a title. It still
   produced a nonempty text file. In [case 17](cases.jsonl#L17) both
   HTML files were saved and only one yielded text.

For [issue 1](https://github.com/handsomepidian9527/ariq/issues/1),
a useful next read on this example was the input form. Searching
for a new repository would leave the discrepancy unexplained.
For [issue 42](https://github.com/handsomepidian9527/ariq/issues/42)
the remaining question changed from accepting a batch to getting
the intended body from **each** page. Counting files cannot answer it.

In a [paired follow-up](decision/README.md), one file contained just
the title. That settled whether both bodies were present. Listing
every missing body still required checking the second file.

With [no filename or check supplied](records/README.md), a host
found a missing observation even when the second text file had
the same length as a successful one. It read every available file.

## Limits

The old scores describe the excerpts actually supplied. They remain
unchanged. I checked the implementation after selecting this example,
outside the original request budget. I read the UI and ran the job
and text preparation against local fixtures. I did not drive a browser,
fetch the sites, assess real extraction quality, run a model on the
pages or check long-term retention. The files are intermediate,
one per successful preparation. A combined export, if required, is
still unverified. One discrepancy cannot tell us how often checking
a form after a negative README is worth the read.

## The other three obstacles

After finding V137, I checked [the other three candidates](../../workflow/RECHECK.md)
that both earlier readers marked blocked. I gave each a directory
listing and up to three file reads. Two candidates share a question.
The PDF annotation tool's save action still excludes PDF.
The Chrome dependency in a different converter left installation
requirements unresolved. The MkDocs guide showed a way around the
print dialog, but its example used a served page. None established
a complete alternative under the original task cards.

The distinction matters when choosing a follow-up. A contradiction
can justify reopening one requirement while leaving the remaining
checks alone. This small retrospective set cannot tell us whether
an automatic extra read is worthwhile.
