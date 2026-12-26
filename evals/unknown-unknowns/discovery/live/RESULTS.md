# Fresh-start observations

This [separate control](PLAN.md) collected each request again. A budget of k
means a new run of up to k live searches. Earlier results were never carried
across runs. The model was the same local Qwen3-0.6B as in the [fixed-page
study](../RESULTS.md#inputs-and-timing).

## Three starts per question and budget

Each cell counts runs that exposed the target before merging, divided by
complete runs. The last column uses the fixed A1 R2 R3 order on separate live
requests. The [input records](inputs.json) give question and answer IDs,
accepted names and terms.

| Question | 1 | 3 | 5 | 10 | Fixed at 3 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 24627 | 0 / 3 | 1 / 3 | 2 / 3 | 3 / 3 | 3 / 3 |
| 28169 | 0 / 3 | 0 / 3 | 0 / 3 | 0 / 3 | 0 / 3 |
| 53165 | 0 / 3 | 0 / 3 | 0 / 3 | 0 / 3 | 0 / 3 |
| 85247 | 0 / 3 | 0 / 3 | 0 / 3 | 0 / 3 | 0 / 3 |

### Paired three-search runs

| View | Both hit | Model only | Fixed only | Both missed |
| --- | ---: | ---: | ---: | ---: |
| Union | 1 | 0 | 2 | 9 |
| First 15 | 1 | 0 | 2 | 9 |

For each question the three rounds kept the same budget rotation and order of
the paired policies. The fixed policy ran first for the first and third
questions, second for the other two. Both arms used fresh HTTP requests. They
could still share a server index or cache.

## Repeated first requests and page stability

The first two data columns use the first k model runs in seed order for k = 1,
3, 5, 10. Only the first page from each run counts. A duplicate uses another
request. These nested prefixes reuse the preceding data. The remaining columns
use complete ten-step runs. Varying keys have at least two different ranked
name lists. The final two columns give first-15 hits in round order, using
each run’s own order and then the same pages reordered to A1–A5 followed by
R1–R5.

| Question | Prefix hits | Distinct keys | Varying keys | Actual | Canonical |
| --- | --- | --- | --- | --- | --- |
| 24627 | 0, 0, 0, 0 | 1, 2, 3, 3 | R1 | 1, 1, 1 | 1, 1, 1 |
| 28169 | 0, 0, 0, 0 | 1, 2, 3, 4 | none | 0, 0, 0 | 0, 0, 0 |
| 53165 | 0, 0, 0, 0 | 1, 2, 4, 4 | none | 0, 0, 0 | 0, 0, 0 |
| 85247 | 0, 0, 0, 0 | 1, 1, 2, 2 | none | 0, 0, 0 | 0, 0, 0 |

On [24627](https://softwarerecs.stackexchange.com/q/24627) the first ten
starts used only R1, R3 and R4. The linked repository `kozea/weasyprint`
appeared at rank one on every A2 and R2 request (`css print pdf`) and on
no other page. Across the four questions, only one of the 40 question
and query pairs changed its ordered names across ten-step runs. On
24627, R1 exchanged positions three and four in the final round.

## Run record

On 2026-12-26 UTC, the [protocol](PLAN.md) was committed in `b3354ae` before
resolving the remaining links. Six of nine unused prompts were visited. Seven
HEAD requests yielded four eligible targets, one duplicate and one 404.
Neither the IDs nor the old or resolved names overlapped the earlier 260
questions. None of the four query sets contained a normalized answer slug. The
[inputs](inputs.json) were committed in `5049e8e` before the first live
selection.

From 17:31:01 through 18:04:23 UTC, 264 of 264 planned slots were sent. The
model used 228 searches and the fixed policy 36. The minimum response-to-start
gap was 7,000 ms. All 264 responses returned HTTP 200. All 60 scheduled
runs finished.

The selector recorded 216 decisions and 89,570 input tokens. The fixed
order made no model calls. The last choice was forced at depth ten. A
separate replay compared prompt hashes, draws from logged logits, ordered
names, costs, matched pairs and both mergers with the [compact pages](pages.json).

From the checkout root, replay the scores without network access.

```sh
node --experimental-transform-types evals/unknown-unknowns/discovery/live/score.mjs
```
