# Do the other explicit obstacles survive a source check?

This is a post-hoc audit under [issue 1](https://github.com/handsomepidian9527/ariq/issues/1).
Two earlier readings of [V137](DOCUMENTS.md#question-31208)
agreed on a manual step. I later found that [its implementation](../gaps/batch/README.md)
takes multiple URLs. Keep that discovery case separate. It had
more reads and an offline fixture run. The original study assessed
the shown documents and retains all original scores.

## Cases and budget

Take every other candidate with two `blocked` grades in
[outcomes.json](outcomes.json) at
[4b978ad](https://github.com/rich7420/ariq/tree/4b978adb8475c17bc62a48030a42c2603c6f4ef3/evals/unknown-unknowns/discovery/workflow).
Three remain, covering two [task cards](queries.json). Count
candidate–question pairs, shared questions and unavailable documents
separately. No additions or replacements.

Use the [recorded revisions](DOCUMENTS.md). Read the original excerpts
and one recursive path listing per revision. Choose up to three new
files per candidate, logging the path and reason before each request.
Start from the likely entry point for the disputed behavior, then
follow the implementation or check a plausible alternative.
Read at most 256 KiB per file. Count failed or oversized choices
against the cap. Retain unresolved cases. Only inspect public text.
Do not execute the projects or call a model to select or grade files.

## Two separate questions per candidate

1. Does the implementation require the stated step on the cited route?
   Record supported, contradicted or unresolved.
2. Is there a concrete alternative at that revision that avoids the step
   and implements the task card? Require a reachable path with positive
   evidence for the inputs and result. Report demonstrated or unverified.

The two answers can coexist. A dependency or missing example alone
cannot settle behavior. Apply these criteria before any new source read.

- V013, [43222](DOCUMENTS.md#question-43222). Check whether the
  annotation export path excludes PDF. Trace the available formats and
  the filtered dataset. A qualifying alternative must save just the
  matches across documents to one PDF. Viewing PDFs is insufficient.
- V025, [85153](DOCUMENTS.md#question-85153). Check whether the local
  HTML to PDF command requires a Chrome installation. Distinguish
  needing a browser executable from needing an installer. Finding a
  browser on a path or having one installed leaves the installer
  question open. A portable alternative must show a usable command
  with local input and chosen PDF destination.
- V110, the same question. Check whether PDF output requires a print
  dialog. Separate building a print page from opening a dialog and
  from writing a PDF without interaction. An HTML-only result leaves
  the dialog requirement open. Apply the same local path and
  installation criteria as for V025.

Report the original grades, pinned evidence, bytes and limits. No rate
estimate, comparison of search policies or extrapolation from the
discovery case.
