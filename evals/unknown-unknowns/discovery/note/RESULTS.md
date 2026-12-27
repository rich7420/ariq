# Does a sentence about the first two reads help choose a third?

On 24 new questions, Note gained **1.5 more Direct routes than Plain**
in each grading pass. The [plan](PLAN.md) required at least two more
than both Plain and Rank in each pass. This block stopped at 24.

[Questions, choices and citations](DOCUMENTS.md) ·
[Source check on the two differences](TRACE.md) ·
[Interpretation](../README.md#can-the-first-reader-help-choose-the-third-document)

## The paired comparison

Each policy used the same three GitHub searches and the same first
two projects. **Rank** took position three. **Plain** saw a shuffled
menu of the remaining displayed names, descriptions and topics.
**Note** also saw one sentence about evidence in the first two
documents. Each chooser picked a single project in each of two
separate sessions. The score averages those draws within a question.
For example, finding a route once in two draws earns half a gain.

A gain requires that the first two excerpts lack a Direct route and
the third excerpt alone documents both the operation and how to
avoid the specified work. Total includes initial successes. The last
three columns split mean gains by the earlier evidence for the basic
operation. Both passes had 11 questions with support, including six
with a Direct route, 11 without support and two with missing evidence.

| Pass | Choice | First two | Draw 1 gain | Draw 2 gain | Mean gain | Total | Gain after operation | First operation | Operation unknown |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A | Rank | 6 to 8 | 0 | – | 0 | 6 to 8 | 0 | 0 | 0 |
| A | Plain | 6 to 8 | 4 to 5 | 4 | 4 to 4.5 | 10 to 12.5 | 1 | 3 to 3.5 | 0 |
| A | Note | 6 to 8 | 5 | 6 to 7 | 5.5 to 6 | 11.5 to 14 | 1.5 | 4 to 4.5 | 0 |
| B | Rank | 6 to 8 | 0 | – | 0 | 6 to 8 | 0 | 0 | 0 |
| B | Plain | 6 to 8 | 5 to 6 | 5 | 5 to 5.5 | 11 to 13.5 | 1 | 4 to 4.5 | 0 |
| B | Note | 6 to 8 | 6 | 7 to 8 | 6.5 to 7 | 12.5 to 15 | 1.5 | 5 to 5.5 | 0 |

The paired counts compare each question's mean gain. A positive
difference counts as one win even when the difference is half a gain.
Intervals enumerate missing outcomes once per question and project,
preserving repeated selections across draws and policies. The paired
bounds are computed before adding across questions. They cover missing
documents only. We did not estimate population or model uncertainty.

| Pass | Comparison | Won | Lost | Tied | Unknown | Net gain |
| --- | --- | --- | --- | --- | --- | --- |
| A | Note minus Plain | 2 | 0 | 22 | 0 | 1.5 |
| A | Note minus Rank | 6 | 0 | 17 | 1 | 5.5 to 6 |
| A | Plain minus Rank | 4 | 0 | 19 | 1 | 4 to 4.5 |
| B | Note minus Plain | 2 | 0 | 22 | 0 | 1.5 |
| B | Note minus Rank | 7 | 0 | 16 | 1 | 6.5 to 7 |
| B | Plain minus Rank | 5 | 0 | 18 | 1 | 5 to 5.5 |

- On [30918](DOCUMENTS.md#question-30918) both Note draws selected
  gRex at position 13. Both Plain draws selected Cypher.js at seven.
  The first two documents lacked operation support. Both passes
  scored the difference as one.
- On [70273](DOCUMENTS.md#question-70273) all draws except the
  second Note draw selected the same project at position 12.
  The remaining draw selected Asset Register at 13. The first two
  documents supported the operation. Both passes scored the
  difference as half.
- The four missing documents were the second reads on
  [80144](DOCUMENTS.md#question-80144) and
  [30442](DOCUMENTS.md#question-30442), the third-ranked project
  on [20227](DOCUMENTS.md#question-20227) with an initial Direct,
  and one selection per chooser on [37607](DOCUMENTS.md#question-37607).
  The choosers picked the same two projects in reverse order there.

The two Plain draws disagreed on 1 of 23 choices. The Note draws
disagreed on 6 of 23. Comparing each Plain draw with each Note draw
gave 16 differences in 92 pairings. All four choices matched on 16
questions. Including the swap on 37607, the two choosers gave the
same weight to every project on 17 of 23. Before using any grades,
the maximum possible advantage for either chooser given these choices
was 3.5 gains. Only 30918 had two disjoint sets of choices. Five more
questions could differ by half a gain each.

## When all three searches returned candidates

This supplementary split uses all three raw page lengths per question
before the Standard merge. The second group has at least one
successful empty page. Slots count questions with a third name.

| Pages | Pass | Tasks | Slots | First two | Rank gain | Plain gain | Note gain | Note − Plain | Note − Rank | Plain − Rank |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| All nonempty | A | 18 | 18 | 6 to 7 | 0 | 3 | 4.5 | 1.5 | 4.5 | 3 |
| All nonempty | B | 18 | 18 | 6 to 7 | 0 | 3 | 4.5 | 1.5 | 4.5 | 3 |
| An empty page | A | 6 | 5 | 0 to 1 | 0 | 1 to 1.5 | 1 to 1.5 | 0 | 1 to 1.5 | 1 to 1.5 |
| An empty page | B | 6 | 5 | 0 to 1 | 0 | 2 to 2.5 | 2 to 2.5 | 0 | 2 to 2.5 | 2 to 2.5 |

Both passes gave gains on [43428](DOCUMENTS.md#question-43428)
(Windows screen recording), [55039](DOCUMENTS.md#question-55039)
(shared calendar) and [62232](DOCUMENTS.md#question-62232) (captions)
for both choosers in both draws with all three pages nonempty.
The last had operation support beforehand. The two differences
above are in this same group. Among the other six questions,
[83262](DOCUMENTS.md#question-83262) (Windows guides) gained in
both passes. [11611](DOCUMENTS.md#question-11611) gained only in B
and 37607 remained unresolved. None of the observed gains depended
on an unreadable initial document.

## Seven reads across 23 questions

This secondary replay distributes seven third reads across a queue.
Confidence predicts whether the selected excerpt alone qualifies.
A gap means no initial Y, including cases with an unavailable read.
The joint rule gives priority to gaps, then higher confidence.
Each draw gets its own ordering. Ties share any remaining capacity.
Values average across the draws and are rounded to two decimals
where needed.

| Pass | Choice | Uniform | No Y first | Confidence | No Y then confidence |
| --- | --- | --- | --- | --- | --- |
| A | Rank | 0 | 0 | – | – |
| A | Plain | 1.22 to 1.37 | 1.65 to 1.85 | 2 | 2 |
| A | Note | 1.67 to 1.83 | 2.26 to 2.47 | 2 | 3.5 |
| B | Rank | 0 | 0 | – | – |
| B | Plain | 1.52 to 1.67 | 2.06 to 2.26 | 2 | 2 |
| B | Note | 1.98 to 2.13 | 2.68 to 2.88 | 2 | 3.5 |

For Note, confidence alone spent five of seven reads on questions
with an earlier Y in **each** draw. The other two went to 43428 and
83262. Both joint rankings included those two, 30918 and 70273, in
both draws. Only Note chose gRex and Asset Register. The secondary
difference between the two joint rules comes from the same two
questions as the primary difference.

<details>
<summary>Paired changes in queue gains</summary>

| Comparison | Net A | Net B |
| --- | --- | --- |
| Plain joint minus Rank gap | 2 | 2 |
| Plain joint minus Rank uniform | 2 | 2 |
| Plain joint minus Plain confidence | 0 | 0 |
| Plain joint minus Plain gap | 0.15 to 0.35 | -0.26 to -0.06 |
| Plain joint minus Plain uniform | 0.63 to 0.78 | 0.33 to 0.48 |
| Note joint minus Rank gap | 3.5 | 3.5 |
| Note joint minus Rank uniform | 3.5 | 3.5 |
| Note joint minus Plain joint | 1.5 | 1.5 |
| Note joint minus Plain confidence | 1.5 | 1.5 |
| Note joint minus Plain gap | 1.65 to 1.85 | 1.24 to 1.44 |
| Note joint minus Plain uniform | 2.13 to 2.28 | 1.83 to 1.98 |
| Note joint minus Note confidence | 1.5 | 1.5 |
| Note joint minus Note gap | 1.03 to 1.24 | 0.62 to 0.82 |
| Note joint minus Note uniform | 1.67 to 1.83 | 1.37 to 1.52 |

</details>

## Checking the citations

After scoring we checked all 22 projects graded Direct in either
pass against the cited text. This sensitivity analysis changes
individual document credits in memory, keeping every note, mark,
choice, forecast and missing value fixed. We did not adjudicate or
replace either pass.

| Citation under review | Evidence in the excerpt |
| --- | --- |
| [11611, rank 4](DOCUMENTS.md#question-11611) | A self-hosted checklist broadcasts changes. The app calls an installation a deployment. [Conflicting edits need reconciliation](https://github.com/l1mey112/checkerboxer/blob/221faf085672c3c57153c4e767d1b714aca69114/README.md#L80-L84). Only B gave Direct. |
| [48151, ranks 1 and 15](DOCUMENTS.md#question-48151) | Both passes accepted a one-line Android description mentioning codes saved to CSV. It does not illustrate multiple items in one order. Only B also accepted an inventory list that aggregates scans by code. A third candidate at four mentions saving a list and links an APK without naming the platform. |
| [20122, rank 2](DOCUMENTS.md#question-20122) | The lab provisions software for detection research. The excerpt does not identify a general development toolchain. Rank one already has an IDE and development kits. |
| [62232, ranks 12 and 15](DOCUMENTS.md#question-62232) | PupCaps shows repeated text in several cues of one subtitle file. The other project shows a text file of captions for batch outputs. [Timed captions also appear as separate arguments](https://github.com/ArielleTolome/overlay-text-video-editor/blob/8fdb2efdc7cd5f41a42a230205436aef2158351d/README.md#L174-L175). Neither shows an explicit replace-all operation. |
| [43428, ranks 3 and 7](DOCUMENTS.md#question-43428) | Rank seven documents Windows, microphone and simultaneous picture-in-picture capture. Rank three records a synchronized camera track and excludes the inset from raw capture. The text does not establish that users must synchronize or composite by hand. |

The table gives the paired net Note minus Plain. Each row starts
from the original grades. Withholding means ignoring a Direct credit
on the specified document in whichever pass gave it.

| Change | A | B |
| --- | ---: | ---: |
| Withhold the checklist, the inventory list or the lab, one at a time | 1.5 | 1.5 |
| Withhold only the initial scanner | 1.5 | 1 |
| Withhold both scanner and inventory list | 1.5 | 1.5 |
| Withhold only the batch caption variants | 1 | 1 |
| Withhold both caption choices | 1.5 | 1.5 |
| Withhold checklist, both barcode projects above, lab and batch variants | 1 | 1 |
| Withhold those five and PupCaps too | 1.5 | 1.5 |
| Withhold gRex | 0.5 | 0.5 |
| Withhold Asset Register | 1 | 1 |
| Withhold both favorable choices | 0 | 0 |
| Accept Cypher.js as Direct | 0.5 | 0.5 |

Under the five-document check both passes have five to seven initial
successes, zero Rank gains, four to 4.5 Plain gains and five to 5.5
Note gains. Withholding both caption choices in that check yields
three to 3.5 Plain and 4.5 to five Note gains. The separate
[source inspection](TRACE.md) does not enter any of these counts.

## Sample and conduct

Dates are 2026-12-27 UTC. This is an exploratory follow-up from
`6104574160ee9e091f4307e904489d944e62ea26`. We used an Apple M3 Pro,
macOS 26.1, Node 25.2.1 for collection and Python 3.15.2 for sampling
and checks. The reader and chooser sessions used Codex with the
inherited model and reasoning setting. We did not specify overrides.
The effective model build, sampling parameters and billed tokens
were unavailable. Fresh contexts can still make the same errors.

1. At 07:40:34 we fixed the continuation of the [screen](../workflow/PLAN.md#screen)
   in its original seed 19 order. We reviewed 57 prompts from
   positions 68–124 on Software Recommendations Stack Exchange,
   retaining 24. Two more prompts were visible at the end.
   The archive required an accepted answer. We used only the questions.
   At 07:42:37 we froze the cards. Three writers received eight each.
   The [plan](PLAN.md) and [queries](queries.json) were committed at
   `9a75abe4092d6fe90ba63fe41874d811e75365ae` before the first request.
   Their concatenated SHA-256 was
   `a58a5d93a73af1f8e1dd3d00b9ae082152f31394ba9c99c982d4f335ffd8d099`.
2. From 07:47:57 to 07:56:08, all 72 distinct anonymous search
   requests returned HTTP 200. There were 510 positions, seven
   successful empty pages, no incomplete pages and no retries.
   The shortest gap after completion was 6.3 seconds. We kept
   [11990](DOCUMENTS.md#question-11990) with just one project and
   zero possible gain. Each other question had a third slot.
3. The first reads began at 07:56:10. At 07:59:46, after seeing
   aggregate counts and the question with one name, we added the
   breakdown by nonempty pages and a check of positive citations.
   The initial requests had started. No documents, menus or judgments
   had been inspected. This addition left the primary comparison,
   allocation and stopping rule unchanged. At 08:11:05 we fixed the
   one-excerpt-per-grader procedure before starting reader sessions.
4. At 08:28:17 the 47 initial reads had produced 45 texts and two
   HTTP 404 responses. Only the 23 tasks with a third slot went to
   an initial reader. Each saw one card and two excerpts or missing
   markers. We froze the notes at 08:32:16. All 23 passed the
   content and length checks. Fifteen had two negative marks,
   six had one positive and one negative, and two had one negative
   and one missing.
5. We fixed all 92 chooser packets at 08:32:17, and all selections
   at 08:42:18. Each chooser saw one task. We rotated launch order
   and kept the seed 23 menu order identical for all four choices
   on a question. We checked the packet contents byte for byte.
   Only the sentence and its label differed across conditions.
   Every choice and confidence was valid. No task was excluded.
   We requested the 50 additional projects only after this lock.

**Parsing change.** After receiving the notes, before creating any
chooser packets, we recorded a change to the local delimiter parser.
We accepted spaces or tabs around fields or between marks and one
trailing percent sign on a whole percentage. We retained the original
lines. The literal parser would have rejected all 23 sets of marks.
It would have accepted all 92 menu numbers and rejected 25 confidence
fields. No words, marks, numbers, length limits or substantive
criteria changed. We did not ask for replacement responses.

## Capture and cost

The last README request finished at 10:27:57. Resolving and reading
97 unique projects took 194 anonymous HTTP sends including three quota
waits. Each commit resolved. Of 97 README requests, 93 succeeded
and four returned HTTP 404. No retries or substitutions. The shortest
interval from response headers to the next send was 1,002 ms.
The shortest interval after a completed README read was 1,000 ms.
The end of parsing a commit response was not logged separately. No
search, wait for headers, or README request took over 30 seconds
once sent.

The 93 texts contained 577,923 bytes after UTF-8 decoding and
re-encoding. Nine hit the raw 16,384-byte limit with more data
remaining. There were six replacement characters in the texts.
One truncated excerpt ended in a replacement character and encoded
to 16,385 bytes. The following are logical costs for one policy at a
time. Add the shared row to one selection row. Coincident selections
reused the same captured files.

| Logical reads | Slots | Unavailable | Truncated | Decoded bytes |
| --- | --- | --- | --- | --- |
| Shared | 47 | 2 | 5 | 257,897 |
| Rank 1 | 23 | 1 | 2 | 158,197 |
| Plain 1 | 23 | 1 | 1 | 118,145 |
| Plain 2 | 23 | 0 | 1 | 130,725 |
| Note 1 | 23 | 0 | 2 | 134,818 |
| Note 2 | 23 | 1 | 2 | 142,078 |

- The 23 menus contained 271 entries and took 50,747 UTF-8 bytes.
  One Plain draw took 23 choices, 73,523 input bytes including those
  menus. One Note draw took 23 choices and 78,076 bytes. The extra
  sentence and label together cost 4,553 bytes across the draw.
  There were 303,198 chooser input bytes across all four draws.
- Acquiring the notes and marks required 23 earlier judgments and
  296,986 input bytes including numbered text. Both are charged
  wherever used, once for both Note draws. Rank used no chooser.
  Using marks in a queue incurs this earlier cost even for Rank or
  Plain. Packet bytes exclude the session wrapper, system messages,
  intermediate tool overhead and output tokens.
- Separate evaluation took two passes of 93 judgments, each pass
  reading 872,525 bytes including instructions, cards and numbered
  excerpts. The [source check](TRACE.md) adds separate calls.

A control packet matched seven of seven known examples before
grading. At 10:28:04 we fixed the masked documents in seed 24 order.
Each new session was instructed to read only its own packet. That
restriction was by instruction, without filesystem isolation.
Responses were transcribed into local records. We restored a copied
phrase in one explanatory gloss from the original response before
locking B. No grade, identifier or citation changed. We locked A at
10:38:53 and B at 10:51:13, joining choices and grades at 10:51:14.
All 186 responses had valid line references.

On the 93 readable excerpts the two passes agreed on 87 grades,
with 20 Direct in both and two more in B. They also differed on
three Operation versus Unshown judgments and one Operation versus
Blocked. The 46 earlier marks contained six Y, all Direct in both
passes, two unavailable and 38 N. One N, the lab on 20122, received
Direct in both passes. The other initial read on that question was
already marked Y.

## Reproduce the scores offline

Use Node 22.22 or 24 from the repository root. The [inputs](outcomes.json)
contain the ordered search pages as [compact tuples](../../shortlist/README.md#reproduce-without-network-access),
the two choices and confidence percentages per method, initial marks
and paired grades keyed by question and repository. They replay the
recorded choices. The full text of search descriptions and README
files, and the model draws, are outside the replay.

```sh
d=evals/unknown-unknowns/discovery/note
(cd "$d" && shasum -a 256 -c SEALS.sha256)
node --experimental-transform-types "$d/replay.mjs"
node --experimental-transform-types "$d/replay.mjs" --second
```

For the page split, use the `initial` queries in [each card](queries.json)
to look up the three `results` lengths. Group the corresponding
`cases` by whether the minimum is positive. Sum each group's `solved`
and `gain` endpoints. Count paired wins, losses, ties and unknowns
by intersecting the group's IDs with each list in `pairs`. Here
Rank gains are zero and Note minus Plain is exact on every question.
Avoid subtracting marginal bounds for the two choosers.

The following reruns the citation checks. Output fields are changes,
pass (A = 0), earlier successes, Rank gains, Plain gains, Note gains
and paired Note minus Plain. Only Direct status enters those fields.
The Python cross-check used exact fractional weights, matching both
passes, the 28 rows below and both passes on 320 synthetic fixtures
(4,104 generated questions, seed 25) within `1e-12`.

```sh
node --experimental-transform-types --input-type=module <<'JS'
import {readFileSync} from 'node:fs';
import {score} from './evals/unknown-unknowns/discovery/note/replay.mjs';
const load = key => JSON.parse(readFileSync('evals/unknown-unknowns/discovery/note/' + key + '.json'));
const tasks = load('queries');
const set = ['checkerboxer', 'mfxbarcode', 'barcode-android', 'logdetectionlabvmware', 'overlay-text-video-editor'];
for (const change of [[], ...set.map(name => [name]), set.slice(1, 3), set.slice(4).concat('pupcaps'),
    set, [...set, 'pupcaps'], ['grex'], ['asset-register'], ['grex','asset-register'], ['+cypher.js']]) {
  const input = load('outcomes');
  for (const name of change) {
    const keys = Object.keys(input.grades).filter(k => k.endsWith('/' + name.replace('+', '')));
    if (keys.length !== 1) throw Error(name);
    const id = keys[0];
    input.grades[id] = input.grades[id].map(g => name.startsWith('+') ? 'direct' : g === 'direct' ? 'unshown' : g);
  }
  for (const pass of [0, 1]) {
    const s = score(tasks, input, pass);
    const {rank, plain, note} = s.methods;
    console.log(JSON.stringify([change, pass, s.first, rank.gain, plain.gain, note.gain, s.pairs.note_plain.net]));
  }
}
JS
```
