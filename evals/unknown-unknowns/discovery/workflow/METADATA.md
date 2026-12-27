# Ranking six reads from project descriptions

This is a separate **post hoc** comparison. We had already seen the
[original allocation results](RESULTS.md#six-more-reads-across-twenty-questions).
We recorded the [comparison](METADATA-PLAN.md) at `a161d03` before
asking for any of the new scores. We reused all 20 proposed third
projects from StopPick. No search, choice, document or grade changed.

## First Direct gains

Each rule gets six third reads. All 20 predictions were valid. The
two assessment passes gave the same results in each column. **Metadata
minus Joint** was −2 questions on the frozen labels, −2 after removing
USB credit, and zero in the strict [citation audit](AUDIT.md). The
intervals below use a shared outcome for each missing read. Fractional
values are expectations over ties.

| Priority | Original | USB removed | Strict | Original minus Joint | USB removed minus Joint | Strict minus Joint |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Joint | 5 | 5 | 3 | – | – | – |
| Metadata | 3 | 3 | 3 | −2 | −2 | 0 |
| Rank | 2 | 2 | 2 | −3 | −3 | −1 |
| Uniform | 1.8 to 2.1 | 1.5 to 1.8 | 0.9 to 1.2 | −3.2 to −2.9 | −3.5 to −3.2 | −2.1 to −1.8 |
| Marks then metadata | 5 to 6 | 5 to 6 | 3 to 4 | 0 to +1 | 0 to +1 | 0 to +1 |

- Metadata estimated whether the proposed third excerpt would
  qualify on its own. It gained [31208](DOCUMENTS.md#question-31208),
  [56703](DOCUMENTS.md#question-56703) and [12018](DOCUMENTS.md#question-12018).
  The other three selected questions, 16321, 80971 and 31725, already
  had a Direct route after two reads. The cutoff was 84%.
- Joint estimated whether the proposed read would supply a first
  route. It shared those three gains. The two additional gains on
  frozen labels were [84469](DOCUMENTS.md#question-84469) and
  [32019](DOCUMENTS.md#question-32019). Both are boundary cases.
  On 12018, both rules read V130. The audit of V111 on the same
  question had no effect on that selection.
- Rank took the six proposals with the lowest numerical ranks in
  the untruncated initial merge. They were on 37339, 56703, 31208,
  35474, 80971 and 19706. Two supplied first Direct routes.
- Using the original two marks to prioritize questions with no
  positive mark, then ordering by Metadata, selected the five
  original Joint gains and [23549](DOCUMENTS.md#question-23549).
  Both V093 and V056 were unavailable on that question. At most
  one first gain can come from it.

## Inputs and costs

We used the frozen card and the identical name, short description
and topics for the single proposal in each earlier forecast. One
fresh context per task saw this packet and no first reads or marks.
The task and agent instructions barred outside lookups. The same
model family handled both sets of forecasts. On 2026-12-27 UTC we
fixed the new packets at 06:54:23 and the [responses](relevance.json)
at 06:57:55, with no retries. The environment and unknowns are the
same as in the [main capture](RESULTS.md#sample-and-timing).

All methods share the three initial queries per question and two
reads (226,785 decoded bytes in total). They also share the original
20 choices of a proposal from a full menu (83,016 packet bytes).
The table shows additional forecasting and expected third reads.
A missing third excerpt contributes zero decoded bytes.

| Priority | Additional predictions | Forecast bytes | Third excerpt bytes | Missing slots |
| --- | ---: | ---: | ---: | ---: |
| Joint | 20 | 251,162 | 26,138 | 0 |
| Metadata | 20 | 18,251 | 34,544 | 0 |
| Rank | 0 | 0 | 11,866 | 0 |
| Uniform | 0 | 0 | 23,453.1 | 0.6 |
| Marks then metadata | 40 | 269,413 | 22,817 | 1 |

The original Joint packets included the two initial reads again.
The last row charges those packets in full because they supplied
the marks. Packet sizes omit the session wrapper and system overhead.
Reading all 20 proposals without prediction would add 78,177 bytes
and two missing reads. These are different read budgets.

## Replay

Run `node --experimental-transform-types evals/unknown-unknowns/discovery/workflow/metadata.mjs`
with or without `--second`. The [script](metadata.mjs) uses the
original choices and grades, the full merge and one new integer per
question. It emits every selection weight. The [audit recipe](AUDIT.md#replay)
also runs the stricter readings. Packet and excerpt sizes are capture
observations. No prompts, live responses or credentials are required
to reproduce the allocations.
