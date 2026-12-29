# Can one submission put two different page bodies into separate text files?

Post-hoc probe of [V137](../../workflow/DOCUMENTS.md#question-31208)
at [5b21d94](https://github.com/alpotap/Lead-Extractor---Batch-LLM/tree/5b21d9438b2a12bcffcaf8d9f1b5d68bd73d631e).
I chose it after seeing the contradiction between its instructions
and the code. Leave the two old README-only grades unchanged. Check
the narrower question about URL input and file contents separately
from whether the app meets every need in the original request.

## Evidence and design

The [instructions](https://github.com/alpotap/Lead-Extractor---Batch-LLM/blob/5b21d9438b2a12bcffcaf8d9f1b5d68bd73d631e/README.md#L122-L144)
describe one URL at a time or multiple saved HTML files.
The [page](https://github.com/alpotap/Lead-Extractor---Batch-LLM/blob/5b21d9438b2a12bcffcaf8d9f1b5d68bd73d631e/static/index.html#L569-L574)
offers several URLs. The [project test](https://github.com/alpotap/Lead-Extractor---Batch-LLM/blob/5b21d9438b2a12bcffcaf8d9f1b5d68bd73d631e/tests/test_server_url_fetch.py#L66-L90)
checks saved and failed counts with a fake capture function.
Does the text from each successful page reach its own file?

Send a single job through the pinned FastAPI application with an
in-process HTTP transport and fresh data directory per case. Substitute
fixture HTML for the browser capture, keeping the job logic and parser.
Call the incoming file scan explicitly, twice to observe stable files
and once more to check persistence through that scan. Do not run
the background service, language model, browser or live fetches.

Use two distinct URLs on the same host. Put a unique marker only in
each article body. Give pages with titles the same title. Cross four
outcomes per URL (body, title only, empty HTML, capture exception)
with both orders, newline or comma, with or without repeating the
first URL. This is an exhaustive 128-case synthetic grid. No sampling,
retries after a successful run, or population estimate.

## Observations

Check capture calls, returned counts and the exact mapping from
URL to saved HTML to text via the job's filename. Record the actual
text. For a body require the right marker and no other marker. A
finished job, two saved HTML files and two nonempty text files are
three progressively stronger proxies. Compare all three with both
markers present in their respective files. Check that the extra
scan preserves the files. Record any harness failure and retain its
attempt. These are intermediate artifacts. Nothing here tests live
delivery, extraction quality on arbitrary pages or retention after
further processing.
