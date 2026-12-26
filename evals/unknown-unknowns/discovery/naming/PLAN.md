# Can a model name the linked repository?

Exploratory diagnostic on the [59 complete questions](../RESULTS.md).
The retrieval results and answer keys are already known to the designer.
Freeze this plan, inputs, decoder, response parser and controls before
generating answers. No additional external requests.

## Three free answers

Each trial gives the same local Qwen3-0.6B model one request. The
[generator](propose.py) uses the same instructions and free response
format in three fresh contexts.

- **Title.** Only the public question title.
- **Both.** Title and the actual first 15 names from the standard
  merge of the recorded A1 R2 R3 pages, in merged order.
- **List.** Same ordered names with the title replaced by a placeholder.

The model can answer outside the list or abstain in any condition.
No answer is inserted. Prepared searches were based on titles and
question excerpts, so the list can convey additional task information.
Names and order both remain visible in List. This check cannot isolate
position bias. It also cannot establish whether a model knows a
method or whether a particular project satisfies the request.

Use the original zero-based question index, ten trials with seeds
13–22 plus 100 times the index, and the same seed across conditions.
Use a fresh cache per generation. Disable thinking. Use MLX sampling
at temperature 0.7, top p 0.9 and top k 20. Stop at the first EOS or
32 output tokens including EOS. Keep input and output counts, sampled
IDs, stop reason and error status per attempt. No retries. Stop at
1,800 attempts including controls. Only titles, IDs, indices and
candidate names are in the task input. Join with the answers after
recording the outputs.

## Measures and controls

For an exact match require a complete response of the form
`owner/repo` after trimming whitespace. Accept either recorded
alias without regard to case. Count `NONE`, malformed output and
generation reaching the cap without EOS as observed nonmatches.
Report these counts separately. Only a well-formed name can yield
a repository-component match with a different owner. Such a
collision earns no exact credit. Other names are unchecked, including
those outside the list.

Use only questions with ten complete, paired attempts per condition.
Report all exclusions, including any inference failures. Average the
ten binary observations per question before averaging over questions.
Report separately the questions hit at least once across the ten,
including additions, losses and matches outside the list. Also show
results where the target is present and after removing the three
[slug cases](../PLAN.md#inputs). No hypothesis tests.

For a single proposal from the same list, report taking the first
name, uniform choice and the most overlapping name. Split the title
and each full repository name into distinct lowercase ASCII alphanumeric
runs, with no stopword removal. Count tokens in common and average
uniformly across all names tied for the maximum. These rules can
only propose displayed names.

Keep three ten-draw controls separate. Ask for an explicit synthetic
identifier, then ask for the official repositories of Flask and React
by product name with no list. Use indices 60–62. Expected strings
are `orchard-demo/blue-basket`, `pallets/flask` and `facebook/react`.
The first checks formatting. The latter two test naming under an
explicit product cue. Failures here would limit interpretation of
missing names on the original questions. No claim of user knowledge,
usefulness or verified software behavior.
