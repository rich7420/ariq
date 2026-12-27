# What did the unanimous third choices document?

**Five of 15 readable third choices qualified in pass A and four in
pass B.** Three of these repeated an earlier success in both passes.
One more third choice was unreadable. The 16 questions come from
the [previous comparison](../RESULTS.md), which left these
documents ungraded. This separate exploratory follow-up uses its
original four choices per question. It leaves the paired comparison
unchanged.

[Plan](PLAN.md) · [Cards](../queries.json) · [Pages and choices](../outcomes.json) ·
[Grades and citations](evidence.json) · [Interpretation](../../README.md#does-agreement-predict-a-complete-answer)

## First evidence

Each question has three readings. The first two are the top two
projects after the Standard merge. All four draws selected the
same remaining project to read third. Three more questions where
both arms picked the same two names once each do not meet this rule.

A Direct excerpt documents one route satisfying the goal and all
the conditions, including how to avoid the manual step. **New**
counts a Direct third when neither earlier excerpt was Direct.
**Repeat** counts a Direct third when at least one earlier excerpt
was Direct. Ranges give the smallest and largest count for each
column over assignments of the missing labels. They describe missing
evidence only. Nonempty means all three searches returned projects.

| Questions and pass | N | Either first two | Third | Any of three | New | Repeat |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| All A | 16 | 5–6 | 5–6 | 7–9 | 2–3 | 3 |
| All B | 16 | 5–6 | 4–5 | 6–8 | 1–2 | 3 |
| Nonempty A & B | 13 | 5 | 4–5 | 6–7 | 1–2 | 3 |

The three letters give grades in reading order. D means Direct, O
means a documented operation with an unresolved condition, U means
the operation in the requested setting was unestablished and ?
means unavailable. Neither pass assigned an explicit block.

| ID | Page sizes | Pick rank | Forecast | Grades A | Grades B | New A | New B |
| ---: | ---: | ---: | ---: | --- | --- | ---: | ---: |
| 19804 | 0 / 10 / 10 | 14 | 21.75% | OOO | OOU | 0 | 0 |
| 3425 | 7 / 10 / 10 | 7 | 74.75% | UUU | UUU | 0 | 0 |
| 68908 | 10 / 10 / 10 | 5 | 64.50% | UUU | UUU | 0 | 0 |
| 81633 | 10 / 7 / 0 | 13 | 79.50% | U?O | U?O | 0 | 0 |
| 65452 | 7 / 10 / 10 | 4 | 81.75% | UDO | UDO | 0 | 0 |
| 55714 | 10 / 10 / 10 | 13 | 71.75% | UUU | UUU | 0 | 0 |
| 54826 | 10 / 10 / 10 | 14 | 70.25% | UOU | UOU | 0 | 0 |
| 27996 | 10 / 10 / 10 | 8 | 87.25% | ODD | ODD | 0 | 0 |
| 13705 | 10 / 10 / 10 | 11 | 40.75% | UU? | UU? | 0–1 | 0–1 |
| 37190 | 3 / 1 / 1 | 5 | 25.00% | OUO | OUO | 0 | 0 |
| 45435 | 10 / 10 / 10 | 8 | 74.25% | DUD | DUD | 0 | 0 |
| 51679 | 10 / 3 / 6 | 3 | 50.75% | UDO | UDO | 0 | 0 |
| 31133 | 10 / 10 / 10 | 6 | 98.25% | UUD | UUD | 1 | 1 |
| 13496 | 10 / 10 / 6 | 3 | 84.50% | OOO | OOO | 0 | 0 |
| 56626 | 10 / 1 / 0 | 5 | 51.25% | UUD | UUO | 1 | 0 |
| 77347 | 10 / 1 / 10 | 8 | 96.75% | DDD | DDD | 0 | 0 |

- [31133](https://github.com/xmasdong/flipic/blob/826abb30d6215db5006c16da79de575554450fbe/README.md#L72-L74)
  was a first success in both passes. A user can start with one
  photo in Finder and [navigate the folder](https://github.com/xmasdong/flipic/blob/826abb30d6215db5006c16da79de575554450fbe/README.md#L96)
  with the arrow keys.
- On 56626 pass A credited [automatic retry](https://github.com/shinydiscoballsdev/kifossk/blob/2561bad2ad2fba8a9038ef318b6ac271f341e313/README.md#L31-L32).
  Pass B also cited the [failure display](https://github.com/shinydiscoballsdev/kifossk/blob/2561bad2ad2fba8a9038ef318b6ac271f341e313/README.md#L19)
  after repeated attempts. The excerpt does not say whether retries
  continue after that point. Both grades stand.
- The other disagreement was on 19804. Both passes found no evidence
  of binding the spacebar. They differed over whether keyboard
  scrolling established the broader operation under a fixed header.
  Overall, 44 of 46 grades and 45 of 46 Direct decisions matched.

## What the percentages predicted

The original question asked for the chance that the chosen README's
first 16,384 bytes alone would qualify. Average the four probabilities
within each question. Score that mean against the third excerpt's
Direct label, even if another excerpt had already qualified. The
third excerpt on 13705 was missing. On 81633 the missing excerpt
was the second, so the third still enters this calculation.

Gap is forecast minus observed rate in percentage points. Brier is
the mean squared probability error. Lower is better. Half always
predicts 50%. Other uses the rate on all other readable thirds in the
same group and pass. It requires their labels.

| Questions and pass | Readable | Mean forecast | Direct | Gap | Brier | Half | Other |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| All A | 15 | 68.82% | 5/15 | 35.48 | 0.3124 | 0.2500 | 0.2551 |
| All B | 15 | 68.82% | 4/15 | 42.15 | 0.3141 | 0.2500 | 0.2245 |
| Nonempty A & B | 12 | 73.31% | 4/12 | 39.98 | 0.3141 | 0.2500 | 0.2645 |

Omitting one question at a time and scoring the **remaining**
questions gives the following ranges. Each question is one unit.
The two passes cover the same material.

| Questions and pass | Direct rate | Brier |
| --- | ---: | ---: |
| All A | 28.57%–35.71% | 0.2837–0.3347 |
| All B | 21.43%–28.57% | 0.2855–0.3365 |
| Nonempty A & B | 27.27%–36.36% | 0.2778–0.3426 |

## Spending two further requests

Six questions had a Direct in both passes, one had a Direct in
only one pass and two had missing documents. The remaining seven
had three complete negative Direct decisions in both passes.
Six of the seven had three nonempty search pages.

Each method could use at most two more GitHub requests per question
and one new excerpt of up to 16,384 bytes. Rank took the highest
unread project. Choice selected a different project from the remaining
menu. Inside selected a file from a pinned tree. Both selectors saw
the same earlier README for that question. Rank used no selector.
For Inside, the grader saw both the earlier README and the added file.
For Rank and Choice, only the new README counted.

The anchor for Inside was the unanimous choice if both passes
assigned O there, then the first or second project with two O grades.
When none existed, it was the unanimous choice. Both eligibility
and the anchor use the two completed grading passes. Every first
gain required new evidence for a missing condition. A claim already
established by the earlier text earned zero.

Each pair shows pass A then B. D is a documented route and I is an
implementation credit. B marks an explicit conflict. O and U have
the meanings above. Joint means both initial readers gave the anchor
an O. The 21 new readings were distinct.

| ID | Joint | Rank | Choice | Inside |
| ---: | --- | --- | --- | --- |
| 19804 | Yes | UU | OO | OB |
| 3425 | No | OO | OO | BB |
| 68908 | No | UU | **DD** | OO |
| 55714 | No | OO | OO | **II** |
| 54826 | Yes | OO | OO | BB |
| 37190 | Yes | UU | OO | OO |
| 13496 | Yes | UU | OO | OO |

**Both passes credited one new solution each to Choice and Inside,
on different questions.** They agreed on 20/21 grades and all 21
binary outcomes. On 19804 they differed over how to classify repeated
20-pixel scrolling by webcam gesture for a task about spacebar distance.

The last two columns are wins / losses / ties for Inside against
each control. All follow-up comparisons were resolved. Paired net
gains are wins minus losses.

| Questions | N | Rank | Choice | Inside | vs Rank | vs Choice |
| --- | ---: | ---: | ---: | ---: | --- | --- |
| All | 7 | 0 | 1 | 1 | 1 / 0 / 6 | 1 / 1 / 5 |
| Nonempty | 6 | 0 | 1 | 1 | 1 / 0 / 5 | 1 / 1 / 4 |
| Joint | 4 | 0 | 0 | 0 | 0 / 0 / 4 | 0 / 0 / 4 |
| Other | 3 | 0 | 1 | 1 | 1 / 0 / 2 | 1 / 1 / 1 |

### What changed in the evidence

- **68908, Choice.** Cimian describes [automatic Windows client updates](https://github.com/windowsadmins/cimian/blob/8e1b3eef61c0e499f1dc3fd28fc33f6153fe3141/README.md#L32-L36),
  a [shared package policy](https://github.com/windowsadmins/cimian/blob/8e1b3eef61c0e499f1dc3fd28fc33f6153fe3141/README.md#L179-L186)
  and a [central deployment trigger](https://github.com/windowsadmins/cimian/blob/8e1b3eef61c0e499f1dc3fd28fc33f6153fe3141/README.md#L257-L258).
  No fleet job ran.
- **55714, Inside.** The Labelme fork documents [local image input
  and JSON annotations](https://github.com/zhong110020/labelme/blob/30bf3125915138db5d3938c3b249c37dce5011dc/README.md#L127-L136).
  The converter [opens those JSON files](https://github.com/zhong110020/labelme/blob/30bf3125915138db5d3938c3b249c37dce5011dc/examples/instance_segmentation/labelme2coco.py#L83-L88)
  and [reads the points of each shape](https://github.com/zhong110020/labelme/blob/30bf3125915138db5d3938c3b249c37dce5011dc/examples/instance_segmentation/labelme2coco.py#L111-L117)
  before making masks. The vertices are in the **input** JSON.
  Both initial readings flagged offline use. The added file shows the
  consumer of the coordinates. It does not trace the GUI writer or
  explicitly establish disconnected Windows operation. Both I grades
  are preserved. See the [sensitivity check](../../README.md#does-agreement-predict-a-complete-answer).
- On 13496 the SVG [outline pipeline](https://github.com/elenaku/svg2pes/blob/5fc933863b2c4d553e2580c49d265964f320b16b/svg2pes.py#L3-L24)
  starts with a bitmap. The file delegates [other modes](https://github.com/elenaku/svg2pes/blob/5fc933863b2c4d553e2580c49d265964f320b16b/svg2pes.py#L203-L228)
  elsewhere. On 54826 the [six synchronization options](https://github.com/vim-scripts/dirdiff.vim/blob/6c111f8b10c464afa45c6b62820bf3b50828c627/doc/dirdiff.txt#L45-L68)
  include always taking one side. None selects the newer file per path.
  Neither case earned a first gain.

### Requests and reading costs

| Method | Requests | Response bytes | Choice packet bytes | Grading packet bytes per pass |
| --- | ---: | ---: | ---: | ---: |
| Rank | 14 | 443,098 | 0 | 99,241 |
| Choice | 14 | 109,755 | 82,042 | 50,796 |
| Inside | 14 | 888,528 | 79,307 | 168,410 |

The [per-question costs](costs.tsv) include the tree request in
Inside. The tree response contained 2,312 entries for 68908 and
279 for 55714. Only the first 200 entered file filtering in each.
All eligible menu rows fit within 8,192 bytes. No requests were
shared across methods. The 68908 tree and file accounted for
627,222 of Inside's 888,528 bytes.

Response sizes count bodies received by the application, including
metadata. Excerpt sizes count decoded text kept. Packets count UTF-8
bytes including instructions, without the outer dispatch, tool
wrapper or reply. Inside grading includes the prior text. These
measures omit tokens, billing and service overhead.

## Collection record

All times are UTC on 2026-12-27. The plan was fixed locally after
seeing prior selections, before reading the 48 documents. Its
[SHA-256](SEALS.sha256) was recorded at launch at 13:23:59.
Publication followed collection. This used ARIQ `40b955b` on
macOS 26.1, Apple M3 Pro, Node 25.2.1 and Python 3.15.2.

- **13:23–14:42.** The 96 anonymous requests resolved all 48 commits
  and returned 46 READMEs and two HTTP 404s. Eight texts were cut
  at the byte limit. Bodies totalled 3,480,557 bytes. Reviewing the
  46 excerpts took 472,667 packet bytes per pass.
- **14:47 and 14:53.** Initial passes A and B closed. All 92 replies
  were parsed. The earlier eight synthetic grade checks matched.
  On eight additional follow-up controls, seven grades matched.
  An uncalled helper got blocked where operation was expected. The
  exact-grade check failed. All eight first-gain decisions matched.
  The study continued with the original rubric and all grades kept.
- **14:53–15:41.** Seven trees arrived before selection. All 14
  choices were fixed by 14:55:15, before any new file or README
  request. The next 35 requests resolved 14 commits and obtained
  14 READMEs and seven files. Eight texts were cut. The whole
  diagnostic used 138 requests across all methods, excluding the
  previously captured searches.
- **15:44 and 15:47.** Follow-up passes closed with 42 parseable
  grades. Every selection and grade used a fresh Codex context
  instructed to use its packet alone. Graders saw no ranking,
  forecast or method labels. Paired documents reveal the type of
  action. No model or effort override was set. Exact model,
  effective effort, sampling and cache use are unknown.

## Offline replay

From the repository root with Node 22.22 or 24, run

```sh
d=evals/unknown-unknowns/discovery/combination
(cd "$d" && shasum -a 256 -c SEALS.sha256)
(cd "$d/agreement" && shasum -a 256 -c SEALS.sha256)
node --experimental-transform-types "$d/agreement/replay.mjs"
```

With the project dependencies installed, run `npm test -- test/evals/discovery-agreement.test.ts`.

The [scorer](replay.mjs) reconstructs the cohort, initial ranks,
forecasts, eligibility, anchor and next rank from the original pages,
choices and [saved judgments](evidence.json). The `reads` keys join
question ID and repository. Each `follow` record identifies the
anchor, other choice and added file. Grades and line citations are
in A, B order. Lines are relative to each file at its commit.
`earlier` cites the anchor README. `length` counts numbered lines in
the excerpt, including a final empty line when present.

Replay checks citation ranges and recomputes both passes. It cannot
recreate selection packets, recover full trees, measure bytes again
or establish whether the cited lines suffice. The raw texts, menus
and replies stay out of the repository. No new search, model calls
or candidate software execution are needed.
