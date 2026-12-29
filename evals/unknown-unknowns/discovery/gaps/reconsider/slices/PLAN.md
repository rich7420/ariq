# Does the default file read show the previous answer's citations?

One post-hoc application diagnostic for [V083-2](../answers.jsonl#L8).
The earlier packets used a 16 KiB prefix, which covered all 495 lines
of [this source file](https://github.com/scroco/xanpdfscrollview/blob/604ff6b06e800bce90ff5264b4aba51d3139331a/Classes/XANPDFScrollView.m).
I know the outcome and the cited line numbers. Hold the project, path
and commit fixed. Do not change the primary scores or add a project.

Use the built [PR 43 revision](https://github.com/rich7420/ariq/commit/9a461f32af1bda0e7cf0552fe83a59e735771a39)
over MCP stdio. Use standard depth, full output, anonymous configuration
and an offline GitHub Contents response with the pinned source bytes.
All file fetches use this response. Read no other path. Run no
candidate code. Record the bundle digest and every call.

1. Send an ordinary `ariq_read_file` request with no line arguments.
   In the same session request the first unseen line to the end.
2. In a fresh session request `maxLines: 600`, the allowed maximum.
3. Compare all full 400-line windows on this file. Reuse the ordinary
   first read. Send starts 2 through 96 once each with no specified
   end or max, using a separate session per start. Start 96 corresponds
   to the final window and depends on knowing the length.

Measure literal availability of the *whole cited ranges* for zoom
(269–284, 427–474, 478–492) and initial fit (385–414). Also record
registration and handler visibility separately. Check the numbered
lines against the source text, permalink, truncation flag, gaps,
request and file counts, session bytes charged and UTF-8 bytes of the
returned content. Show cumulative coverage and charges for the
two-call route. Wrapped content excludes the remainder of the response.
Fixture requests incur no network traffic.

Check all 96 offsets once as a finite set. A second runtime replay
is a reproducibility check. Stop on an invalid response, retain the
failed run, and record any corrections separately. No new model calls.
The first 400 lines already contain zoom controls. Incomplete citation
coverage cannot establish a wrong recommendation or the necessity of
any specific lines to infer a conflict.
