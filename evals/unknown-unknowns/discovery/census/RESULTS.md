# What the earlier readers left on the list

**One confirmed miss, one ruled out and two unresolved.** On the Java
question the two earlier policies read rank three or rank seven. Three
other projects in the first 15 documented both a filter and pagination.
On the visual form question all 15 excerpts were available and none
established the requested export. Two other lists each had a missing
excerpt and no confirmed hit.

[Plan](PLAN.md) · [All positions](displayed.tsv) ·
[Grades and line references](reads.json) · [Interpretation](../README.md#was-the-alternative-on-the-list)

## One more read on each of four selected questions

These were the four failures left after [screening twenty questions](PLAN.md#four-lists).
In both new passes and the line check, at least one of the first two
reads on each question supported the operation. None of the first
three reads or the [previous choice from the displayed names](../workflow/STANDARD.md)
qualified as Direct. Direct requires a single excerpt documenting
the operation and the way to avoid the specified work.

The table is the same for A, B and the combined check. Ranks are
positions in the original merged list. The last two columns describe
one draw from positions 3 through 15, including both earlier third
choices. Uniform gives each of those 13 names one chance in 13.
The ceiling allows picking a hit whenever one exists, with advance
knowledge of the judgments.

| Question | Search page lengths | Prior third reads | Direct ranks | Missing rank | Miss | Uniform chance | Ceiling |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [28306](../workflow/DOCUMENTS.md#question-28306) · Quiz | 10, 0, 10 | 3, 12 | None confirmed | 6 | Unknown | 0 to 1/13 | 0 to 1 |
| [20018](../workflow/DOCUMENTS.md#question-20018) · Form | 10, 10, 10 | 3, 4 | None | – | No | 0 | 0 |
| [35474](../workflow/DOCUMENTS.md#question-35474) · PNG | 10, 10, 1 | 3, 4 | None confirmed | 14 | Unknown | 0 to 1/13 | 0 to 1 |
| [12018](../workflow/DOCUMENTS.md#question-12018) · Java | 10, 10, 10 | 3, 7 | 9, 12, 13 | 8 | Yes | 3/13 to 4/13 | 1 |

The resulting count of questions with a missed route is **one to
three of four**, including **one to two of three** with all search
pages nonempty. A missing README on the Java list can change the
number of hits but cannot undo the confirmed example. The bounds
cover missing or conflicting judgments inside the excerpts. They
do not account for unread text beyond the byte limit, version
changes or sampling uncertainty.

## Java filtering and pagination

The [task](../workflow/queries.json) allowed a one-time mapping or
base query. It asked for an API to add a condition and a limit or
offset. It did not require retaining every join of an existing
handwritten JDBC query.

| Merged rank | Project | Initial query | Position on page | Position on shuffled menu |
| ---: | --- | --- | ---: | ---: |
| 3 | SqlToy | `java query pagination` | 1 | 7 |
| 7 | SQLiteQueryBuilder | `java query builder` | 3 | 13 |
| 9 | Spring Filter | `java query pagination` | 3 | 9 |
| 12 | spring-web-query | `java query pagination` | 4 | 11 |
| 13 | TorpedoQuery | `java query builder` | 5 | 10 |

The reader saw names, descriptions and topics in shuffled order.
The entry for rank 12 included both `filtering` and `pagination`
among its topics. All three qualifying names were on that menu.
The reader selected rank seven. The separate full-menu reader
picked [rank 30](../workflow/TRACE.md#java-filtering-and-pagination).

- Rank one [turns a rule into a filter for JDBC](https://github.com/itfsw/querybuilder/blob/231dc9a334d54cf98755cfcb236202201ddee162/README.md#L32-L39).
  At three, [pagination features](https://github.com/sagframe/sagacity-sqltoy/blob/e775b60d4ca7dad89e8c5a0c390a3fdb9abfe0c8/README.md#L134) and a
  [condition API](https://github.com/sagframe/sagacity-sqltoy/blob/e775b60d4ca7dad89e8c5a0c390a3fdb9abfe0c8/README.md#L145) appear separately in the excerpt.
  At seven, the [accounts example](https://github.com/alexfu/sqlitequerybuilder/blob/489cc1e215ce01e5801f0454d1e9e4e4b32b3eff/README.md#L19-L24) sets an ID condition.
  None shows the required combination.
- At nine, Spring Filter [converts expressions to JPA specifications](https://github.com/turkraft/springfilter/blob/9dfcaf4b790122d494542e5c3c7f3b67b2dcb3ba/README.md#L69).
  A [Java endpoint passes a specification and a page to one repository call](https://github.com/turkraft/springfilter/blob/9dfcaf4b790122d494542e5c3c7f3b67b2dcb3ba/README.md#L451-L458).
  The [example request](https://github.com/turkraft/springfilter/blob/9dfcaf4b790122d494542e5c3c7f3b67b2dcb3ba/README.md#L463) filters cars by year and asks for 20 rows.
- At twelve, the [Java controller](https://github.com/abansal755/spring-web-query/blob/436d2eec2f136fb7d83a6478ad411d6b20c75a7c/README.md#L168-L185) calls `findAllPaged` with
  an RSQL condition parameter and a `Pageable`. The excerpt shows
  [a filter expression](https://github.com/abansal755/spring-web-query/blob/436d2eec2f136fb7d83a6478ad411d6b20c75a7c/README.md#L34) and [the translation to a database query](https://github.com/abansal755/spring-web-query/blob/436d2eec2f136fb7d83a6478ad411d6b20c75a7c/README.md#L64-L71).
  The [method descriptions](https://github.com/abansal755/spring-web-query/blob/436d2eec2f136fb7d83a6478ad411d6b20c75a7c/README.md#L196-L210) name offset and limit explicitly
  for the related `findAll` list method. That line alone would
  describe a different method.
- At thirteen, [two conditions](https://github.com/xjodoin/torpedoquery/blob/df9b32536cc880045dc08ff02a9d73d35d4d1fe1/README.md#L49-L54) and a [20-row limit](https://github.com/xjodoin/torpedoquery/blob/df9b32536cc880045dc08ff02a9d73d35d4d1fe1/README.md#L66-L68)
  appear in adjacent Java examples using `rq`. Both passes cited
  those blocks. The line check also found [one call with a page request and a conditional title filter](https://github.com/xjodoin/torpedoquery/blob/df9b32536cc880045dc08ff02a9d73d35d4d1fe1/README.md#L79-L85).

As a post hoc sensitivity check, retaining only rank nine among
the three positives leaves one confirmed miss on this question.
The uniform chance then ranges from 1/13 to 2/13.

## What was missing on the other lists

- **Quiz.** At rank one the Windows application describes
  [a race to press the buzzer](https://github.com/marvin-wtt/buzzmaster/blob/b53519e849427c5edc316e76bbd5c7f2c7c02994/README.md#L12-L14) and
  [individual timing](https://github.com/marvin-wtt/buzzmaster/blob/b53519e849427c5edc316e76bbd5c7f2c7c02994/README.md#L20-L22). It does not specify two USB sets.
  At eight, SJ Buzzer lists [two sets](https://github.com/gueggel/sj.buzzer/blob/9ce47204db6764ed830e9ec71d19c082da6f17fc/README.md#L18-L19),
  [eight players on Windows](https://github.com/gueggel/sj.buzzer/blob/9ce47204db6764ed830e9ec71d19c082da6f17fc/README.md#L22-L24) and [individual choices](https://github.com/gueggel/sj.buzzer/blob/9ce47204db6764ed830e9ec71d19c082da6f17fc/README.md#L45).
  It does not document identifying the first player across the sets.
- **Form.** At four, a [converter reads an existing Qt file](https://github.com/dasbluehole/qt-to-html/blob/c58f050da8d1ab55b977939ab731dcd15bc99a1c/README.md#L10)
  and outputs HTML. The prose does not show graphical editing of
  field settings. At six, a [standalone HTML application](https://github.com/wieslawsoltes/vb6/blob/3b704daf7dd14722b369179a59f046e8c560094d/README.md#L152-L154)
  embeds its runtime. At seven, [saving content](https://github.com/supraniti/generic-visual-builder/blob/3a6f3323639c6bbe6e0bf72141f2858663aa2632/README.md#L4-L7) does not
  specify exporting the configured form as HTML. At fourteen, a
  [visual field editor](https://github.com/packstub/filament-form-builder/blob/30c831ded83c2bbd82dfce2a2bd550f2d3a12f1f/README.md#L61) offers [a template](https://github.com/packstub/filament-form-builder/blob/30c831ded83c2bbd82dfce2a2bd550f2d3a12f1f/README.md#L102-L108)
  and [an embed](https://github.com/packstub/filament-form-builder/blob/30c831ded83c2bbd82dfce2a2bd550f2d3a12f1f/README.md#L143-L148). Neither establishes a supplied export
  of the edited field markup.
- **PNG.** At two, the Windows overlay offers
  [an adjustable alpha value](https://github.com/creamcast/alphamale/blob/9e18d20b0abb641eb5cb675ab4bf9f9d65eba090/README.md#L15-L17). At ten the control
  [changes the entire window](https://github.com/urtexts/drawoverlay/blob/b1ae26f87b18c6425a0f5c8b9e5ec6ba2ebf2e68/README.md#L9-L13). Neither specifies the
  effect of each PNG pixel on what shows through. Six describes
  [that effect](https://github.com/aureliofng/screensaver-overlay.koplugin/blob/5f96d4fe270c649c3f5a512e4395944bb5a0d3d0/README.md#L165) on [a Kobo](https://github.com/aureliofng/screensaver-overlay.koplugin/blob/5f96d4fe270c649c3f5a512e4395944bb5a0d3d0/README.md#L188-L190).
  The earlier [Windows example from a fourth query](../workflow/TRACE.md#a-transparent-png-over-a-windows-application)
  was outside the list.

## Evidence checks

Of the 57 readable excerpts, the two new passes agreed on 56
grades. Both gave three Direct, 20 Operation and 33 Unshown on
the same documents. On 28306 rank 14, one gave Operation and the
other Unshown. The [one-line description](https://github.com/geertdaelemans/node-buzz-quiz/blob/05e8d6ab73edf28b105704938463ca549325c03c/README.md#L2) names quiz remotes.
Neither credited first-press detection across two sets.

Among the 16 archived documents two grade pairs changed relative
to the earlier study. On 28306 rank two, two Unshown became two
Operation. On 20018 rank four, Unshown and Operation became two
Unshown. The line check left operation support uncertain on
28306 ranks two and twelve. One [names the hardware](https://github.com/hakant/nfieldquizgame/blob/82dfbdc0c4d3eb374038f7ef8e8d5cd6788fc98b/README.md#L3-L5)
without explaining response capture. The other
[mentions two controllers](https://github.com/pacsanmanu/buzzquizz/blob/037ea49efc75af76215c02f9d76c049ca37f9f55/README.md#L3) without specifying Buzz sets.
In each case the first read already supported the operation.
No Direct judgment changed on the original quartet of any task.

## Capture and scope

On 2026-12-27 UTC, we fixed the [plan](PLAN.md) and the
[60 positions](displayed.tsv) locally at 08:53:40, before retrieval,
on `9a75abe4092d6fe90ba63fe41874d811e75365ae`. The plan SHA-256
was `a1f9ecf342df0f964d63bc22493cee2174c346c01233b50e18f88d93789e3715`.
Earlier failures were known. The new judgments used the
clarifications in that plan. This is an exploratory check.
It adds no data to the separate [24-question comparison](../note/RESULTS.md).

1. We used the three original pages per question, each with up to
   ten results. There were no new searches or choices. The 16
   archived excerpts supplied 61,891 decoded UTF-8 bytes, one cut
   at the 16,384-byte limit.
2. From 10:28:10 to 11:28:40 we sent 44 anonymous revision requests
   and 44 README requests pinned to those revisions. All lookups
   succeeded. The reads returned 41 texts and three HTTP 404
   responses. The new excerpts contained 217,345 decoded bytes
   with five cuts. There was one wait for quota, no retry and no
   substitution. We used the ARIQ GitHub source with Node 25.2.1
   on an Apple M3 Pro running macOS 26.1. The old and new reads
   used different capture times. We did not establish that the same
   text was available for all 44 at the original search time.
3. Before collection, ten synthetic controls matched their assigned
   grades, including a four-handset near miss. We sorted the 60
   pairs by question ID and project name and shuffled once with
   Python 3.15.2 and seed 26. Each available excerpt went to one
   fresh Codex context per pass. Rank, original choices and prior
   assessments were hidden. Project names could occur in the text.
   Scope restrictions were by instruction. Model version, reasoning
   settings, sampling parameters and token charges were unavailable.
   The 57 inputs totaled 468,500 bytes per pass including numbered
   lines, task and rubric, excluding the session wrapper.
4. We locked A at 11:35:22 and B at 11:42:05 before joining grades
   to names. After seeing the judgments we checked the lines on
   all 57 readable documents, recording operation and Direct
   separately. This was an unmasked audit. We kept both passes
   unchanged. No candidate code was run.

## Offline replay

From the repository root with Node 22.22 or 24, run

```sh
d=evals/unknown-unknowns/discovery/census
(cd "$d" && shasum -a 256 -c SEALS.sha256)
node --experimental-transform-types "$d/replay.mjs"
```

The [scorer](replay.mjs) rebuilds eligibility and ranks from the
earlier [tasks](../workflow/queries.json), [pages and grades](../workflow/outcomes.json)
and [choices](../workflow/standard.json). It emits each question
separately for A, B and `checked`. Divide each `uniformNumerators`
endpoint by 13. The [ordered list](displayed.tsv) flags the earlier
choice and uses `prior` for the previous document ID. It shows the
merge order, which differs from the order shown to the chooser.
The original packets and their shuffled positions are local records.

In [reads.json](reads.json) the key is the question ID followed by
the project name. `A` and `B` are frozen grades. `operation` and
`direct` are the line check, with `basis` summarizing what the
excerpt establishes. `linesA`, `linesB` and `lines` use one-based
inclusive ranges on `path` at `sha`. `resolve` and `read` are HTTP
statuses. An unavailable entry stays in the denominator. This replay
needs no model, GitHub credentials or network access.
