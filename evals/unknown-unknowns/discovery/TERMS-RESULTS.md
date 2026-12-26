# Choosing the fourth query

One writer saw the [operation, constraint and three planned queries](TERMS.md).
A different writer had also seen [two excerpts](CONTINUE.md). Both
sets of terms were sent in this capture. The two earlier reads were
retained, giving each arm 32 logical search slots and 24 read slots
across eight tasks. The subsequent read used the first unread project
from the fourth page, with a fallback to the third ordinary result.

## Third reads

Three tasks already had a qualifying excerpt. The first five rows
were the opportunities to add one. Bold marks full support under the
[reading rule](READING.md). C labels refer to the [previous
grades](CONTINUE-RESULTS.md#source-record). Both WebGPU queries
returned an empty page, so both used the fallback.

| Question | Already supported | Without excerpts | Read | With excerpts | Read |
| --- | --- | --- | --- | --- | --- |
| 79294 | No | postgresql html documentation | B04 | schema documentation html | C15 |
| 65090 | No | python gedcom export | B03 | python write gedcom | C17 |
| 32246 | No | desktop palette extractor | **C19** | desktop palette extractor | **C19** |
| 83663 | No | golang mysql engine | B02 | golang sql engine | C02 |
| 51303 | No | xpath cursor attributes | C14 | xpath cursor attributes | C14 |
| 25381 | Yes | memory status bar | B01 | terminal memory status | C01 |
| 69967 | Yes | typescript interface validator | B05 | generate type guards | **C03** |
| 85421 | Yes | webgpu buffer inspector | C06 | webgpu buffer inspection | C06 |

Each arm added one confirmed document and had one unresolved outcome.
Both selected C14, whose original revision lookup returned HTTP 409.
That read was never replaced. Counting it either way gives one to two
gains per arm and a paired difference of zero. All eight queries
from the earlier writer repeated their previous ordered name lists.

## Four ways to search for a desktop palette tool

Only the wording changed in these ordinary ten-result searches.
Rank refers to `demol1shed/palettemaker`. The prior two reads were
`tj/palette` and `rodartha/colorpalette`. Only the shared query in
the last row had a new read slot in this comparison.

| Query | Rank in ten | First unread name |
| --- | ---: | --- |
| palette generator | absent | johnkorzhuk/grabient |
| desktop palette generator | absent | alexandr-sol/telegram-theme-noctalia |
| palette extractor | absent | jariz/vibrant.js |
| desktop palette extractor | 1 | demol1shed/palettemaker |

The project had three stars at both captures. It did not occur on
any of the ten [original pages](RESULTS.md#first-three-ordinary-searches)
for this question. Its name differs from the historical target
`zottelchen/jca`.

## Post hoc check of the reading order

After opening the results, we held all four searches and the first
two reads fixed. We compared reading the first unread name on the
last page with reading the first unread name from ARIQ's [standard
merge](../shortlist/score.mjs) of all four pages. The table covers all
five initial gaps. It shows where the fourth-page choice landed in
the merged top 15. The last column is the excerpt that the merged
order would have read instead. No additional documents were opened.

| Question | Rank without excerpts | Rank with excerpts | First unread after merge, both arms |
| --- | ---: | ---: | --- |
| 79294 | 4 | 4 | C09 |
| 65090 | 4 | 4 | C16 |
| 32246 | 6 | 6 | D27 |
| 83663 | 4 | 4 | C12 |
| 51303 | outside | outside | C07 |

All five merged selections matched the original third choices. None
had a full grade. [D27](READING-RESULTS.md#question-32246) describes
an Android view. C19 appeared at rank six with either set of terms.

### Historical names under the same reading budget

A separate post hoc check used the 58 questions with three nonempty
ordinary pages. The first two reads already included the historical
name on six tasks. The cells list **additional question IDs** where
the third selection matched the historical name. This checks names
only. All rows use three read slots per task. The first row needs
three searches and each other row four. The ordinary third choice
is also the fallback for an extra page with no unread name.

| Extra page | First unread after merge | First unread on extra page |
| --- | --- | --- |
| None | 24824, 3343 | – |
| R1 | 24824, 3343 | none |
| R2 | 24824, 3343 | none |
| R3 | none | 91162, 49232 |
| A4 | 24824, 3343 | 65090 |

## Selected source check outside scoring

The [question](https://softwarerecs.stackexchange.com/q/32246)
also requests free, offline operation on 64-bit Windows 10.
The [README](https://github.com/demol1shed/PaletteMaker/blob/1e210d8c8de582d2f3a96e3cbedcdee1deb5a664/README.md#L23-L30) names Windows 11 x64
and Linux x64 for the desktop downloads. We inspected the following
at the same commit as C19.

- The [desktop view](https://github.com/demol1shed/PaletteMaker/blob/1e210d8c8de582d2f3a96e3cbedcdee1deb5a664/src/PaletteMaker.UI/Views/MainView.axaml#L145-L175)
  binds a 2–48 slider and the swatch list. The [view model](https://github.com/demol1shed/PaletteMaker/blob/1e210d8c8de582d2f3a96e3cbedcdee1deb5a664/src/PaletteMaker.UI/ViewModels/MainViewModel.cs#L152-L168)
  passes the chosen limit into the extractor. Its [base class](https://github.com/demol1shed/PaletteMaker/blob/1e210d8c8de582d2f3a96e3cbedcdee1deb5a664/src/PaletteMaker.UI/ViewModels/PaletteScreenViewModel.cs#L61-L66)
  creates one swatch per returned color.
- The [extractor](https://github.com/demol1shed/PaletteMaker/blob/1e210d8c8de582d2f3a96e3cbedcdee1deb5a664/src/PaletteMaker.Core/PaletteExtractor.cs#L53-L68)
  filters clusters by weight and merges similar colors. The [test source](https://github.com/demol1shed/PaletteMaker/blob/1e210d8c8de582d2f3a96e3cbedcdee1deb5a664/tests/PaletteMaker.Tests/PaletteExtractorTests.cs#L83-L119)
  asserts counts of 48 and 24 on a synthetic image with 48 strips
  at zero merge strength. These are configured limits on a specific
  input. The [CI run](https://github.com/demol1shed/PaletteMaker/actions/runs/51117516751)
  reports a successful test job on [Ubuntu](https://github.com/demol1shed/PaletteMaker/blob/1e210d8c8de582d2f3a96e3cbedcdee1deb5a664/.github/workflows/ci.yml#L18-L28).
  We did not run these tests or the app.
- The [desktop project](https://github.com/demol1shed/PaletteMaker/blob/1e210d8c8de582d2f3a96e3cbedcdee1deb5a664/src/PaletteMaker/PaletteMaker.csproj#L4-L10)
  references a [manifest](https://github.com/demol1shed/PaletteMaker/blob/1e210d8c8de582d2f3a96e3cbedcdee1deb5a664/src/PaletteMaker/app.manifest#L4-L8)
  with an ID that [Microsoft maps to both Windows 10 and 11](https://learn.microsoft.com/en-us/windows/win32/sbscs/application-manifests).
  No offline Windows 10 run or full-task assessment was performed.

## Run record

UTC on 2026-12-26. The [protocol](TERMS.md) and shuffled input were
hashed at 18:11:43, the new queries at 18:12:07 and the request
schedule at 18:12:22. The independent Codex sessions used different
instructions. Their precise builds, training exposure and token
costs are unknown. No human participant supplied a judgment.

The paired comparison used 14 distinct searches. Two queries were
identical across arms and therefore shared. Three extra queries
completed the four-cell check. From 18:12:43 through 18:14:35,
all 17 searches returned HTTP 200 with at least 6,301 ms between
responses and subsequent sends. They supplied 132 repository positions.
The five new projects required 10 HTTP requests from 18:14:35 through
18:14:48. All returned HTTP 200. No excerpts were truncated. Grades
were sealed at 18:15:00 before decoding. A second masked assessment
agreed on all five.

The source check was separate from scoring. We retrieved six
PaletteMaker files at 18:10:14–17, before sealing the terms protocol,
and three at 18:13:30–31. The new query writer had no access to those
files. The two sets of query terms and the request order were sealed
before any of the 17 searches.

The [snapshot](terms.json) stores queries by question and pages in
request order. Each result is a [compact ranking tuple](../shortlist/README.md#reproduce-without-network-access).
The [scorer](terms.mjs) uses these fields for the post hoc comparison.
Unpacking all names reproduced the earlier name-only scores and grades.
Rank zero denotes absence from the displayed list.

## New excerpts

| ID | Question | Pinned source | Grade | Observation |
| --- | --- | --- | --- | --- |
| B01 | 25381 | [paradoxxxzero/gnome-shell-system-monitor-applet](https://github.com/paradoxxxzero/gnome-shell-system-monitor-applet/blob/2552673aa56532045bb9eedd3eb29cd88faa7d6f/README.md#L1-L6) [L20](https://github.com/paradoxxxzero/gnome-shell-system-monitor-applet/blob/2552673aa56532045bb9eedd3eb29cd88faa7d6f/README.md#L20) [L53](https://github.com/paradoxxxzero/gnome-shell-system-monitor-applet/blob/2552673aa56532045bb9eedd3eb29cd88faa7d6f/README.md#L53) | unshown | A GNOME Shell extension mentions GPU memory monitoring. The excerpt gives no refreshed memory reading in a terminal. |
| B02 | 83663 | [didiyudha/go-mysql](https://github.com/didiyudha/go-mysql/blob/7b770e7991d03c6124f9c1347b63f9a8a761f7a3/README.md#L1-L4) [L17](https://github.com/didiyudha/go-mysql/blob/7b770e7991d03c6124f9c1347b63f9a8a761f7a3/README.md#L17) | unshown | The Go example connects to MySQL and displays data in a template without showing an in-memory table. |
| B03 | 65090 | [summittdweller/gedcom-to-hugo](https://github.com/summittdweller/gedcom-to-hugo/blob/5e8b087601aba76910380a0336da1a304cd09b91/README.md#L1-L5) | unshown | The Python scripts read GEDCOM and produce Markdown files. They do not show GEDCOM output. |
| B04 | 79294 | [romantu/chm-documentation](https://github.com/romantu/chm-documentation/blob/f5e9becd9b60ddcf6b1b22a47fe618c8ff5a6acf/README.md#L1-L15) | unshown | The archive lists PostgreSQL help files. It gives no procedure for generating pages from a schema. |
| B05 | 69967 | [standard-schema/standard-schema](https://github.com/standard-schema/standard-schema/blob/d1bedc0baf1e74b3321818f1ff4b888415a00bfc/README.md#L14-L20) [L68-81](https://github.com/standard-schema/standard-schema/blob/d1bedc0baf1e74b3321818f1ff4b888415a00bfc/README.md#L68-L81) [L84-92](https://github.com/standard-schema/standard-schema/blob/d1bedc0baf1e74b3321818f1ff4b888415a00bfc/README.md#L84-L92) | unshown | The specification defines a validation interface. It supplies no runtime check against a TypeScript type. |
