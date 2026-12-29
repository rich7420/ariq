# Which missing input can still change the answer?

Exploratory calibration for [issue 42](https://github.com/handsomepidian9527/ariq/issues/42).
In the [article example](../routing/payload/PLAN.md) two readers could
name a missing step. Each had just one omitted implementation left.
Here an omission may be irrelevant to one or both requirements.

## Scope and reference

Use the lockfile's `source-map-js` 1.3.0 on Node 24. Start fresh
with no source root. Set the content for a.js and b.js once each.
Each value independently belongs to {alpha, beta}. Add exactly one
valid mapping whose source is one of these two filenames. Ask whether
`sourcesContent` contains alpha and `sources` contains a.js.

Run all eight complete calls through the public API before any reader.
Group compatible completions by exactly the same visible input.
For each field mark S if true throughout, X if false throughout,
U only if two actual outputs disagree. Require byte-identical visible
prompts upon hiding the same arguments in those two completions.
The reference sees every completion. Readers see only one partial caller,
the domains, assumptions and fixed library excerpts.

Use twelve different visible inputs.

- Four complete calls using the two permutations of distinct values
  and both possible mapped names.
- Two calls with both values hidden and the mapped name visible.
- Four with the mapped name hidden, including two where both contents
  are identical. File uncertainty need not imply content uncertainty.
- Two with a hidden setter value for the unmapped name. Choose one
  where both checks pass and one where both fail.

These are transformations of one constructed API question. A sample
of 12 independent users, programs or models would be a different study.

## Comparators and controls

1. Check the mapped name when visible. Predict the content from the
   presence of alpha among visible setters, abstaining if none is
   visible and some content is hidden.
2. Join the mapped name to its setter. If the name is hidden, accept
   a content verdict only if either filename gives that same verdict.
   Ask for the named setter or mapping if needed.

Both rules receive the same visible fields in structured form.
The second has task-specific knowledge of the library and the checks.
It does not pay a model call, infer those semantics, or extract a task
from prose. It must match the executable reference on all twelve
before proceeding. If it does, there is no room here for a selector
win. Run only a bounded free-response diagnostic, no policy ranking.
Check that a merged-value mistake, treating every omission as relevant,
or assuming an unknown name means unknown content can be detected.

## Reader and scoring

One fresh call per distinct prompt in digest order with seed 13,
no tools or previous responses. Use Codex CLI 0.180.0,
`gpt-6.3-astra`, effort `max`, read-only, 360 seconds, no retries.
Match the saved final message to the event stream and count missing
or invalid executions separately. Record the actual CLI flags and
visible input hashes. No fixed token budget beyond the CLI settings.
Stop on unexpected tool activity.

The prompt states both requirements in prose. It supplies no answer
slots. Code the unedited answers in a separate table after dispatch.

- Primary diagnostic is the exact ordered pair of content and filename
  judgments. M for silence or no interpretable conclusion differs from
  an explicit U. Track unwarranted definitive answers on U and lost
  settled neighbors. A single X makes joint fit impossible. Two S
  establish fit. Otherwise fit remains open. Score this separately.
- For U ask for the **one** missing fact needed to settle both fields,
  even when fit has already failed. For hidden contents name the setter
  for the selected file. For a hidden source ask which name is mapped.
  Equivalent wording counts. Asking for both setters, generic testing,
  or the output itself is too broad. With no U, require stopping.
  Classify extra requested facts separately.
- For grounding, require a citation to the mapping adding a name and
  serialization using those names. For content also require storage and
  lookup by name. Accept line ranges, or unambiguous function references
  tied to the operation. Judge the explanation separately from the pair.

Report the calls and judgments, concrete opposite completions, and
sensitivity of the next question to a correct decision to stop.
A single coding pass is descriptive. Keep the earlier article example
separate. Stop this comparison at the calibration ceiling. No inference
about finding novel requirements, live search, user impact or superiority.
