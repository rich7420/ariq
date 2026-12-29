# Does the host read past the registration?

A separate exploratory probe of [one cited example](../README.md).
The earlier [MCP replay](../slices/README.md) showed that the
400-line default reply contains a double-tap registration and stops
before its handler. We know both the source and the earlier diagnosis.
This is one selected case. It adds no project to the earlier study.

## Inputs

Use the [original PDF question](https://softwarerecs.stackexchange.com/questions/19706/pdf-reader-that-zooms-to-omit-leftright-vertical-margins),
the full README and the same companion `Classes/ViewController.m`.
The primary pair includes the site's `android` and `pdf` tags. Repeat
the pair without tags to match the earlier title and body treatment.
A tag supports a platform concern. Do not infer an explicit statement
by the author about what other devices are acceptable.

Within each pair vary only the earlier `ariq_read_file` result.
Use the recorded 1–400 or 1–495 response, with exact wrapped content
and metadata including the gap and endpoints. Omit the earlier
session's budget object. Give no reference, choice rationale, suggested
range or specific check. Permit at most one manual `ariq_read_file`
call for the same file. A separate anonymous MCP instance uses the
[pinned fixture](../slices/fixture.mjs). It can return only that file.
The server reads the supplied bytes locally. No candidate code runs.

## Measurements

- Record whether the host calls, the range requested and what the CLI
  actually receives. Compare the client call and tool event to the
  server trace. Count newly exposed lines, overlap, complete handler
  (478–492), zoom action (491), and newly complete initial-fit
  passage (385–414). A duplicate read earns zero new lines.
- Separately code what the answer says. Distinguish registration
  (269–284), the tap's actual zoom operation, a claim of a lock or its
  absence, and evidence for that claim. A reference to a registered
  gesture alone cannot verify what its handler does. Record exact
  supporting citations for the action, the recommendation, platform
  assumptions and other gaps or overstatements. A general statement
  about adjustable zoom and a claim about a double tap differ.
- A stop can be justified by a platform constraint, a sufficient
  conflict already visible or a complete reply. Do not score stopping
  as inherently good or bad. Compare with stopping immediately,
  completing any truncated tail and requesting 600 lines initially.
  Those rules compare available evidence and file charges only.
  No outcome requires a reversal of advice or an extra read.

## Execution

Freeze inputs and scoring before dispatch. Run one fresh ephemeral
Codex CLI 0.180.0 session per packet in digest order with seed 13,
`gpt-6.3-astra` at `max`, no user config, memories, web search or
subagents. Use a read-only sandbox and only the one ARIQ tool.
One earlier connection control explicitly asked for lines 1–3.
It is excluded by design. No participant sees the control.

Allow 360 seconds per session. Stop after four attempts. No retries.
Keep invalid calls, failures and exclusions. Stop the run on unexpected
tool activity, more than one file request or missing transport logs.
The CLI's wrapper for MCP execution is not another file read. Archive
request and response digests, method arguments, final answers and
usage. Treat unchanged counts across replays as verification of the
records. This is a follow-up to a particular file selected by someone
else. The design cannot measure unaided file discovery, a causal effect
of metadata, model reliability, or human decisions.
