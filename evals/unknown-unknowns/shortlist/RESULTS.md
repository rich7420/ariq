# Recorded shortlist results

On 93 paired questions the standard list recovered the linked repository
25 times with A, 28 with Mixed and 26 with R. A and Mixed both recovered
22. Both missed 62. The exact two-sided McNemar p for Mixed versus A was
0.5078125. The [decision rule](PLAN.md) returned `threshold_not_met`.

## Returned names

A hit is the accepted link or its resolved name, compared case-insensitively.
Each entry below is a count out of 93. The last three columns compare Mixed
to A. See [replay instructions](README.md#reproduce-without-network-access)
for all question IDs and paired comparisons, including R.

| View | A | Mixed | R | Wins | Losses | Net pp |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| **Standard, up to 15** | **25** | **28** | **26** | **6** | **3** | **+3.23** |
| Union of three ten-result pages | 27 | 31 | 27 | 8 | 4 | +4.30 |
| Quick projection, up to 8 | 19 | 21 | 20 | 6 | 4 | +2.15 |
| Union of three five-result prefixes | 23 | 28 | 25 | 7 | 2 | +5.38 |

- Standard wins for Mixed were 86790, 53714, 3653, 30534, 35560 and 32093.
  Losses were 81417, 28378 and 19731. R had 10 wins and 9 losses against A.
- The standard cap removed hits for 83490 and 33756 in A, 20962, 53087 and 33756
  in Mixed, and 53087 in R. Across all questions A, Mixed and R returned
  1,393, 1,395 and 1,395 standard positions and 744 quick positions each.
- Both quick rows use the first five items of each ten-result page. No
  separate live five-result request was made.

## Inputs and collection

- macOS 26.1 arm64, Node 25.2.1, 2026-12-26 UTC. The [plan](PLAN.md)
  at `09779f6` preceded sampling. The sampler at `cdfdf30` used seed 13
  and 80 of 120 windows. It reported 5,175 accepted questions across the
  site, 224 candidate rows before availability checks and 100 selected.
  Neither 50-row file was used for tuning. No selected ID occurred in
  the previous 100 questions.
- Sampling used 167 Stack Exchange requests (all 200) and 122 GitHub
  HEAD requests including redirects (103 responses with 200, 13 with 301,
  6 with 404). One repository resolution was served from a local cache.
  Sampling traffic is separate from search traffic.
- A single AI query writer read titles and excerpts, initially short
  previews and longer excerpts where needed. The exact model build was
  not recorded. Five questions were excluded at this step.
  The [query file](queries.json) was frozen at `229efbe` before opening
  answers. Of the remaining 95, 12 linked names had changed. The resolved
  slug appeared in question 60862. Questions 93430 and 90120 shared
  `tesseract-ocr/tesseract`. Excluding 60862 and the later copy 90120
  left 93 distinct targets in the [answer key](answers.json).
- Collection started at `12fc798` using ARIQ's anonymous GitHub source.
  Every search included `is:public`. A uses three ordinary queries. R adds
  `in:name,description,topics,readme` to all three. Mixed uses A1, R2 and R3.
  The arms share recorded pages. Each arm gets three queries per question.
- From 08:55:55 to 10:00:43 UTC, 558 attempts yielded 558 complete HTTP 200
  responses with 5,465 repository occurrences. The minimum gap between starts
  was 6,643 ms. No retries, partial pages, transport failures, interruptions
  or missing pages. Three ordinary pages were empty. All pairs were retained.
- [Part 1](pages-1.json) and [part 2](pages-2.json) were exported with
  `60f59ec`. The compact replay and the full journal passed a comparison
  through `searchRepos` with a stub source. Ordered names, matched queries,
  demotions and merge statistics agreed across 558 offline calls and 6,415
  output positions. Each call used three recorded pages. The report matched
  on Node 22.22.0, 24.24.0 and 25.2.1.

## Selected cases

The reading rule was written during collection before scoring. Take the
first two standard wins, first two losses and the first remaining Mixed hit
outside the standard cap, all in sample order. The table shows one-based
page rank and merged rank. Dashes denote absence from the three pages.
These are README claims from 2026-12-26. No candidate was run.

| Question | Page and rank | A → Mixed | What the linked project documents |
| --- | --- | --- | --- |
| [86790](https://softwarerecs.stackexchange.com/q/86790) | R2 `route optimization android` #3 | — → 8 | [GraphHopper](https://github.com/graphhopper/graphhopper/blob/772ddedf264eea2f11d046e94c88236af807ee1c/README.md#L134-L139) lists route optimization in its commercial API and identifies jsprit as the underlying project. |
| [53714](https://softwarerecs.stackexchange.com/q/53714) | R2 `transparent lockscreen` #3 | — → 8 | [Lock Screen](https://github.com/billiegoose/lock-screen/blob/62927d0d3f735d99fbef8cdf08270d693fd385b0/README.md#L1-L17) describes a transparent Windows screensaver and notes a Windows 10 issue. |
| [81417](https://softwarerecs.stackexchange.com/q/81417) | A3 `java oauth client` #2 | 6 → — | [Signpost](https://github.com/mttkay/signpost/blob/2a2a5319b236ff2e1c2eee310f7469011246a83c/README.md#L7-L47) provides Java OAuth 1.0a request signing and lists unsupported methods. |
| [28378](https://softwarerecs.stackexchange.com/q/28378) | A2 `coordinates country java` #1 | 2 → — | [Coordinates2Country](https://github.com/coordinates2country/coordinates2country/blob/35b399f56c8598da71c43ff5839b94335e87abd1/README.md#L1-L8) describes a small offline Java lookup and links to a separate Android version. |
| [20962](https://softwarerecs.stackexchange.com/q/20962) | R3 `php support chat` #6 | — → 18 | [Live Helper Chat](https://github.com/livehelperchat/livehelperchat/blob/5846e8f5febcb9439a32bbaa14700258570efe0f/README.md#L29-L61) documents PHP setup and a REST API. R1 also found it at #1, placing it first in R. |

After inspecting these disagreements, two further README checks used names
already visible in both A and Mixed. On 86790 both showed
[GraphHopper Maps](https://github.com/graphhopper/graphhopper-maps/blob/ba8d25695c7ae664dcd3f5002bad92d2f2ec0bb1/README.md#L1-L7),
a route planner interface, at #13. On 81417 both showed
[Mastercard's Java signer](https://github.com/mastercard/oauth1-signer-java/blob/3bd32aa3507603ab56e070df7af96652eb2d257e/README.md#L29-L45)
at #1. Its README specifies the Mastercard API. These checks did not
alter the scores.

## Limits of the recorded pages

The following diagnostics were added after scoring. They do not change
the original comparison.

- Compare `union10.Mixed.hits` with **`standard.A.hits`** in the JSON
  report. The set differences contain nine and three IDs respectively.
  Applying the same two-sided test to these counts gives 0.14599609375.
  This comparison gives Mixed credit for all hits before the cap. The
  original standard comparison keeps the cap on both sides.
- The union of `union10.A.hits` and `union10.R.hits` contains 38 IDs.
  This uses six pages, twice the per-arm search budget. The remaining 55
  questions had no linked target on any recorded page.

## Follow-up with the answer supplied

On 2026-12-26, the follow-up sampled 12 of the 55 misses in
[query file](queries.json) order with `random.Random(14).sample(ids, 12)`
on Python 3.15.2. Each original R query was restricted with
[`repo:owner/name`](https://docs.github.com/en/search-github/searching-for-repositories)
for the resolved answer. The probe kept `is:public`, anonymous ten-result
pages, the same pacing and a single attempt per page. These queries use
the answer key. They are outside the original study.

Six controls ran first. The previously successful R1 on 32601, R2 on
53714 and R3 on 80997 each returned only the specified target. The paired
negative added `ariqnonoccurringwordxqv` before the qualifiers.
Each negative returned an empty page. All six controls completed with
HTTP 200. A failed control would have stopped the run.

The 36 case requests also returned complete HTTP 200 pages, nine with
the target and 27 empty. No retries or missing cases. A dash marks an
empty page. Rows are in draw order.

| Question ID | R1 | R2 | R3 |
| --- | --- | --- | --- |
| 35344 | – | – | – |
| 19783 | – | hit | hit |
| 28387 | hit | – | – |
| 46600 | hit | – | – |
| 3889 | – | – | – |
| 33999 | hit | – | – |
| 88783 | – | – | – |
| 48179 | hit | hit | hit |
| 47643 | – | – | – |
| 21194 | – | – | – |
| 93430 | – | – | – |
| 31181 | hit | – | – |

Six questions had a scoped hit and six had three empty pages. The table
allows recounting and reconstructing the queries. A later run may differ.
