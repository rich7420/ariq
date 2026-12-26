# Recorded README checks

The [reading protocol](READING.md) fixed one operation and one constraint per
question. The first assessor read shuffled, numbered excerpts with search
policy and rank hidden. The assessment used text and keyword searches within
the excerpts. It did not open images or follow links. The assessor could
recognize names and had seen some accepted links. The first record was sealed
at 17:32:30 UTC on 2026-12-26 before decoding. An independent check of the
same masked excerpts agreed on all full grades. No human graders participated.

All eight planned questions had complete search blocks. There were 36 distinct
question and repository pairs and 36 unique projects. The source made 72 HTTP
requests from 16:28:58 through 17:29:15 UTC that day, resolving HEAD 36 times
and reading 36 files at those revisions. All responses returned HTTP 200. Five
excerpts reached the 16,384-byte cutoff.

## Paired observations

Entries show document IDs in reading order. Bold documents met both
requirements. A dagger in the source table marks a truncated excerpt. A and
Mixed used three searches. A4 and R2 used four, preserving the first A read.
The policies shared physical reads.

| Question | A | Mixed | A4 | R2 |
| --- | --- | --- | --- | --- |
| 69967 | **D28**, D14 | D03, **D28** | **D28**, D29 | **D28**, D10 |
| 83663 | D01, D18 | D01, D11 | D01, D22 | D01, D11 |
| 51303 | D13, D04 | D04, D20 | D13, D34 | D13, D20 |
| 32246 | D32, D17 | D30, D27 | D32, D23 | D32, D26 |
| 65090 | D24, D35 | D36, D12 | D24, D33 | D24, D36 |
| 25381 | D21, **D15** | D21, D05 | D21, D25 | D21, D05 |
| 85421 | **D08**, **D16** | **D08**, D06 | **D08**, D07 | **D08**, D06 |
| 79294 | D19, D09 | D19, D31 | D19, D02 | D19, D31 |

- A used 16 positions. 3 supported, 5 without full support and 0 unresolved.
- Mixed used 16 positions. 2 supported, 6 without full support and 0 unresolved.
- A4 used 16 positions. 2 supported, 6 without full support and 0 unresolved.
- R2 used 16 positions. 2 supported, 6 without full support and 0 unresolved.

No fourth-page fallback occurred. The addition of a fourth search in this
comparison still allowed only two reads. The [continuation study](CONTINUE.md)
keeps both initial reads.

Win and loss are from the second policy’s perspective. A tie includes pairs
where neither reached full support.

| Pair | Wins | Losses | Ties | Unresolved |
| --- | ---: | ---: | ---: | ---: |
| A → Mixed | 0 | 1 | 7 | 0 |
| A4 → R2 | 0 | 0 | 8 | 0 |
| A → A4 | 0 | 1 | 7 | 0 |
| A → R2 | 0 | 1 | 7 | 0 |

- 25381, A → Mixed, loss. The qualifying document D15 was absent from the other policy’s full pages.
- 25381, A → A4, loss. The qualifying document D15 also appeared on the other policy’s full pages.
- 25381, A → R2, loss. The qualifying document D15 also appeared on the other policy’s full pages.

## Historical links and the two reads

A check after scoring compared the recorded link with each qualifying project.
On 69967 the link appeared on A1 but missed both top-15 lists. Both policies
read D28. On 25381 the link was absent from all ten pages. A read D15. On
85421 the link ranked second under A and seventh under Mixed. Both read D08
and A also read D16. On 83663 Mixed showed the historical link in position 12
and neither of its two excerpts met the requirements.

## Source record

Grades were 4 full, 6 partial, 2 contradicted, 24 unshown, 0 unavailable. Of 4
full grades, 1 matched the historical link or its alias. Unshown refers only
to the excerpt. D03 and D12 list third-party tools. Grading used capabilities
of the listed repository itself. Calling these partial, or treating D29's
schema requirement as a contradiction, would leave every paired outcome
unchanged. Links use the recorded commit and point to the cited lines where
available.

### Question 69967

