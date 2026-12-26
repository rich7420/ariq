# Can a model distinguish a miss from a recoverable miss?

Secondary diagnostic, specified while [collection](PLAN.md) was
running and before inspecting results. No extra searches. No change to
the primary analysis. The menu selector has no access to the scores.

Use all complete tasks with three nonempty ordinary pages, including
ordinary hits. Show Qwen3-0.6B the public question title, the three plain
queries and full repository names in rank order. No accepted links,
prior examples, descriptions or other pages. The model only sees the
ordinary prefix in logical order. Collection interleaves both scopes.

Ask two separate questions with fresh context. In both cases the target
is the GitHub repository linked by the accepted answer.

1. Is the target absent from all three supplied lists?
2. Is it absent **and** would it occur in the first ten if the second
   query also searched README text?

For each question present Yes/No as A/B and B/A. Average the two signed
differences between the Yes and No letter logits. No training, thresholds
or probability calibration. Use the same offline model and tokenizer as
the ordering study. Archive both differences and the input token counts.
Freeze exact prompts and script before inference. Failures are unassessed.
Report model comparisons on the common successful subset with its own
one-third budget and the full eligible count.

Compare both scores with the proportion of distinct names, the number of
repeated positions, the largest owner's share of distinct repositories,
and the fraction of distinct query words absent from all names. For the
last comparator split lower-case queries on spaces, match each word as
a literal substring in any lower-case owner/repository, and use no
stopword or stemming exceptions. Larger scores rank first.

- For each score compute ranking AUC separately for absence and for an
  R2 gain. Award half credit for a tie. Give both class counts and leave
  AUC undefined when either class is empty.
- Also measure R2 gain AUC **within actual ordinary misses**. This is
  diagnostic only. Recognizing misses could raise the unconditional AUC
  without identifying a single opportunity among those misses.
- Allocate the same number of R2 searches and average cutoff ties as in
  the primary experiment. Never filter on true misses when spending
  requests. Count new target exposures and net changes after the top-15
  merge. Report actual scoring calls and token counts alongside the
  simpler rules. Compare with uniform allocation and a constant-score
  control. No significance claim or policy selection from this table.

These are predictions about a historical answer, not a model's knowledge
of all solutions or an estimate of a developer's benefit.
