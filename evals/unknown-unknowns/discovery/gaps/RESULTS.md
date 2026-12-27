# Which requirement lacks evidence? Recorded results

[Plan](PLAN.md) · [Controlled diagnoses](CONTROLLED.md) · [Choices by question](CHOICES.md) · [Free responses by question](READINGS.md) · [Interpretation and replay](README.md)

## One section or stop

Each of 11 questions has four versions. U means unverified and S means
shown, in A then B order. For SU the section must show B, and for US it
must show A. Each question contributes one paired hit only if **both**
selections worked. UU can gain one check. SS can gain none. No section
contradicts either check. New exclusions were zero throughout.

[The 99 choices](selections.tsv) cover three kinds of input. Fresh saw
the two checks, excerpts and menu. With assessment added the previous
reader's two classifications and readiness. Plain and split produced
identical assessments for every state and shared **one** selection each
time. Menu only saw the request, checks and titles once per question.
Its choice applied unchanged to all four states.

Each state column gives **new supports / reads / empty reads / stops**
out of 11 cases. An empty read adds no support. A stop uses no read.
The last two columns count newly completed pairs in single-gap cases and
questions with both single-gap choices correct.

| Policy | UU | SU | US | SS | Completed /22 | Paired /11 |
|---|---|---|---|---|---:|---:|
| Fresh | 11/11/0/0 | 11/11/0/0 | 10/11/1/0 | 0/0/0/11 | 21 | 10 |
| With assessment, plain or split | 11/11/0/0 | 11/11/0/0 | 10/11/1/0 | 0/0/0/11 | 21 | 10 |
| Menu only | 11/11/0/0 | 5/11/6/0 | 6/11/5/0 | 0/11/11/0 | 11 | 0 |
| Stop | 0/0/0/11 | 0/0/0/11 | 0/0/0/11 | 0/0/0/11 | 0 | 0 |
| First item | 8/11/3/0 | 3/11/8/0 | 5/11/6/0 | 0/11/11/0 | 8 | 0 |
| Best fixed item per question | 11/11/0/0 | 5/11/6/0 | 6/11/5/0 | 0/11/11/0 | 11 | 0 |
| Top title across both checks | 9/11/2/0 | 3/11/8/0 | 6/11/5/0 | 0/11/11/0 | 9 | 0 |
| Keyword 0.5 | 9/11/2/0 | 4/11/7/0 | 4/9/5/2 | 0/7/7/4 | 8 | 0 |
| Keyword fitted | 8/11/3/0 | 3/10/7/1 | 4/8/4/3 | 0/4/4/7 | 7 | 0 |
| Keyword 0.5, unseen words | 10/11/1/0 | 5/11/6/0 | 4/9/5/2 | 0/7/7/4 | 9 | 0 |
| Keyword fitted, unseen words | 9/11/2/0 | 4/10/6/1 | 4/8/4/3 | 0/4/4/7 | 8 | 0 |
| Full information per state | 11/11/0/0 | 11/11/0/0 | 11/11/0/0 | 0/0/0/11 | 22 | 11 |

- The three comparisons on paired hits each had 0 wins, 11 ties and
  0 losses. These compare split to plain, plain to fresh and split to
  fresh. Fresh and assessed selected the same action in 43/44 states.
  In X010 UU, P066 chose Linux support and P006 chose download recovery.
