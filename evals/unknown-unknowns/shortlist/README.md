# Does searching README text help after merging?

**Keep the current default.** On 93 fresh questions the mixed strategy
recovered three more accepted repositories in the standard shortlist
than ordinary short queries. It met the sample size requirement and won twice as
often as it lost. The gain of 3.23 percentage points fell short of six, and the
paired p of 0.508 exceeded 0.05. A useful effect remains possible.

[Recorded results and five cases](RESULTS.md) · [Plan](PLAN.md) ·
[Input hashes](SEALS.sha256) · [Earlier comparison](../RESULTS.md) ·
[Owner comparison](OWNERS.md) · [When a fourth search helps](../discovery/README.md)

The earlier study suggested keeping the first ordinary query and searching
README text as well on the next two. Counting all returned names can give
credit for a repository that never reaches the user. On these new tasks,
Mixed found 31 linked repositories across all three pages. The standard
merge showed 28. Broadening all three queries showed 26.

## Could better ordering alone pass the rule?

For these recorded Mixed pages, **no**. Hold the ordinary standard list
fixed at 25 hits. A six-point gain on 93 questions requires at least 31
hits. Only 31 targets occur anywhere in the three Mixed pages. Even an
ordering that put all 31 on the shortlist would leave nine wins and three
losses against that fixed baseline. The paired p would be 0.146. Any
smaller subset would miss the gain threshold.

This [post hoc calculation](RESULTS.md#limits-of-the-recorded-pages)
applies to this candidate pool. It leaves room for different queries,
other sources and useful tools outside the answer key.

The [12-question follow-up](RESULTS.md#follow-up-with-the-answer-supplied)
also points to two distinct situations. Six targets appeared when the
same terms were restricted to a known repository. For another six, all
three restricted queries still came up empty. This changes the query
and uses the answer itself. It cannot identify why a target was absent
from the earlier pages or predict the value of a particular rewrite.

## What would change a developer's decision?

A [two-case follow-up](COMPONENTS.md) tested a different last query.
It named a component that might supply the missing step. The terminal
case used `terminal multiplexer` and the directory comparison case
used `diff highlighter`.

Neither component query added a solution confirmed by the two README
excerpts allowed per arm. The simpler `terminal panes` moved a relevant
project from #10 to #2. It was already on the first page of results.
This distinction matters when the host reads just a few sources. A new
name, an existing name promoted into view and a capability verified in
a manual are three separate outcomes. The [manual checks](COMPONENTS.md#after-scoring)
also show how a README-only test can miss a useful tool. Keep the simpler
query as a comparator. These selected examples cannot establish how often
either approach helps.

The [case reading](RESULTS.md#selected-cases) is exploratory. An exact
repository match can miss a useful alternative or credit a partial solution.
For instance, both lists showed a route planner interface. Only Mixed added
the linked engine. Neither listing settles whether a low-cost app can reorder
stops. On another question, A retained a small offline lookup that Mixed
dropped even before merging.

| Need | Small check before adopting |
| --- | --- |
| Reorder 5–10 stops | Enter five stops in a deliberately inefficient order. Check whether the app changes the order and compare total distance and cost. |
| See a running display while access is restricted | Check support for the intended Windows version and require documented OS access controls before relying on a screensaver. |
| Sign Java requests | Compare the service's required method and Java version with both libraries' support lists. |
| Tag photos by country offline | Measure packaged size and an offline lookup on the target phone against the 2 MB and half-second limits. |
| Integrate PHP helpdesk chat | Check the required database version and try forwarding one test conversation through the integration API. |

One AI query writer saw public prompts and may know the answers from training.
The baseline has two- or three-word guidance. It differs from the earlier
unrestricted native arm. Topics can be related even with one question per
repository. The paired test treats questions as independent. This sample
requires an accepted answer with one resolvable GitHub link. The replay covers one call to
`ariq_search_repos` per question, arm and depth. There is no measurement of
novelty, the host's final selection or time saved.

A further comparison should ask developers to check whether a candidate
would spare them a concrete step and which requirement would rule it out.
Give both strategies the same inspection budget and accept another tool
that demonstrably meets the requirement.

## Reproduce without network access

Use the repository root with Node 22.22 or 24 and the locked dependencies
installed. The scoring command defaults to the two committed snapshot files.

```sh
s=evals/unknown-unknowns/shortlist
(cd "$s" && shasum -a 256 -c SEALS.sha256)
node --experimental-strip-types "$s/score.mjs"
npm test -- test/evals/shortlist.test.ts
```

The JSON report includes every recovered question ID, every paired win
and loss, total list lengths and the decision. Match a question ID to
`https://softwarerecs.stackexchange.com/q/ID` and its answer ID to
`https://softwarerecs.stackexchange.com/a/ID`.

[Queries](queries.json) and [answers](answers.json) are in sample order.
The two page files store the same run start time and a hash of the plan
and both input files. Each row holds the question ID, arm and query index,
timestamps in Unix milliseconds, outcome, HTTP status and rate-limit fields.
An item is an ordered array of repository name, stars, nonblank-description
flag, topic count, size in KB or null, fork, archived and template flags.
Flags are 0 or 1. Each occurrence keeps the fields used for ranking.
The compact rows omit descriptions, topic text and history. They support
this merge and name comparison only.

## Collect a new run

This step sends public queries to GitHub. A live rerun may differ as the
index changes. Set `journal` to a fresh directory for the raw pages and
`out` to an empty directory for the compact files. Use one writer. Resume
in the same journal. Each started page uses one request slot, including
failed, partial or interrupted attempts. Only unsent pages can run on
restart. A missing or unusable page excludes its entire question from the
paired comparison.

```sh
node --experimental-transform-types "$s/collect.mjs" "$journal"
node --experimental-transform-types "$s/snapshot.mjs" "$journal" "$out"
node --experimental-strip-types "$s/score.mjs" "$out/pages-1.json" "$out/pages-2.json"
```

The collector uses the frozen questions. For a new sample start with
[`sample.mjs`](../sample.mjs) and the eligibility and blinding steps
in the [plan](PLAN.md). Keep question and answer text outside the repository.
