# Observed outcomes after two ordinary reads

The [protocol](CONTINUE.md) was recorded after the comparison of [two
inspections](READING-RESULTS.md). All eight tasks returned candidates on all
three ordinary queries. The first two reads covered both requirements on
three tasks. The original grades were kept.

## Decisions before the third read

The rows are in predicted order for a first qualifying document via R3. Each
task offered the two requirements and the first two ordinary excerpts. The
claim column identifies the single initial read named by the reader. A dash
means neither was selected. The proposed terms are a separate decision. The
fourth query from the original study was withheld from the reader.

| Order | Question | Claim | Initial full | Claim qualifies | A4 terms | Proposed terms |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 79294 | – | no | – | sql documentation | schema documentation html |
| 2 | 65090 | – | no | – | python genealogy | python write gedcom |
| 3 | 32246 | – | no | – | palette generator | desktop palette extractor |
| 4 | 83663 | – | no | – | golang database testing | golang sql engine |
| 5 | 51303 | – | no | – | xpath viewer | xpath cursor attributes |
| 6 | 25381 | D15 | yes | yes | system stats | terminal memory status |
| 7 | 69967 | D28 | yes | yes | typescript schema validation | generate type guards |
| 8 | 85421 | D08 | yes | yes | gpu frame capture | webgpu buffer inspection |

The reader agreed with the earlier assessment on all eight tasks.
All three cited documents had a full grade. Under the ranked policy
the first two tasks in the table received the two R3 opportunities.

## Two extra R3 requests

Each allocation spends 26 search slots and 18 read slots in total. The initial
reading costs 24 searches and 16 reads. All pairs of tasks had observable R3
pages in the original ten-page study. The table shows expectations over
eligible pairs. Forgone counts first qualifying documents on tasks left out.
Already full counts slots spent on prior successes. Any range includes both
possible values of an unresolved gain.

| Allocation | Pairs | Added | Forgone | Already full |
| --- | --- | --- | --- | --- |
| Predicted order | 1 | 0 | 0 | 0 |
| Uniform | 28 | 0 | 0 | 0.75 |
| Reader marked unsupported first | 10 | 0 | 0 | 0 |
| Original unsupported grades first | 10 | 0 | 0 | 0 |

No pair added a supported task, including the best pair selected with
the outcomes known.

## Third reads across the eight tasks