| ID | Source | Grade | Observed in the excerpt |
| --- | --- | --- | --- |
| D03 | [moltar/typescript-runtime-type-benchmarks](https://github.com/moltar/typescript-runtime-type-benchmarks/blob/f255c9668cfea47efa10432d75acd608216a5600/README.md#L1) [L85-115](https://github.com/moltar/typescript-runtime-type-benchmarks/blob/f255c9668cfea47efa10432d75acd608216a5600/README.md#L85-L115) | unshown | Examples specify the interface of packages under comparison. No validator provided by the benchmark itself is shown. |
| D10 | [ricosuter/njsonschema](https://github.com/ricosuter/njsonschema/blob/2def07e93c23a2584135cfca6e079f0c8184f316/README.md#L14) [L31-34](https://github.com/ricosuter/njsonschema/blob/2def07e93c23a2584135cfca6e079f0c8184f316/README.md#L31-L34) [L216-231](https://github.com/ricosuter/njsonschema/blob/2def07e93c23a2584135cfca6e079f0c8184f316/README.md#L216-L231) | unshown | The library validates JSON Schema in .NET and emits TypeScript declarations. No TypeScript runtime check is shown. |
| D14 | [astahmer/typed-openapi](https://github.com/astahmer/typed-openapi/blob/5da8bac9c528a148519ce3134c7fb2b30a001fef/README.md#L1-L3) [L51-57](https://github.com/astahmer/typed-openapi/blob/5da8bac9c528a148519ce3134c7fb2b30a001fef/README.md#L51-L57) [L68-76](https://github.com/astahmer/typed-openapi/blob/5da8bac9c528a148519ce3134c7fb2b30a001fef/README.md#L68-L76) [L195](https://github.com/astahmer/typed-openapi/blob/5da8bac9c528a148519ce3134c7fb2b30a001fef/README.md#L195) † | partial | The TypeScript client validates at runtime using an OpenAPI specification as input. |
| D28 | [samchon/typia](https://github.com/samchon/typia/blob/021b8a7e3a171581921f84b6a8b5185b31c913da/README.md#L13-L17) [L64-66](https://github.com/samchon/typia/blob/021b8a7e3a171581921f84b6a8b5185b31c913da/README.md#L64-L66) [L91-95](https://github.com/samchon/typia/blob/021b8a7e3a171581921f84b6a8b5185b31c913da/README.md#L91-L95) | full | The transformer compiles an existing TypeScript type into a runtime check without a second schema. |
| D29 | [colinhacks/zod](https://github.com/colinhacks/zod/blob/43ef1883df72bf73116cd49c5f9e5be057a6ced1/README.md#L89-L104) [L193](https://github.com/colinhacks/zod/blob/43ef1883df72bf73116cd49c5f9e5be057a6ced1/README.md#L193) | partial | The parse method checks inputs at runtime. Static types are inferred from a hand-written schema. |

### Question 83663

| ID | Source | Grade | Observed in the excerpt |
| --- | --- | --- | --- |
| D01 | [moemoe89/go-unit-test-sql](https://github.com/moemoe89/go-unit-test-sql/blob/541278f731fe1abf292ced005a43eac4df286bb8/README.md#L5-L7) [L23-26](https://github.com/moemoe89/go-unit-test-sql/blob/541278f731fe1abf292ced005a43eac4df286bb8/README.md#L23-L26) [L55-58](https://github.com/moemoe89/go-unit-test-sql/blob/541278f731fe1abf292ced005a43eac4df286bb8/README.md#L55-L58) | unshown | Example Go mock tests list MySQL files without an in-memory SQL engine. |
| D11 | [golang/mock](https://github.com/golang/mock/blob/674a1c4a938e7b453416052327872571656801b7/README.md#L1-L10) | unshown | A general Go mocking framework gives no example of SQL execution over tables. |
| D18 | [data-dog/go-sqlmock](https://github.com/data-dog/go-sqlmock/blob/4e29cb9ba9984db4da4003b5c813f3747f450bc7/README.md#L6-L10) [L114-117](https://github.com/data-dog/go-sqlmock/blob/4e29cb9ba9984db4da4003b5c813f3747f450bc7/README.md#L114-L117) [L157-167](https://github.com/data-dog/go-sqlmock/blob/4e29cb9ba9984db4da4003b5c813f3747f450bc7/README.md#L157-L167) | contradicted | The driver only simulates behavior with preset results and query matching. |
| D22 | [pashagolub/pgxmock](https://github.com/pashagolub/pgxmock/blob/85137aef10f1de4fd13791d82aed450ad9f52ebc/README.md#L5-L10) [L348-355](https://github.com/pashagolub/pgxmock/blob/85137aef10f1de4fd13791d82aed450ad9f52ebc/README.md#L348-L355) | contradicted | The PostgreSQL driver mock explicitly simulates queries with preset rows. |

### Question 51303

| ID | Source | Grade | Observed in the excerpt |
| --- | --- | --- | --- |
| D04 | [alexandrebrillant/editix-xml-editor](https://github.com/alexandrebrillant/editix-xml-editor/blob/87b420e25274854247ed7f127d0061f9a7adeb4d/README.md#L7-L14) | unshown | The editor lists syntax help and debugging without a path at the cursor. |
| D13 | [kayr/xform-markup-editor](https://github.com/kayr/xform-markup-editor/blob/d6334f28201b42dd3b9d37d8a92b4460c17d5f39/README.md#L65-L73) [L88](https://github.com/kayr/xform-markup-editor/blob/d6334f28201b42dd3b9d37d8a92b4460c17d5f39/README.md#L88) † | unshown | Validating XPath expressions and viewing XML do not show the path at the cursor. |
| D20 | [phpjasper/phpjasper](https://github.com/phpjasper/phpjasper/blob/908c58b3877ffb7e9fc055d2fc1d59e167e89331/README.md#L4-L5) [L119](https://github.com/phpjasper/phpjasper/blob/908c58b3877ffb7e9fc055d2fc1d59e167e89331/README.md#L119) [L280](https://github.com/phpjasper/phpjasper/blob/908c58b3877ffb7e9fc055d2fc1d59e167e89331/README.md#L280) | unshown | The report generator takes an XPath parameter without showing a cursor path. |
| D34 | [codeskyblue/uiautodev](https://github.com/codeskyblue/uiautodev/blob/c08209fb07469fd7d7427453b4784f2b0f6f4e05/README.md#L11) [L34-41](https://github.com/codeskyblue/uiautodev/blob/c08209fb07469fd7d7427453b4784f2b0f6f4e05/README.md#L34-L41) | unshown | The mobile UI inspector generates XPath without showing the XML path at a text cursor. |

### Question 32246

| ID | Source | Grade | Observed in the excerpt |
| --- | --- | --- | --- |
| D17 | [rodartha/colorpalette](https://github.com/rodartha/colorpalette/blob/6fdad5c065106ea4e79e6d8269608da0021604fd/README.md#L1-L2) [L26-34](https://github.com/rodartha/colorpalette/blob/6fdad5c065106ea4e79e6d8269608da0021604fd/README.md#L26-L34) | partial | A command-line script outputs a dominant palette with a chosen count. |
| D23 | [johnkorzhuk/grabient](https://github.com/johnkorzhuk/grabient/blob/2458fae804ae40f63faf34616e2497c17e190ff5/README.md#L3-L13) | unshown | The gallery can search by picture. Dominant color extraction from that picture is unspecified. |
| D26 | [briangonzalez/jquery.adaptive-backgrounds.js](https://github.com/briangonzalez/jquery.adaptive-backgrounds.js/blob/04dc4b81cb1725c90d9d75d7a8c657ea11bb7ae5/README.md#L3-L7) [L104-112](https://github.com/briangonzalez/jquery.adaptive-backgrounds.js/blob/04dc4b81cb1725c90d9d75d7a8c657ea11bb7ae5/README.md#L104-L112) | partial | The jQuery plugin exposes a dominant color and palette to a web page. |
| D27 | [dingmouren/paletteimageview](https://github.com/dingmouren/paletteimageview/blob/5b7d9b76c88c1fa49e038493d9af23bb11e1c4c6/README.md#L7-L13) [L35-42](https://github.com/dingmouren/paletteimageview/blob/5b7d9b76c88c1fa49e038493d9af23bb11e1c4c6/README.md#L35-L42) | partial | The Android view extracts a dominant color and six theme colors without a desktop example. |
| D30 | [lokesh/color-thief](https://github.com/lokesh/color-thief/blob/a19bce8570322ca619df1f3cae6e0d6efd446639/README.md#L1-L3) [L65-76](https://github.com/lokesh/color-thief/blob/a19bce8570322ca619df1f3cae6e0d6efd446639/README.md#L65-L76) [L262](https://github.com/lokesh/color-thief/blob/a19bce8570322ca619df1f3cae6e0d6efd446639/README.md#L262) | partial | The library and CLI extract dominant colors and palettes of five. No desktop GUI is shown. |
| D32 | [tj/palette](https://github.com/tj/palette/blob/e35a0ae46a539d6d240268d3143e73d96016635b/Readme.md#L2-L4) [L18-24](https://github.com/tj/palette/blob/e35a0ae46a539d6d240268d3143e73d96016635b/Readme.md#L18-L24) | unshown | The Node API samples a palette with a default count of five. Dominance is unspecified. |

### Question 65090

| ID | Source | Grade | Observed in the excerpt |
| --- | --- | --- | --- |
| D12 | [lgg/awesome-genealogy](https://github.com/lgg/awesome-genealogy/blob/efc5bbecc93eceb1e1b80680f66fcfa68b4d44e8/README.md#L5) [L121-129](https://github.com/lgg/awesome-genealogy/blob/efc5bbecc93eceb1e1b80680f66fcfa68b4d44e8/README.md#L121-L129) † | unshown | A catalog mentions an external Python serializer without providing its own GEDCOM writer. |
| D24 | [madprime/python-gedcom](https://github.com/madprime/python-gedcom/blob/e05d28b05a348f84af95ddd610bb15986741fd51/README.md#L1-L8) | unshown | Parsing and manipulation are mentioned without explicit output. |
| D33 | [gramps-project/gramps](https://github.com/gramps-project/gramps/blob/831a8e28fed212929a9cf20e864a452099d65fba/README.md#L1-L7) [L17-19](https://github.com/gramps-project/gramps/blob/831a8e28fed212929a9cf20e864a452099d65fba/README.md#L17-L19) | unshown | The genealogy program uses Python. GEDCOM output is unspecified. |
| D35 | [phanninen/ged2dot](https://github.com/phanninen/ged2dot/blob/00d64dc5d79858781e2733ed9992bca04df5f3e7/README.md#L1-L4) | unshown | The documented conversion reads GEDCOM and produces dot files. |
| D36 | [liberusoftware/php-gedcom](https://github.com/liberusoftware/php-gedcom/blob/981f7e29ef8a4301b43244e650a79c4bd4c35fdd/README.md#L1) [L109](https://github.com/liberusoftware/php-gedcom/blob/981f7e29ef8a4301b43244e650a79c4bd4c35fdd/README.md#L109) [L130-143](https://github.com/liberusoftware/php-gedcom/blob/981f7e29ef8a4301b43244e650a79c4bd4c35fdd/README.md#L130-L143) | unshown | The GEDCOM file writer is shown in PHP with no Python interface. |

### Question 25381

| ID | Source | Grade | Observed in the excerpt |
| --- | --- | --- | --- |
| D05 | [lm-sys/fastchat](https://github.com/lm-sys/fastchat/blob/587d5cfa1609a43d192cedb8441cac3c17db105d/README.md#L4-L10) [L111-127](https://github.com/lm-sys/fastchat/blob/587d5cfa1609a43d192cedb8441cac3c17db105d/README.md#L111-L127) † | unshown | The serving guide discusses memory requirements and limits without a refreshed terminal reading. |
| D15 | [creaktive/rainbarf](https://github.com/creaktive/rainbarf/blob/9b485ebfa3342dd0c6866a7672a22f9a3c79810a/README.md#L5) [L17-25](https://github.com/creaktive/rainbarf/blob/9b485ebfa3342dd0c6866a7672a22f9a3c79810a/README.md#L17-L25) [L190-191](https://github.com/creaktive/rainbarf/blob/9b485ebfa3342dd0c6866a7672a22f9a3c79810a/README.md#L190-L191) | full | A refreshed tmux status line displays a memory allocation chart. |
| D21 | [aksakalli/gtop](https://github.com/aksakalli/gtop/blob/ac6c2e11a683d41ae25c41912646d6b320285f8b/README.md#L5) [L38-50](https://github.com/aksakalli/gtop/blob/ac6c2e11a683d41ae25c41912646d6b320285f8b/README.md#L38-L50) | unshown | The terminal dashboard sorts processes by memory. No refreshed memory reading is explicit. |
| D25 | [exelban/stats](https://github.com/exelban/stats/blob/a7891516ee79202e9d9fe22abf45061e6212ebb8/README.md#L8) [L16-18](https://github.com/exelban/stats/blob/a7891516ee79202e9d9fe22abf45061e6212ebb8/README.md#L16-L18) [L43-49](https://github.com/exelban/stats/blob/a7891516ee79202e9d9fe22abf45061e6212ebb8/README.md#L43-L49) | unshown | The memory monitor uses a macOS menu bar. Terminal use is shown for installation. |

### Question 85421

| ID | Source | Grade | Observed in the excerpt |
| --- | --- | --- | --- |
| D06 | [augani/openreel-video](https://github.com/augani/openreel-video/blob/f2d3cdedb04be6f8ebe7d575c68a8bb50eb09b6b/README.md#L5-L7) [L28](https://github.com/augani/openreel-video/blob/f2d3cdedb04be6f8ebe7d575c68a8bb50eb09b6b/README.md#L28) [L43](https://github.com/augani/openreel-video/blob/f2d3cdedb04be6f8ebe7d575c68a8bb50eb09b6b/README.md#L43) [L53](https://github.com/augani/openreel-video/blob/f2d3cdedb04be6f8ebe7d575c68a8bb50eb09b6b/README.md#L53) | unshown | WebGPU accelerates video editing. Comparing video frames does not demonstrate GPU frame capture. |
| D07 | [linkingooo/renderdoc-mcp](https://github.com/linkingooo/renderdoc-mcp/blob/4911c47b78df2a5b2967a98bef827e7ccda6cac4/README.md#L16) [L29](https://github.com/linkingooo/renderdoc-mcp/blob/4911c47b78df2a5b2967a98bef827e7ccda6cac4/README.md#L29) [L215](https://github.com/linkingooo/renderdoc-mcp/blob/4911c47b78df2a5b2967a98bef827e7ccda6cac4/README.md#L215) | unshown | The debugger reads buffers from graphics captures without documenting WebGPU support. |
| D08 | [brendan-duncan/webgpu_inspector](https://github.com/brendan-duncan/webgpu_inspector/blob/d9e642c0411dd86ce74ed057edfaf6e823d61811/README.md#L26-L33) | full | The WebGPU capture tool includes buffer data in its frame command inspector. |
| D16 | [brendan-duncan/webgpu_recorder](https://github.com/brendan-duncan/webgpu_recorder/blob/199f6db164eeedaa8bd3ac952051dac38dab6400/README.md#L88-L104) [L162-173](https://github.com/brendan-duncan/webgpu_recorder/blob/199f6db164eeedaa8bd3ac952051dac38dab6400/README.md#L162-L173) [L189-192](https://github.com/brendan-duncan/webgpu_recorder/blob/199f6db164eeedaa8bd3ac952051dac38dab6400/README.md#L189-L192) † | full | The WebGPU recorder captures a selected frame and exposes the bytes uploaded to buffers via its player. |

### Question 79294

| ID | Source | Grade | Observed in the excerpt |
| --- | --- | --- | --- |
| D02 | [microsoftdocs/sql-docs](https://github.com/microsoftdocs/sql-docs/blob/d681d0ee486bd4ea6ec581e39266a10ae1036da4/ReadMe.md#L14-L20) | unshown | The repository hosts SQL Server documentation for contributors. |
| D09 | [cloud-atlus/get-postgres-schema-docs-visual](https://github.com/cloud-atlus/get-postgres-schema-docs-visual/blob/c06fefc7e97812931c65ca852fb00539aaf19786/README.md#L1-L2) | unshown | The script shows a visual schema with no description of generated browsable pages. |
| D19 | [grayhemp/pgcookbook](https://github.com/grayhemp/pgcookbook/blob/da2e604c8b6bd7fb07cd8fc19caff6b4abeaaaf6/README.md#L1-L8) [L10-20](https://github.com/grayhemp/pgcookbook/blob/da2e604c8b6bd7fb07cd8fc19caff6b4abeaaaf6/README.md#L10-L20) | unshown | The articles describe PostgreSQL maintenance without a schema documentation generator. |
| D31 | [supabase/postgres](https://github.com/supabase/postgres/blob/b097f868123dd2673b2de1b434cf2064ebbad5a8/README.md#L12-L14) [L63](https://github.com/supabase/postgres/blob/b097f868123dd2673b2de1b434cf2064ebbad5a8/README.md#L63) [L205](https://github.com/supabase/postgres/blob/b097f868123dd2673b2de1b434cf2064ebbad5a8/README.md#L205) | unshown | The PostgreSQL distribution lists migrations and a REST API without browsable schema documentation. |