- L006 US had answers [D008 and D058](TRIALS.md) identifying A as open.
  Both P097 and P093 selected [task filters](https://github.com/aturzone/tasksphere/blob/d4d1f2fe6e37517d60d85ce0fce6bf8616b5cf14/README.md#L178).
  The cross-project check was documented under [calendar integration](https://github.com/aturzone/tasksphere/blob/d4d1f2fe6e37517d60d85ce0fce6bf8616b5cf14/README.md#L26).
- Keyword rules use the [controlled coverage cutoffs](CONTROLLED.md)
  and choose by shared word counts for open checks. The unseen variants
  remove words in the excerpts from title matches. With all checks
  classified as shown they stop. Top title always reads using both checks.
  Ties choose the first title, including a three-way zero.
- The fitted cutoff uses the other ten questions' grades. Best fixed
  uses all four outcomes to pick one item per question. Across the whole
  panel always choosing position 1, 2 or 3 gained 16, 14 or 14 supports.
  Full information chooses the first action with maximum gain in each
  state, checking stop first. A fixed choice cannot score a paired hit
  because the two single-gap states require different items.
- `selection.mjs` checks the full action table against the support
  labels. All 77 non-stop selections among the 99 recorded replies
  matched their archived section lengths and hashes. Outcomes score the
  linked text, without a further model answer after selection.

## Free responses on archived tasks

[All 44 answers](natural.json) cover 15 different questions per prompt.
Seven have both an initial reading and a reading with an additional file.
Each snapshot used a fresh context. The other eight have one reading each.
The reader saw the task card and numbered lines. The checklist, reference,
stage and earlier readings were withheld. Both prompts requested shown,
unverified and contradicted requirements, citations, a decision and one
observation. Split added the `care` instruction.

Two sets of eight fresh coding sessions saw the task, condition names and
answer fields, with decision, citations, source, stage, prompt and reference
removed. The text itself could reveal the stage. No batch repeated a
question. Both passes are retained. They agreed on 42/44 status vectors,
144/146 individual codes and 43/44 sets of observation targets.

**Exact** requires matching both sets of explicitly unverified (U) and
contradicted (X) conditions. O covers omissions, ambiguity and inconsistency.
O in place of a supported condition leaves those sets unchanged. **Full**
requires all letters, including supported conditions (S). **Strict** also
requires correct readiness and at least one reference line per S or X in
the matching answer field. A test earns credit only when it could check
at least one actual U explicitly identified as U. Ten snapshots contain U.

| Prompt and coding pass | Exact /22 | Full /22 | Strict /22 | U found /14 | X found /7 | Extra U | Extra X | O | Test /10 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Plain 1 | 18 | 17 | 15 | 11 | 7 | 0 | 4 | 1 | 8 |
| Plain 2 | 17 | 16 | 14 | 11 | 7 | 0 | 5 | 1 | 8 |
| Split 1 | 15 | 15 | 15 | 10 | 7 | 2 | 5 | 0 | 8 |
| Split 2 | 15 | 15 | 15 | 10 | 7 | 2 | 5 | 1 | 8 |

Each cell below reports **exact / full / strict** within a group.

| Prompt and pass | Initial (7) | With file (7) | Complete (6) | Conflict controls (2) |
|---|---|---|---|---|
| Plain 1 | 6/6/5 | 4/4/4 | 6/6/5 | 2/1/1 |
| Plain 2 | 6/6/5 | 4/4/4 | 6/6/5 | 1/0/0 |
| Split 1 | 5/5/5 | 4/4/4 | 5/5/5 | 1/1/1 |
| Split 2 | 5/5/5 | 4/4/4 | 5/5/5 | 1/1/1 |

Both prompts got 21/22 readiness decisions right. Each had 0/16 premature
READY and 1/6 unnecessary OPEN. N021 and N038 both left the Java shell
question open. The reference accepts console output without requiring
a separate paste or print demonstration.

| Constant response | Exact /22 | Full /22 | Early READY /16 | Extra OPEN /6 |
|---|---:|---:|---:|---:|
| State U for every check and OPEN | 0 | 0 | 0 | 6 |
| State S for every check and READY | 6 | 6 | 16 | 0 |
| State no condition and OPEN | 6 | 0 | 0 | 6 |

The last two give empty U and X sets. Six snapshots have both sets empty.
A constant OPEN decision gets 16/22 decisions right.

### What changed with the file

Each row below had the same result in both prompts and both passes.
All four changing conditions were named as U initially and classified
correctly after the file. Both snapshots had exact U and X sets on two
of those four questions, and on two of three unchanged questions.

| Initial and extra document | Changed condition | Both snapshots exact |
|---|---|---|
| U017 / V019 | Adjustable scroll distance U → X | No |
| U007 / V013 | Retrieve vertices U → S | No |
| U001 / V011 | Automatically keep the newer file U → X | Yes |
| U033 / V002 | Use vector paths directly U → X | Yes |
| U041 / V003 | Unchanged | Yes |
| U025 / V021 | Unchanged | Yes |
| U027 / V014 | Unchanged | No |

The [reading table](READINGS.md) includes the numbered conditions,
references and scope. Specific scoring differences follow.

- N009 received S or X for webcam overlay. Both passes marked capture
  without later composition X. N026 received S or O for authoring several
  polygons. Both passes marked vertex retrieval S and offline operation U.
  N029's observation was coded as testing condition 2 or both 1 and 2.
- Both passes coded N044 as O for excluding files from sync. It matched
  U and X exactly. N021 matched all three letters and
  chose OPEN. N013 matched all letters and readiness but missed the Chrome
  reference lines. Its [cited passage](https://github.com/pair-code/cam-scroller/blob/201981ab023587a31ed6ea4b863d2d92d6a7231a/README.md#L36-L46)
  mentions Chrome storage at line 45. The locked anchors were R3–5 and R70.
  This check counts line overlap within a field. It does not assess entailment.
- All bracketed references parsed and fell within the visible lines.
  N014 and N036 (V019) raised the key binding in the unverified field.
  N034 and N039 (V014) did the same for searching by segment type. All
  four proposed relevant tests. They also described a conflict on the
  documented route. Both coding passes assigned X to that condition in
  each answer. The reference says U, so none earned observation credit.

### Alternative readings fixed in the plan

Only the reference for the named conditions changes. Each cell is the exact
U and X count out of 22. The independent reading combines the gesture and
polygon alternatives. SQL is a separate change to both snapshots of U027.

| Prompt and pass | Locked | Gesture route rules out key | Converter supports drawing several polygons | Independent reading | Allow adapting SQL |
|---|---:|---:|---:|---:|---:|
| Plain 1 | 18 | 18 | 19 | 19 | 18 |
| Plain 2 | 17 | 17 | 18 | 18 | 17 |
| Split 1 | 15 | 17 | 16 | 18 | 15 |
| Split 2 | 15 | 17 | 16 | 18 | 15 |

## Inputs and provenance

On 2026-12-27 UTC, 247 fresh Codex sessions returned 247 parseable
responses. No missing trials, replacements, exclusions after dispatch or
reruns. The study used no model or effort override. Model build, system
overhead, sampling parameters, independence of samples, tokens and billing
are unverified. The table counts input bytes in UTF-8, excluding the
outer one-file instruction, system context and tool messages.

| Recorded calls | Count | Input bytes |
|---|---:|---:|
| Controlled plain / split | 44 / 44 | 53,858 / 68,378 |
| Select fresh / with assessment / menu only | 44 / 44 / 11 | 54,066 / 58,961 / 7,480 |
| Archived plain / split | 22 / 22 | 326,910 / 334,170 |
| Coding pass 1 / 2 | 8 / 8 | 53,075 / 53,075 |
| Total | 247 | 1,009,973 |

Running each selection policy on its own would use 44 calls and 54,066
input bytes for fresh, 88 and 112,819 for plain, 88 and 127,339 for split.
Each selected 33 sections, totalling 4,242, 4,326 and 4,326 bytes respectively.
These section lengths are separate from the input column. The menu-only
policy reuses 11 choices over 44 states. It selects 6,660 bytes in that replay.

- [The first checkpoint](CONTROLLED.md) records preparation, screening,
  source revision, runtime and the corrected path error during sealing.
  All 132 initial answers were locked at 18:18:18 UTC before dispatching
  selection or coding. The masked readings were locked at 18:27:48 and
  the last set at 18:42:05. These are local records. All answers were
  manually transcribed from the trial sessions. Hashes check consistency
  with those records and provide no independent attestation.
- [cases.json](cases.json) contains both references and line anchors.
  Of the 22 archived documents, U027, V014, U033, V002, V021, U014 and
  U035 reached the 16,384-byte limit. The others fit. The input audit
  reconstructed all 247 packet hashes from 33 commit-pinned documents,
  task cards, instructions and recorded answers.
- [natural.json](natural.json) stores one line per answer and two pairs
  of coded letters and test digits per line. Within each pass, the eight
  `batches` are in presentation order. Their `keys` map masked IDs to
  answer IDs in the order shown. To recover a coding reply, join each
  masked ID and its two values with `|` and join the lines with a newline.
  All 16 reconstructed coding replies matched the recorded replies.
  [selections.tsv](selections.tsv) associates each P reply with the
  state and arm after collection. A dash in the state column means
  menu only. `shared` means one input for both assessments.