The table keeps both original reads. Each additional page supplied the first
name outside those two, including previously displayed names. An asterisk
marks a fallback to A rank three. Bold means the additional document met both
requirements, even on a previously supported task. A dagger in the source
table marks a truncated excerpt. D labels refer to the [first
assessment](READING-RESULTS.md#source-record).

| Question | Initial full | A rank three | Saved R3 | Fresh A4 | Fresh proposal |
| --- | --- | --- | --- | --- | --- |
| 79294 | no | C09 | C13 | D02 | C15 |
| 65090 | no | C16 | D36 | D33 | C17 |
| 32246 | no | D27 | D30 | D23 | **C19** |
| 83663 | no | C12 | C18 | D22 | C02 |
| 51303 | no | C07 | C05 | D34 | C14 |
| 25381 | yes | C11 | C04 | D25 | C01 |
| 69967 | yes | D03 | C08 | D29 | **C03** |
| 85421 | yes | C06 | C10 | D07 | C06 \* |

Added counts only the five initially unsupported tasks. Total includes initial
successes. Unresolved counts only gains still in doubt. All four strategies
budget 24 inspections across the eight tasks. The first row spends 24
searches, each other row 32. The last three columns locate the selected third
project relative to the original A results, including fallbacks.

| Strategy | Added | Total | Unresolved | Fallbacks | In first 15 | Elsewhere on A | Outside A |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A rank three | 0 | 3 | 0 | 0 | 8 | 0 | 0 |
| Saved R3 | 0 | 3 | 0 | 0 | 1 | 0 | 7 |
| Fresh A4 | 0 | 3 | 0 | 0 | 0 | 0 | 8 |
| Fresh proposal | 1 | 4 | 1 | 1 | 2 | 0 | 6 |

The fresh comparison used A4 and the proposed query on adjacent requests.
The R3 pages and original A results came from the earlier snapshot. No
additional search was made for either of those views. The proposed query
added support for 32246. On 51303 the lookup for C14 returned HTTP 409.
Counting that unresolved document either way gives one to two gains for
the proposed queries. The [terms control](TERMS-RESULTS.md) kept C14
unresolved in both arms.

## Observation record

All times are UTC on 2026-12-26. The protocol and input packet were hashed at
17:37:00. One fresh Codex session read the packet without external lookups.
The session build, token count and prior training exposure are unknown. The
order, judgments and proposed terms were hashed at 17:38:09. The
[plan](CONTINUE.md) and [scorer](continue.mjs) were committed in `46a5946`
before the fresh comparison.

The search log from 18:04:31 to 18:06:15 records 16 of 16 planned requests.
The minimum gap including the preceding live control was 6,300 ms. All
16 responses returned HTTP 200 with complete pages.

The second reading required 19 new question and repository pairs across 19
projects. From 17:39:16 through 18:06:32, the source made 37 HTTP requests
including 19 revision lookups and 18 README requests. There were 36 HTTP
200 responses and one HTTP 409. The first 12 projects were requested before
the fresh searches. Six excerpts reached the 16,384-byte limit.

Two excerpts received full credit, 16 were unshown and one was unavailable.
The shuffled excerpts hid rank and policy. The grades were sealed at
18:08:07 before decoding. A second masked assessment agreed on all
18 full versus non-full decisions. For C15 it classified the JSON input
requirement as a contradiction. The original grade of unshown was retained.
No developer ratings or executable checks entered these scores.

### Sensitivity to the rubric

C19 received full credit for a configurable desktop extractor allowing
five or more colors on suitable inputs. If an example showing an actual
extraction of at least five colors were required in the README, C19 would
lose credit and the proposed queries would add zero to one tasks. C16
shows GEDCOM export through a Python package's shell command. Accepting
that command as writing from Python would add one task for A rank three.
Neither alternative changed the locked grades.

## Source record

| ID | Question | Pinned source | Grade | Observation |
| --- | --- | --- | --- | --- |
| C01 | 25381 | [mixu/tmux-mem](https://github.com/mixu/tmux-mem/blob/328abac6af3bd53513a8af5bf32bd6ec5760a982/readme.md#L3) [L41-52](https://github.com/mixu/tmux-mem/blob/328abac6af3bd53513a8af5bf32bd6ec5760a982/readme.md#L41-L52) [L74-78](https://github.com/mixu/tmux-mem/blob/328abac6af3bd53513a8af5bf32bd6ec5760a982/readme.md#L74-L78) | unshown | A tmux status line displays memory usage. The excerpt gives no periodic refresh behavior. |
| C02 | 83663 | [araddon/qlbridge](https://github.com/araddon/qlbridge/blob/dbc85609ca044c8f4b7144503bf31ac79b087ed2/README.md#L36-L44) [L95-102](https://github.com/araddon/qlbridge/blob/dbc85609ca044c8f4b7144503bf31ac79b087ed2/README.md#L95-L102) [L127-136](https://github.com/araddon/qlbridge/blob/dbc85609ca044c8f4b7144503bf31ac79b087ed2/README.md#L127-L136) [L154-167](https://github.com/araddon/qlbridge/blob/dbc85609ca044c8f4b7144503bf31ac79b087ed2/README.md#L154-L167) | unshown | Go evaluates expressions on a map and runs SQL on a CSV source. The excerpt does not show SQL on in-memory tables. |
| C03 | 69967 | [rhys-vdw/ts-auto-guard](https://github.com/rhys-vdw/ts-auto-guard/blob/6b1a22fd38240eefe76c39536dd5c7907c6b3acc/README.md#L5-L9) [L48-57](https://github.com/rhys-vdw/ts-auto-guard/blob/6b1a22fd38240eefe76c39536dd5c7907c6b3acc/README.md#L48-L57) [L69-77](https://github.com/rhys-vdw/ts-auto-guard/blob/6b1a22fd38240eefe76c39536dd5c7907c6b3acc/README.md#L69-L77) [L84-95](https://github.com/rhys-vdw/ts-auto-guard/blob/6b1a22fd38240eefe76c39536dd5c7907c6b3acc/README.md#L84-L95) | full | The generated guard checks JSON values against the annotated Person interface, including its recursive children. |
| C04 | 25381 | [catppuccin/tmux](https://github.com/catppuccin/tmux/blob/32d0a8d95d562dd064a62a09d41af136561ae659/README.md#L198-L210) | unshown | The theme adds a RAM segment to the status line without explaining when it updates. |
| C05 | 51303 | [martinblech/xmltodict](https://github.com/martinblech/xmltodict/blob/78383af1dbe0a180c762fed93acd25baf85d5091/README.md#L3-L12) [L111-119](https://github.com/martinblech/xmltodict/blob/78383af1dbe0a180c762fed93acd25baf85d5091/README.md#L111-L119) | unshown | The XML parser exposes paths during processing. Cursor location is unspecified. |
| C06 | 85421 | [obendidi/trackflow](https://github.com/obendidi/trackflow/blob/923a7501b91ac663c42d9c40d1f013314a25e3a2/README.md#L6) [L12-14](https://github.com/obendidi/trackflow/blob/923a7501b91ac663c42d9c40d1f013314a25e3a2/README.md#L12-L14) † | unshown | The inspector shows tracked objects in video frames. WebGPU frame inspection is unshown. |
| C07 | 51303 | [jksinghpro/xsd-xpath-generator](https://github.com/jksinghpro/xsd-xpath-generator/blob/8c545959f498c16617b8166af03a167a7763ec1c/README.md#L1-L4) [L22-24](https://github.com/jksinghpro/xsd-xpath-generator/blob/8c545959f498c16617b8166af03a167a7763ec1c/README.md#L22-L24) | unshown | This command generates XPath definitions from an XSD file. It does not show the path at a cursor. |
| C08 | 69967 | [michallytek/type-graphql](https://github.com/michallytek/type-graphql/blob/faac541116f962a28b557433c1fae242c09e3cd7/README.md#L16-L27) [L126](https://github.com/michallytek/type-graphql/blob/faac541116f962a28b557433c1fae242c09e3cd7/README.md#L126) [L142](https://github.com/michallytek/type-graphql/blob/faac541116f962a28b557433c1fae242c09e3cd7/README.md#L142) † | unshown | TypeGraphQL mentions validation and schema generation without showing a runtime value check against a TypeScript type. |
| C09 | 79294 | [jeremykdev/sqlserverdatabasedocumentationgenerator](https://github.com/jeremykdev/sqlserverdatabasedocumentationgenerator/blob/8423978268f89ee9fa7d22ac555896e09c04c760/Readme.md#L1-L7) | unshown | The generator documents a Microsoft SQL Server database. PostgreSQL input is unspecified. |
| C10 | 85421 | [babysor/universalthroat](https://github.com/babysor/universalthroat/blob/705c8014609ab6dd9440e02c62f63c24262e264b/README.md#L15-L17) [L127](https://github.com/babysor/universalthroat/blob/705c8014609ab6dd9440e02c62f63c24262e264b/README.md#L127) † | unshown | The app uses WebGPU compute shaders for voice synthesis. The excerpt gives no frame inspection procedure. |
| C11 | 25381 | [erikw/tmux-powerline](https://github.com/erikw/tmux-powerline/blob/84c3d7421586636f2312f56bbc01b5a7d706de1a/README.md#L45-L52) [L128](https://github.com/erikw/tmux-powerline/blob/84c3d7421586636f2312f56bbc01b5a7d706de1a/README.md#L128) [L167-175](https://github.com/erikw/tmux-powerline/blob/84c3d7421586636f2312f56bbc01b5a7d706de1a/README.md#L167-L175) † | unshown | The plugin lists a memory and CPU dependency. The refresh settings here apply to weather. |
| C12 | 83663 | [1602/jugglingdb](https://github.com/1602/jugglingdb/blob/be76cedc4763b576beec69d2627cdb354b2fde93/README.md#L8-L15) [L109-110](https://github.com/1602/jugglingdb/blob/be76cedc4763b576beec69d2627cdb354b2fde93/README.md#L109-L110) † | unshown | A Node.js ORM lists MySQL and memory adapters without showing a Go query. |
| C13 | 79294 | [rust-lang/docs.rs](https://github.com/rust-lang/docs.rs/blob/e251aaca2239b6eae9900fdf7fadce94aea59e55/README.md#L6-L9) [L56](https://github.com/rust-lang/docs.rs/blob/e251aaca2239b6eae9900fdf7fadce94aea59e55/README.md#L56) [L92-105](https://github.com/rust-lang/docs.rs/blob/e251aaca2239b6eae9900fdf7fadce94aea59e55/README.md#L92-L105) | unshown | The site uses PostgreSQL and serves Rust crate documentation. Schema documentation is unshown. |
| C14 | 51303 | hiteshsuthar01/ok- | unavailable | SourceError |
| C15 | 79294 | [coveooss/json-schema-for-humans](https://github.com/coveooss/json-schema-for-humans/blob/07fc67d146a4e076f9a6eed154b1696c7477cb12/README.md#L3-L13) [L39-49](https://github.com/coveooss/json-schema-for-humans/blob/07fc67d146a4e076f9a6eed154b1696c7477cb12/README.md#L39-L49) | unshown | The HTML generator requires a JSON Schema. No PostgreSQL schema input is shown. |
| C16 | 65090 | [igormel81/gene_archive](https://github.com/igormel81/gene_archive/blob/5680aeaa87245bb23e49a7c646062cc2f4bb02a5/README.md#L151-L158) [L164-173](https://github.com/igormel81/gene_archive/blob/5680aeaa87245bb23e49a7c646062cc2f4bb02a5/README.md#L164-L173) [L227](https://github.com/igormel81/gene_archive/blob/5680aeaa87245bb23e49a7c646062cc2f4bb02a5/README.md#L227) | unshown | The Python package exports an edited family tree via a shell command. Writing GEDCOM from Python code is unshown. |
| C17 | 65090 | [ianderso/gramps-evidence-mcp](https://github.com/ianderso/gramps-evidence-mcp/blob/77aceea16b0cf48bd51c3adcf476bc908bd5d086/README.md#L8-L10) [L21-25](https://github.com/ianderso/gramps-evidence-mcp/blob/77aceea16b0cf48bd51c3adcf476bc908bd5d086/README.md#L21-L25) † | unshown | Writes go to a Gramps tree. The GEDCOM reference layer is read-only and no writer to a GEDCOM file is shown. |
| C18 | 83663 | [twitter-forks/mysql](https://github.com/twitter-forks/mysql/blob/865aae5f23e2091e1316ca0e6c6651d57f786c76/README.md#L1-L5) [L19-25](https://github.com/twitter-forks/mysql/blob/865aae5f23e2091e1316ca0e6c6651d57f786c76/README.md#L19-L25) | unshown | A MySQL server branch discusses memory placement without showing Go queries over in-memory tables. |
| C19 | 32246 | [demol1shed/palettemaker](https://github.com/demol1shed/palettemaker/blob/1e210d8c8de582d2f3a96e3cbedcdee1deb5a664/README.md#L3-L13) [L17](https://github.com/demol1shed/palettemaker/blob/1e210d8c8de582d2f3a96e3cbedcdee1deb5a664/README.md#L17) [L25-30](https://github.com/demol1shed/palettemaker/blob/1e210d8c8de582d2f3a96e3cbedcdee1deb5a664/README.md#L25-L30) [L42-45](https://github.com/demol1shed/palettemaker/blob/1e210d8c8de582d2f3a96e3cbedcdee1deb5a664/README.md#L42-L45) | full | A desktop window extracts dominant colors as swatches. The limit defaults to ten and can reach 48. Similar colors can merge. |
