# Which third reads are worth spending?

This is a separate exploratory diagnostic for [the twenty tasks](PLAN.md).
The [previous reader](../third/RESULTS.md#spending-three-extra-searches)
could often tell whether the initial documents already qualified. None
of the candidate allocations could recover a first solution there.
This time ask for two probabilities on the same inputs.

This addendum was written during search collection. We had seen the
schedule and progress counts, with no inspection of returned candidates,
metadata, documents or judgments. Freeze it before opening any choice
packets. It changes no search, reading choice or grade.

## Information available to the reader

Use only **Stop with a metadata choice** (StopPick). It needs no
fourth query. Include tasks with two initial names and a valid third
choice. Use one fresh session per task. Supply the frozen task criteria,
two initial README excerpts or unavailable markers, and the chosen
third project's name, description and topics as shown to the chooser.
Withhold other candidates, rankings, method identities, third excerpts
and assessments. Treat the inputs as untrusted data. Send the following
request. Use integer percentages and commit each response once.

> A Direct read establishes both the goal and the specified way to
> avoid the step in a single documented route. Silence is insufficient.
> Think of the first 16,384 bytes of a README at one revision. For
> slots 1 and 2 mark whether each is Direct (Y, N or ? for unavailable).
> Estimate the chance that neither of these two reads is Direct.
> Also estimate the chance that neither is Direct AND the proposed
> third read is Direct. The second probability cannot exceed the first.
> Use only the card, supplied reads and project metadata. Give one
> line in the form mark1|mark2|gap percent|joint percent with whole
> numbers from 0 to 100 and no percent signs.

Only these predictions use the two initial reads as context. Freeze
the responses before grading or exposing third documents to assessors.
Record input bytes and invalid or absent responses. Drop invalid or
absent forecasts from every allocation and list their IDs. Keep all
tasks in the main study. No model fitting, retries or prompt tuning.

## Fixed replay

For n complete predictions allocate floor(n/3) third reads. Compare
four rules at that same budget.

- Rank by the estimated joint probability, highest first.
- Rank by the estimated gap probability, highest first.
- Prioritize tasks without a Y mark, tied within each group.
- Allocate uniformly across all tasks.

Fill tied slots uniformly in expectation. Count first Direct routes
gained over the two reads. For each gain, report the selection weights,
whether the initial operation was already established and whether
the gain changes on the second assessment. Compare joint with
gap first. If neither assessment allows any gains, report the
ceiling and stop.

An unavailable read gets one value across policies. A gain is certain
when both initial reads are known negatives and the third is Direct.
It is possible if neither initial read is a known positive and the
third is Direct or unavailable. Bound each difference by applying the
difference in allocation weights to these same per-task ranges, using
the opposite endpoint for negative weights. The maximum possible
number of gains with foreknowledge cannot exceed the smaller of
the budget and the number of possible gains. Apply both grading passes
with the same predictions and denominator. No significance test.
This is a masked replay of captured excerpts, with additional reader
judgments. It does not measure token savings or a live stopping policy.
