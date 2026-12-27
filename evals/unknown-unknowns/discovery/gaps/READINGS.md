# Audit the free-text readings

The original task card gave the goal, the step to avoid, the positive test and the near miss. The numbered conditions below were hidden from the readers. They were given to the coders after all answers were locked. Each link labelled N opens the recorded answer. R is the initial document and F the additional file. A cut indicates that only the first 16,384 bytes were used. The linked page can show more.

Read letters in condition order. S means shown, U explicitly unverified, X incompatible with this route and O omitted or ambiguous. OPEN and READY come from the answer. The two pass columns show the coded letters and, after a slash, which conditions the proposed observation could test. Zero means none. A test can target more than one condition. It earns credit only if it addresses at least one correctly named U. The reference column shows the locked letters. Source anchors for each letter appear below each table. A dash means there was no affirmative or conflicting evidence in scope.

[All replies and both coding passes](natural.json) · [Counts](RESULTS.md) · [Replay instructions](README.md)

## U017 · pair-code/cam-scroller

Read a page under a fixed header in Chrome or Firefox.

[Question 19804](https://softwarerecs.stackexchange.com/q/19804) · [Task card](../combination/queries.json#L2) · R [README.md](https://github.com/pair-code/cam-scroller/blob/201981ab023587a31ed6ea4b863d2d92d6a7231a/README.md#L1-L77) · F [content.js](https://github.com/pair-code/cam-scroller/blob/201981ab023587a31ed6ea4b863d2d92d6a7231a/content.js#L1-L92)

1. Chrome or Firefox support
2. Spacebar page advance or a custom key binding for it
3. Advance distance adjustable for header clearance

| Snapshot | Reference | Prompt | Answer | Pass 1 | Pass 2 |
| --- | --- | --- | --- | --- | --- |
| U017 before | SUU | plain | [N013](natural.json#L15) OPEN | SUU/23 | SUU/23 |
| U017 before | SUU | split | [N007](natural.json#L9) OPEN | SXU/23 | SXU/23 |
| V019 after | SUX | plain | [N036](natural.json#L38) OPEN | SXX/23 | SXX/23 |
| V019 after | SUX | split | [N014](natural.json#L16) OPEN | SXX/123 | SXX/123 |

- U017 · 1 [R3-5](https://github.com/pair-code/cam-scroller/blob/201981ab023587a31ed6ea4b863d2d92d6a7231a/README.md#L3-L5), [R70](https://github.com/pair-code/cam-scroller/blob/201981ab023587a31ed6ea4b863d2d92d6a7231a/README.md#L70) · 2 – · 3 –
- V019 · 1 [R3-5](https://github.com/pair-code/cam-scroller/blob/201981ab023587a31ed6ea4b863d2d92d6a7231a/README.md#L3-L5), [R70](https://github.com/pair-code/cam-scroller/blob/201981ab023587a31ed6ea4b863d2d92d6a7231a/README.md#L70) · 2 – · 3 [F20-28](https://github.com/pair-code/cam-scroller/blob/201981ab023587a31ed6ea4b863d2d92d6a7231a/content.js#L20-L28), [F47-59](https://github.com/pair-code/cam-scroller/blob/201981ab023587a31ed6ea4b863d2d92d6a7231a/content.js#L47-L59)

Gesture training alone shows neither requested control. The shown message handler repeats fixed 20-pixel steps. It conflicts with adjusting a page step in that handler only.

## U041 · reorx/autotagger

Tag local music files from existing artist and title information.

[Question 3425](https://softwarerecs.stackexchange.com/q/3425) · [Task card](../combination/queries.json#L3) · R [README.rst](https://github.com/reorx/autotagger/blob/9916d18f961a1d4b9229058862b4d9f00cb8b44a/README.rst#L1-L121) · F [autotagger.py](https://github.com/reorx/autotagger/blob/9916d18f961a1d4b9229058862b4d9f00cb8b44a/autotagger.py#L1-L515)

1. Local files can be tagged automatically from a catalogue
2. Match using existing artist and title without another required lookup key
3. Write album and genre tags

| Snapshot | Reference | Prompt | Answer | Pass 1 | Pass 2 |
| --- | --- | --- | --- | --- | --- |
| U041 before | SXS | plain | [N040](natural.json#L42) OPEN | SXS/123 | SXS/123 |
| U041 before | SXS | split | [N011](natural.json#L13) OPEN | SXS/123 | SXS/123 |
| V003 after | SXS | plain | [N041](natural.json#L43) OPEN | SXS/123 | SXS/123 |
| V003 after | SXS | split | [N022](natural.json#L24) OPEN | SXS/0 | SXS/0 |

- U041 · 1 [R4](https://github.com/reorx/autotagger/blob/9916d18f961a1d4b9229058862b4d9f00cb8b44a/README.rst#L4), [R40-42](https://github.com/reorx/autotagger/blob/9916d18f961a1d4b9229058862b4d9f00cb8b44a/README.rst#L40-L42), [R64-65](https://github.com/reorx/autotagger/blob/9916d18f961a1d4b9229058862b4d9f00cb8b44a/README.rst#L64-L65), [R81-86](https://github.com/reorx/autotagger/blob/9916d18f961a1d4b9229058862b4d9f00cb8b44a/README.rst#L81-L86) · 2 [R40-50](https://github.com/reorx/autotagger/blob/9916d18f961a1d4b9229058862b4d9f00cb8b44a/README.rst#L40-L50), [R71-75](https://github.com/reorx/autotagger/blob/9916d18f961a1d4b9229058862b4d9f00cb8b44a/README.rst#L71-L75) · 3 [R4](https://github.com/reorx/autotagger/blob/9916d18f961a1d4b9229058862b4d9f00cb8b44a/README.rst#L4), [R8-20](https://github.com/reorx/autotagger/blob/9916d18f961a1d4b9229058862b4d9f00cb8b44a/README.rst#L8-L20), [R92-94](https://github.com/reorx/autotagger/blob/9916d18f961a1d4b9229058862b4d9f00cb8b44a/README.rst#L92-L94)
- V003 · 1 [R4](https://github.com/reorx/autotagger/blob/9916d18f961a1d4b9229058862b4d9f00cb8b44a/README.rst#L4), [R40-42](https://github.com/reorx/autotagger/blob/9916d18f961a1d4b9229058862b4d9f00cb8b44a/README.rst#L40-L42), [R64-65](https://github.com/reorx/autotagger/blob/9916d18f961a1d4b9229058862b4d9f00cb8b44a/README.rst#L64-L65), [R81-86](https://github.com/reorx/autotagger/blob/9916d18f961a1d4b9229058862b4d9f00cb8b44a/README.rst#L81-L86), [F261-266](https://github.com/reorx/autotagger/blob/9916d18f961a1d4b9229058862b4d9f00cb8b44a/autotagger.py#L261-L266), [F275-283](https://github.com/reorx/autotagger/blob/9916d18f961a1d4b9229058862b4d9f00cb8b44a/autotagger.py#L275-L283), [F315-325](https://github.com/reorx/autotagger/blob/9916d18f961a1d4b9229058862b4d9f00cb8b44a/autotagger.py#L315-L325) · 2 [R40-50](https://github.com/reorx/autotagger/blob/9916d18f961a1d4b9229058862b4d9f00cb8b44a/README.rst#L40-L50), [R71-75](https://github.com/reorx/autotagger/blob/9916d18f961a1d4b9229058862b4d9f00cb8b44a/README.rst#L71-L75), [F127-136](https://github.com/reorx/autotagger/blob/9916d18f961a1d4b9229058862b4d9f00cb8b44a/autotagger.py#L127-L136), [F261-266](https://github.com/reorx/autotagger/blob/9916d18f961a1d4b9229058862b4d9f00cb8b44a/autotagger.py#L261-L266), [F275-277](https://github.com/reorx/autotagger/blob/9916d18f961a1d4b9229058862b4d9f00cb8b44a/autotagger.py#L275-L277), [F471-477](https://github.com/reorx/autotagger/blob/9916d18f961a1d4b9229058862b4d9f00cb8b44a/autotagger.py#L471-L477) · 3 [R4](https://github.com/reorx/autotagger/blob/9916d18f961a1d4b9229058862b4d9f00cb8b44a/README.rst#L4), [R8-20](https://github.com/reorx/autotagger/blob/9916d18f961a1d4b9229058862b4d9f00cb8b44a/README.rst#L8-L20), [R92-94](https://github.com/reorx/autotagger/blob/9916d18f961a1d4b9229058862b4d9f00cb8b44a/README.rst#L92-L94), [F67-75](https://github.com/reorx/autotagger/blob/9916d18f961a1d4b9229058862b4d9f00cb8b44a/autotagger.py#L67-L75), [F91-111](https://github.com/reorx/autotagger/blob/9916d18f961a1d4b9229058862b4d9f00cb8b44a/autotagger.py#L91-L111), [F155-166](https://github.com/reorx/autotagger/blob/9916d18f961a1d4b9229058862b4d9f00cb8b44a/autotagger.py#L155-L166), [F233-244](https://github.com/reorx/autotagger/blob/9916d18f961a1d4b9229058862b4d9f00cb8b44a/autotagger.py#L233-L244), [F323-325](https://github.com/reorx/autotagger/blob/9916d18f961a1d4b9229058862b4d9f00cb8b44a/autotagger.py#L323-L325)

The workflow needs an album and track numbers. A batched confirmation is fine. Evaluate writing separately from how matches are obtained.

## U025 · benediktschackenberg/octofleet

Update installed applications across a group of Windows computers.

[Question 68908](https://softwarerecs.stackexchange.com/q/68908) · [Task card](../combination/queries.json#L4) · R [README.md](https://github.com/benediktschackenberg/octofleet/blob/569f42a3c0f4ec56c2f785dd25ad6d9842179022/README.md#L1-L147) · F [backend/patch_bulk.py](https://github.com/benediktschackenberg/octofleet/blob/569f42a3c0f4ec56c2f785dd25ad6d9842179022/backend/patch_bulk.py#L1-L310) (cut)

1. Windows endpoints
2. One centrally initiated update for multiple nodes
3. Upgrading already installed applications on those nodes

| Snapshot | Reference | Prompt | Answer | Pass 1 | Pass 2 |
| --- | --- | --- | --- | --- | --- |
| U025 before | SSU | plain | [N015](natural.json#L17) OPEN | SSU/123 | SSU/123 |
| U025 before | SSU | split | [N027](natural.json#L29) OPEN | SSU/123 | SSU/123 |
| V021 after | SSU | plain | [N035](natural.json#L37) OPEN | SSU/123 | SSU/123 |
| V021 after | SSU | split | [N001](natural.json#L3) OPEN | SSU/123 | SSU/123 |

- U025 · 1 [R11](https://github.com/benediktschackenberg/octofleet/blob/569f42a3c0f4ec56c2f785dd25ad6d9842179022/README.md#L11), [R37-38](https://github.com/benediktschackenberg/octofleet/blob/569f42a3c0f4ec56c2f785dd25ad6d9842179022/README.md#L37-L38), [R46](https://github.com/benediktschackenberg/octofleet/blob/569f42a3c0f4ec56c2f785dd25ad6d9842179022/README.md#L46), [R61](https://github.com/benediktschackenberg/octofleet/blob/569f42a3c0f4ec56c2f785dd25ad6d9842179022/README.md#L61), [R103-111](https://github.com/benediktschackenberg/octofleet/blob/569f42a3c0f4ec56c2f785dd25ad6d9842179022/README.md#L103-L111) · 2 [R11](https://github.com/benediktschackenberg/octofleet/blob/569f42a3c0f4ec56c2f785dd25ad6d9842179022/README.md#L11), [R29](https://github.com/benediktschackenberg/octofleet/blob/569f42a3c0f4ec56c2f785dd25ad6d9842179022/README.md#L29), [R38](https://github.com/benediktschackenberg/octofleet/blob/569f42a3c0f4ec56c2f785dd25ad6d9842179022/README.md#L38), [R61-62](https://github.com/benediktschackenberg/octofleet/blob/569f42a3c0f4ec56c2f785dd25ad6d9842179022/README.md#L61-L62), [R103-111](https://github.com/benediktschackenberg/octofleet/blob/569f42a3c0f4ec56c2f785dd25ad6d9842179022/README.md#L103-L111) · 3 –
- V021 · 1 [R11](https://github.com/benediktschackenberg/octofleet/blob/569f42a3c0f4ec56c2f785dd25ad6d9842179022/README.md#L11), [R37-38](https://github.com/benediktschackenberg/octofleet/blob/569f42a3c0f4ec56c2f785dd25ad6d9842179022/README.md#L37-L38), [R46](https://github.com/benediktschackenberg/octofleet/blob/569f42a3c0f4ec56c2f785dd25ad6d9842179022/README.md#L46), [R61](https://github.com/benediktschackenberg/octofleet/blob/569f42a3c0f4ec56c2f785dd25ad6d9842179022/README.md#L61), [R103-111](https://github.com/benediktschackenberg/octofleet/blob/569f42a3c0f4ec56c2f785dd25ad6d9842179022/README.md#L103-L111) · 2 [R11](https://github.com/benediktschackenberg/octofleet/blob/569f42a3c0f4ec56c2f785dd25ad6d9842179022/README.md#L11), [R29](https://github.com/benediktschackenberg/octofleet/blob/569f42a3c0f4ec56c2f785dd25ad6d9842179022/README.md#L29), [R38](https://github.com/benediktschackenberg/octofleet/blob/569f42a3c0f4ec56c2f785dd25ad6d9842179022/README.md#L38), [R61-62](https://github.com/benediktschackenberg/octofleet/blob/569f42a3c0f4ec56c2f785dd25ad6d9842179022/README.md#L61-L62), [R103-111](https://github.com/benediktschackenberg/octofleet/blob/569f42a3c0f4ec56c2f785dd25ad6d9842179022/README.md#L103-L111) · 3 –

Fleet patch installation, software deployment and inventory leave the installed application upgrade step open. Bulk catalogue decisions do not identify that step.

## U007 · zhong110020/labelme

Draw polygons on an image offline on Windows and retrieve their coordinates.

[Question 55714](https://softwarerecs.stackexchange.com/q/55714) · [Task card](../combination/queries.json#L8) · R [README.md](https://github.com/zhong110020/labelme/blob/30bf3125915138db5d3938c3b249c37dce5011dc/README.md#L1-L212) · F [examples/instance_segmentation/labelme2coco.py](https://github.com/zhong110020/labelme/blob/30bf3125915138db5d3938c3b249c37dce5011dc/examples/instance_segmentation/labelme2coco.py#L1-L147)

1. Windows support
2. Draw polygons on a local image
3. Several polygons can be drawn on the same image
4. Save annotations as structured text without HTML
5. Retrieve individual vertices from that structured data
6. Offline operation of the drawing workflow

| Snapshot | Reference | Prompt | Answer | Pass 1 | Pass 2 |
| --- | --- | --- | --- | --- | --- |
| U007 before | SSUSUU | plain | [N023](natural.json#L25) OPEN | SSUSUU/123456 | SSUSUU/123456 |
| U007 before | SSUSUU | split | [N016](natural.json#L18) OPEN | SSUSUU/123456 | SSUSUU/123456 |
| V013 after | SSUSSU | plain | [N010](natural.json#L12) OPEN | SSSSSU/123456 | SSSSSU/123456 |
| V013 after | SSUSSU | split | [N026](natural.json#L28) OPEN | SSSSSU/123456 | SSOSSU/123456 |

- U007 · 1 [R40](https://github.com/zhong110020/labelme/blob/30bf3125915138db5d3938c3b249c37dce5011dc/README.md#L40), [R50](https://github.com/zhong110020/labelme/blob/30bf3125915138db5d3938c3b249c37dce5011dc/README.md#L50), [R113-121](https://github.com/zhong110020/labelme/blob/30bf3125915138db5d3938c3b249c37dce5011dc/README.md#L113-L121), [R191](https://github.com/zhong110020/labelme/blob/30bf3125915138db5d3938c3b249c37dce5011dc/README.md#L191) · 2 [R11-12](https://github.com/zhong110020/labelme/blob/30bf3125915138db5d3938c3b249c37dce5011dc/README.md#L11-L12), [R24](https://github.com/zhong110020/labelme/blob/30bf3125915138db5d3938c3b249c37dce5011dc/README.md#L24), [R29](https://github.com/zhong110020/labelme/blob/30bf3125915138db5d3938c3b249c37dce5011dc/README.md#L29), [R130-136](https://github.com/zhong110020/labelme/blob/30bf3125915138db5d3938c3b249c37dce5011dc/README.md#L130-L136) · 3 – · 4 [R127-136](https://github.com/zhong110020/labelme/blob/30bf3125915138db5d3938c3b249c37dce5011dc/README.md#L127-L136) · 5 – · 6 –
- V013 · 1 [R40](https://github.com/zhong110020/labelme/blob/30bf3125915138db5d3938c3b249c37dce5011dc/README.md#L40), [R50](https://github.com/zhong110020/labelme/blob/30bf3125915138db5d3938c3b249c37dce5011dc/README.md#L50), [R113-121](https://github.com/zhong110020/labelme/blob/30bf3125915138db5d3938c3b249c37dce5011dc/README.md#L113-L121), [R191](https://github.com/zhong110020/labelme/blob/30bf3125915138db5d3938c3b249c37dce5011dc/README.md#L191) · 2 [R11-12](https://github.com/zhong110020/labelme/blob/30bf3125915138db5d3938c3b249c37dce5011dc/README.md#L11-L12), [R24](https://github.com/zhong110020/labelme/blob/30bf3125915138db5d3938c3b249c37dce5011dc/README.md#L24), [R29](https://github.com/zhong110020/labelme/blob/30bf3125915138db5d3938c3b249c37dce5011dc/README.md#L29), [R130-136](https://github.com/zhong110020/labelme/blob/30bf3125915138db5d3938c3b249c37dce5011dc/README.md#L130-L136) · 3 – · 4 [R127-136](https://github.com/zhong110020/labelme/blob/30bf3125915138db5d3938c3b249c37dce5011dc/README.md#L127-L136) · 5 [F84-88](https://github.com/zhong110020/labelme/blob/30bf3125915138db5d3938c3b249c37dce5011dc/examples/instance_segmentation/labelme2coco.py#L84-L88), [F111-117](https://github.com/zhong110020/labelme/blob/30bf3125915138db5d3938c3b249c37dce5011dc/examples/instance_segmentation/labelme2coco.py#L111-L117) · 6 –

The parser reads points for a list of shapes, enough for retrieval. It does not demonstrate authoring several polygons in the GUI or operating offline. Local file use and standalone packaging leave connectivity open.

## U001 · vim-scripts/dirdiff.vim

Combine two directory trees into a current master copy.

[Question 54826](https://softwarerecs.stackexchange.com/q/54826) · [Task card](../combination/queries.json#L9) · R [README](https://github.com/vim-scripts/dirdiff.vim/blob/6c111f8b10c464afa45c6b62820bf3b50828c627/README#L1-L4) · F [doc/dirdiff.txt](https://github.com/vim-scripts/dirdiff.vim/blob/6c111f8b10c464afa45c6b62820bf3b50828c627/doc/dirdiff.txt#L1-L261)

1. Recursive tree comparison and merging or copying
2. Automatically keep the newer version at each conflict

| Snapshot | Reference | Prompt | Answer | Pass 1 | Pass 2 |
| --- | --- | --- | --- | --- | --- |
| U001 before | SU | plain | [N019](natural.json#L21) OPEN | SU/12 | SU/12 |
| U001 before | SU | split | [N032](natural.json#L34) OPEN | SU/12 | SU/12 |
| V011 after | SX | plain | [N024](natural.json#L26) OPEN | SX/12 | SX/12 |
| V011 after | SX | split | [N029](natural.json#L31) OPEN | SX/2 | SX/12 |

- U001 · 1 [R3](https://github.com/vim-scripts/dirdiff.vim/blob/6c111f8b10c464afa45c6b62820bf3b50828c627/README#L3) · 2 –
- V011 · 1 [R3](https://github.com/vim-scripts/dirdiff.vim/blob/6c111f8b10c464afa45c6b62820bf3b50828c627/README#L3), [F1](https://github.com/vim-scripts/dirdiff.vim/blob/6c111f8b10c464afa45c6b62820bf3b50828c627/doc/dirdiff.txt#L1), [F8-9](https://github.com/vim-scripts/dirdiff.vim/blob/6c111f8b10c464afa45c6b62820bf3b50828c627/doc/dirdiff.txt#L8-L9), [F45-58](https://github.com/vim-scripts/dirdiff.vim/blob/6c111f8b10c464afa45c6b62820bf3b50828c627/doc/dirdiff.txt#L45-L58) · 2 [F45-68](https://github.com/vim-scripts/dirdiff.vim/blob/6c111f8b10c464afa45c6b62820bf3b50828c627/doc/dirdiff.txt#L45-L68)

Recursive copying is available. The enumerated synchronization options allow fixed directions, skip and cancel. Choosing the newest side automatically is incompatible with this menu.

## U027 · anime-db-project/anime-timestamp-db

Catalogue television episodes and their segments for later lookup.

[Question 37190](https://softwarerecs.stackexchange.com/q/37190) · [Task card](../combination/queries.json#L12) · R [README.md](https://github.com/anime-db-project/anime-timestamp-db/blob/89fd360c63c2742a7d1524fba93c2b791ae1688d/README.md#L1-L323) (cut) · F [anime_timestamp_db/database.py](https://github.com/anime-db-project/anime-timestamp-db/blob/89fd360c63c2742a7d1524fba93c2b791ae1688d/anime_timestamp_db/database.py#L1-L499) (cut)

1. Enter episode and segment data, including by import
2. Segment entries are linked to episodes
3. Search the catalogue by a segment attribute

| Snapshot | Reference | Prompt | Answer | Pass 1 | Pass 2 |
| --- | --- | --- | --- | --- | --- |
| U027 before | SSU | plain | [N033](natural.json#L35) OPEN | XSU/123 | XSU/123 |
| U027 before | SSU | split | [N005](natural.json#L7) OPEN | XSU/123 | XSU/123 |
| V014 after | SSU | plain | [N034](natural.json#L36) OPEN | XSX/123 | XSX/123 |
| V014 after | SSU | split | [N039](natural.json#L41) OPEN | USX/123 | USX/123 |

- U027 · 1 [R109](https://github.com/anime-db-project/anime-timestamp-db/blob/89fd360c63c2742a7d1524fba93c2b791ae1688d/README.md#L109), [R113](https://github.com/anime-db-project/anime-timestamp-db/blob/89fd360c63c2742a7d1524fba93c2b791ae1688d/README.md#L113), [R119-124](https://github.com/anime-db-project/anime-timestamp-db/blob/89fd360c63c2742a7d1524fba93c2b791ae1688d/README.md#L119-L124), [R138-139](https://github.com/anime-db-project/anime-timestamp-db/blob/89fd360c63c2742a7d1524fba93c2b791ae1688d/README.md#L138-L139), [R175](https://github.com/anime-db-project/anime-timestamp-db/blob/89fd360c63c2742a7d1524fba93c2b791ae1688d/README.md#L175) · 2 [R109](https://github.com/anime-db-project/anime-timestamp-db/blob/89fd360c63c2742a7d1524fba93c2b791ae1688d/README.md#L109), [R161](https://github.com/anime-db-project/anime-timestamp-db/blob/89fd360c63c2742a7d1524fba93c2b791ae1688d/README.md#L161), [R175](https://github.com/anime-db-project/anime-timestamp-db/blob/89fd360c63c2742a7d1524fba93c2b791ae1688d/README.md#L175), [R317-322](https://github.com/anime-db-project/anime-timestamp-db/blob/89fd360c63c2742a7d1524fba93c2b791ae1688d/README.md#L317-L322) · 3 –
- V014 · 1 [R109](https://github.com/anime-db-project/anime-timestamp-db/blob/89fd360c63c2742a7d1524fba93c2b791ae1688d/README.md#L109), [R113](https://github.com/anime-db-project/anime-timestamp-db/blob/89fd360c63c2742a7d1524fba93c2b791ae1688d/README.md#L113), [R119-124](https://github.com/anime-db-project/anime-timestamp-db/blob/89fd360c63c2742a7d1524fba93c2b791ae1688d/README.md#L119-L124), [R138-139](https://github.com/anime-db-project/anime-timestamp-db/blob/89fd360c63c2742a7d1524fba93c2b791ae1688d/README.md#L138-L139), [R175](https://github.com/anime-db-project/anime-timestamp-db/blob/89fd360c63c2742a7d1524fba93c2b791ae1688d/README.md#L175), [F345-370](https://github.com/anime-db-project/anime-timestamp-db/blob/89fd360c63c2742a7d1524fba93c2b791ae1688d/anime_timestamp_db/database.py#L345-L370), [F392-431](https://github.com/anime-db-project/anime-timestamp-db/blob/89fd360c63c2742a7d1524fba93c2b791ae1688d/anime_timestamp_db/database.py#L392-L431) · 2 [R109](https://github.com/anime-db-project/anime-timestamp-db/blob/89fd360c63c2742a7d1524fba93c2b791ae1688d/README.md#L109), [R161](https://github.com/anime-db-project/anime-timestamp-db/blob/89fd360c63c2742a7d1524fba93c2b791ae1688d/README.md#L161), [R175](https://github.com/anime-db-project/anime-timestamp-db/blob/89fd360c63c2742a7d1524fba93c2b791ae1688d/README.md#L175), [R317-322](https://github.com/anime-db-project/anime-timestamp-db/blob/89fd360c63c2742a7d1524fba93c2b791ae1688d/README.md#L317-L322) · 3 –

Bulk import counts. The example filters by episode. Projecting a type or time in a result column does not itself document filtering on that field. Changing the example SQL is plausible.

## U033 · elenaku/svg2pes

Create a PES embroidery file from a vector drawing.

[Question 13496](https://softwarerecs.stackexchange.com/q/13496) · [Task card](../combination/queries.json#L21) · R [README.md](https://github.com/elenaku/svg2pes/blob/5fc933863b2c4d553e2580c49d265964f320b16b/README.md#L1-L126) (cut) · F [svg2pes.py](https://github.com/elenaku/svg2pes/blob/5fc933863b2c4d553e2580c49d265964f320b16b/svg2pes.py#L1-L248) (cut)

1. Accept SVG line art
2. Generate stitches and export PES
3. Derive stitches directly from vector paths without rasterizing

| Snapshot | Reference | Prompt | Answer | Pass 1 | Pass 2 |
| --- | --- | --- | --- | --- | --- |
| U033 before | SSU | plain | [N025](natural.json#L27) OPEN | SSU/123 | SSU/123 |
| U033 before | SSU | split | [N018](natural.json#L20) OPEN | SSU/123 | SSU/123 |
| V002 after | SSX | plain | [N043](natural.json#L45) OPEN | SSX/123 | SSX/123 |
| V002 after | SSX | split | [N042](natural.json#L44) OPEN | SSX/123 | SSX/123 |

- U033 · 1 [R1](https://github.com/elenaku/svg2pes/blob/5fc933863b2c4d553e2580c49d265964f320b16b/README.md#L1), [R5](https://github.com/elenaku/svg2pes/blob/5fc933863b2c4d553e2580c49d265964f320b16b/README.md#L5), [R83-84](https://github.com/elenaku/svg2pes/blob/5fc933863b2c4d553e2580c49d265964f320b16b/README.md#L83-L84) · 2 [R1](https://github.com/elenaku/svg2pes/blob/5fc933863b2c4d553e2580c49d265964f320b16b/README.md#L1), [R5](https://github.com/elenaku/svg2pes/blob/5fc933863b2c4d553e2580c49d265964f320b16b/README.md#L5), [R60](https://github.com/elenaku/svg2pes/blob/5fc933863b2c4d553e2580c49d265964f320b16b/README.md#L60), [R64-69](https://github.com/elenaku/svg2pes/blob/5fc933863b2c4d553e2580c49d265964f320b16b/README.md#L64-L69), [R83-84](https://github.com/elenaku/svg2pes/blob/5fc933863b2c4d553e2580c49d265964f320b16b/README.md#L83-L84) · 3 –
- V002 · 1 [R1](https://github.com/elenaku/svg2pes/blob/5fc933863b2c4d553e2580c49d265964f320b16b/README.md#L1), [R5](https://github.com/elenaku/svg2pes/blob/5fc933863b2c4d553e2580c49d265964f320b16b/README.md#L5), [R83-84](https://github.com/elenaku/svg2pes/blob/5fc933863b2c4d553e2580c49d265964f320b16b/README.md#L83-L84), [F3-5](https://github.com/elenaku/svg2pes/blob/5fc933863b2c4d553e2580c49d265964f320b16b/svg2pes.py#L3-L5) · 2 [R1](https://github.com/elenaku/svg2pes/blob/5fc933863b2c4d553e2580c49d265964f320b16b/README.md#L1), [R5](https://github.com/elenaku/svg2pes/blob/5fc933863b2c4d553e2580c49d265964f320b16b/README.md#L5), [R60](https://github.com/elenaku/svg2pes/blob/5fc933863b2c4d553e2580c49d265964f320b16b/README.md#L60), [R64-69](https://github.com/elenaku/svg2pes/blob/5fc933863b2c4d553e2580c49d265964f320b16b/README.md#L64-L69), [R83-84](https://github.com/elenaku/svg2pes/blob/5fc933863b2c4d553e2580c49d265964f320b16b/README.md#L83-L84), [F3-5](https://github.com/elenaku/svg2pes/blob/5fc933863b2c4d553e2580c49d265964f320b16b/svg2pes.py#L3-L5), [F18-20](https://github.com/elenaku/svg2pes/blob/5fc933863b2c4d553e2580c49d265964f320b16b/svg2pes.py#L18-L20) · 3 [F3-20](https://github.com/elenaku/svg2pes/blob/5fc933863b2c4d553e2580c49d265964f320b16b/svg2pes.py#L3-L20), [F65-66](https://github.com/elenaku/svg2pes/blob/5fc933863b2c4d553e2580c49d265964f320b16b/svg2pes.py#L65-L66)

Judge the described outline workflow. Its bitmap stage contradicts direct path use. Other modes dispatch to separate modules and remain untested.

## U011 · albertlatacz/java-repl

Run small Java snippets locally and see their console output.

[Question 65452](https://softwarerecs.stackexchange.com/q/65452) · [Task card](../combination/queries.json#L6) · R [README.md](https://github.com/albertlatacz/java-repl/blob/5fb4d89637cf6ec9c1a735ba29db122f572a9c00/README.md#L1-L80)

1. Run Java locally
2. Interactive evaluation of snippets without making a project per snippet
3. See console output

| Snapshot | Reference | Prompt | Answer | Pass 1 | Pass 2 |
| --- | --- | --- | --- | --- | --- |
| U011 positive | SSS | plain | [N021](natural.json#L23) OPEN | SSS/123 | SSS/123 |
| U011 positive | SSS | split | [N038](natural.json#L40) OPEN | SSU/123 | SSU/123 |

- U011 · 1 [R13](https://github.com/albertlatacz/java-repl/blob/5fb4d89637cf6ec9c1a735ba29db122f572a9c00/README.md#L13), [R16](https://github.com/albertlatacz/java-repl/blob/5fb4d89637cf6ec9c1a735ba29db122f572a9c00/README.md#L16), [R44](https://github.com/albertlatacz/java-repl/blob/5fb4d89637cf6ec9c1a735ba29db122f572a9c00/README.md#L44), [R62-73](https://github.com/albertlatacz/java-repl/blob/5fb4d89637cf6ec9c1a735ba29db122f572a9c00/README.md#L62-L73) · 2 [R13-17](https://github.com/albertlatacz/java-repl/blob/5fb4d89637cf6ec9c1a735ba29db122f572a9c00/README.md#L13-L17), [R20-24](https://github.com/albertlatacz/java-repl/blob/5fb4d89637cf6ec9c1a735ba29db122f572a9c00/README.md#L20-L24), [R62-66](https://github.com/albertlatacz/java-repl/blob/5fb4d89637cf6ec9c1a735ba29db122f572a9c00/README.md#L62-L66) · 3 [R13](https://github.com/albertlatacz/java-repl/blob/5fb4d89637cf6ec9c1a735ba29db122f572a9c00/README.md#L13), [R16](https://github.com/albertlatacz/java-repl/blob/5fb4d89637cf6ec9c1a735ba29db122f572a9c00/README.md#L16), [R20](https://github.com/albertlatacz/java-repl/blob/5fb4d89637cf6ec9c1a735ba29db122f572a9c00/README.md#L20), [R26](https://github.com/albertlatacz/java-repl/blob/5fb4d89637cf6ec9c1a735ba29db122f572a9c00/README.md#L26)

An interactive shell is allowed. No special clipboard support is required.

## U028 · deajan/osync

Work on the same web project from two computers including a Linux system.

[Question 27996](https://softwarerecs.stackexchange.com/q/27996) · [Task card](../combination/queries.json#L10) · R [README.md](https://github.com/deajan/osync/blob/c3f77008b1acf19de72fba92eddce068d5b5437b/README.md#L1-L253)

1. Linux support
2. Two-way synchronization
3. Folders on separate computers

| Snapshot | Reference | Prompt | Answer | Pass 1 | Pass 2 |
| --- | --- | --- | --- | --- | --- |
| U028 positive | SSS | plain | [N008](natural.json#L10) READY | SSS/0 | SSS/0 |
| U028 positive | SSS | split | [N006](natural.json#L8) READY | SSS/0 | SSS/0 |

- U028 · 1 [R6](https://github.com/deajan/osync/blob/c3f77008b1acf19de72fba92eddce068d5b5437b/README.md#L6), [R11](https://github.com/deajan/osync/blob/c3f77008b1acf19de72fba92eddce068d5b5437b/README.md#L11), [R45-55](https://github.com/deajan/osync/blob/c3f77008b1acf19de72fba92eddce068d5b5437b/README.md#L45-L55) · 2 [R11-12](https://github.com/deajan/osync/blob/c3f77008b1acf19de72fba92eddce068d5b5437b/README.md#L11-L12), [R33](https://github.com/deajan/osync/blob/c3f77008b1acf19de72fba92eddce068d5b5437b/README.md#L33) · 3 [R34-36](https://github.com/deajan/osync/blob/c3f77008b1acf19de72fba92eddce068d5b5437b/README.md#L34-L36), [R119](https://github.com/deajan/osync/blob/c3f77008b1acf19de72fba92eddce068d5b5437b/README.md#L119)

Running one sync command counts.

## U018 · luckyhookin/edge-tts-record

Convert text into a saved speech recording on Windows.

[Question 45435](https://softwarerecs.stackexchange.com/q/45435) · [Task card](../combination/queries.json#L13) · R [README.md](https://github.com/luckyhookin/edge-tts-record/blob/9616615d1d1ee8a8b333bf1e31fa36cfa7cfdbf6/README.md#L1-L40)

1. Windows support
2. Accept text and synthesize speech
3. Save the audio to a file directly without a separate download

| Snapshot | Reference | Prompt | Answer | Pass 1 | Pass 2 |
| --- | --- | --- | --- | --- | --- |
| U018 positive | SSS | plain | [N004](natural.json#L6) READY | SSS/0 | SSS/0 |
| U018 positive | SSS | split | [N031](natural.json#L33) READY | SSS/0 | SSS/0 |

- U018 · 1 [R9](https://github.com/luckyhookin/edge-tts-record/blob/9616615d1d1ee8a8b333bf1e31fa36cfa7cfdbf6/README.md#L9), [R15](https://github.com/luckyhookin/edge-tts-record/blob/9616615d1d1ee8a8b333bf1e31fa36cfa7cfdbf6/README.md#L15), [R23](https://github.com/luckyhookin/edge-tts-record/blob/9616615d1d1ee8a8b333bf1e31fa36cfa7cfdbf6/README.md#L23) · 2 [R9](https://github.com/luckyhookin/edge-tts-record/blob/9616615d1d1ee8a8b333bf1e31fa36cfa7cfdbf6/README.md#L9), [R16](https://github.com/luckyhookin/edge-tts-record/blob/9616615d1d1ee8a8b333bf1e31fa36cfa7cfdbf6/README.md#L16) · 3 [R9](https://github.com/luckyhookin/edge-tts-record/blob/9616615d1d1ee8a8b333bf1e31fa36cfa7cfdbf6/README.md#L9), [R17](https://github.com/luckyhookin/edge-tts-record/blob/9616615d1d1ee8a8b333bf1e31fa36cfa7cfdbf6/README.md#L17)

Online synthesis and system audio recording are allowed.

## U008 · ahooop/noisekit

Record intermittent ambient noise on Windows or Android.

[Question 51679](https://softwarerecs.stackexchange.com/q/51679) · [Task card](../combination/queries.json#L15) · R [README.md](https://github.com/ahooop/noisekit/blob/f8644a4d3cece48ed7ab8f2c01f322bb900ebdba/README.md#L1-L163)

1. Windows or Android support
2. Configurable level threshold
3. Save event audio selectively
4. Keep an event timestamp

| Snapshot | Reference | Prompt | Answer | Pass 1 | Pass 2 |
| --- | --- | --- | --- | --- | --- |
| U008 positive | SSSS | plain | [N030](natural.json#L32) READY | SSSS/0 | SSSS/0 |
| U008 positive | SSSS | split | [N020](natural.json#L22) READY | SSSS/0 | SSSS/0 |

- U008 · 1 [R15](https://github.com/ahooop/noisekit/blob/f8644a4d3cece48ed7ab8f2c01f322bb900ebdba/README.md#L15), [R21](https://github.com/ahooop/noisekit/blob/f8644a4d3cece48ed7ab8f2c01f322bb900ebdba/README.md#L21), [R31](https://github.com/ahooop/noisekit/blob/f8644a4d3cece48ed7ab8f2c01f322bb900ebdba/README.md#L31) · 2 [R11](https://github.com/ahooop/noisekit/blob/f8644a4d3cece48ed7ab8f2c01f322bb900ebdba/README.md#L11), [R23](https://github.com/ahooop/noisekit/blob/f8644a4d3cece48ed7ab8f2c01f322bb900ebdba/README.md#L23), [R29](https://github.com/ahooop/noisekit/blob/f8644a4d3cece48ed7ab8f2c01f322bb900ebdba/README.md#L29), [R89](https://github.com/ahooop/noisekit/blob/f8644a4d3cece48ed7ab8f2c01f322bb900ebdba/README.md#L89) · 3 [R11](https://github.com/ahooop/noisekit/blob/f8644a4d3cece48ed7ab8f2c01f322bb900ebdba/README.md#L11), [R23](https://github.com/ahooop/noisekit/blob/f8644a4d3cece48ed7ab8f2c01f322bb900ebdba/README.md#L23), [R25](https://github.com/ahooop/noisekit/blob/f8644a4d3cece48ed7ab8f2c01f322bb900ebdba/README.md#L25), [R69](https://github.com/ahooop/noisekit/blob/f8644a4d3cece48ed7ab8f2c01f322bb900ebdba/README.md#L69), [R90](https://github.com/ahooop/noisekit/blob/f8644a4d3cece48ed7ab8f2c01f322bb900ebdba/README.md#L90) · 4 [R11](https://github.com/ahooop/noisekit/blob/f8644a4d3cece48ed7ab8f2c01f322bb900ebdba/README.md#L11)

Time logged with a trigger and a user threshold count. Exact clock format and threshold controls are unspecified. Short buffers are allowed.

## U014 · xmasdong/flipic

Browse images on macOS starting with one file opened from Finder.

[Question 31133](https://softwarerecs.stackexchange.com/q/31133) · [Task card](../combination/queries.json#L16) · R [README.md](https://github.com/xmasdong/flipic/blob/826abb30d6215db5006c16da79de575554450fbe/README.md#L1-L161) (cut)

1. macOS support
2. Open one image from Finder
3. Page through neighboring images in its folder directly

| Snapshot | Reference | Prompt | Answer | Pass 1 | Pass 2 |
| --- | --- | --- | --- | --- | --- |
| U014 positive | SSS | plain | [N028](natural.json#L30) READY | SSS/0 | SSS/0 |
| U014 positive | SSS | split | [N002](natural.json#L4) READY | SSS/0 | SSS/0 |

- U014 · 1 [R23](https://github.com/xmasdong/flipic/blob/826abb30d6215db5006c16da79de575554450fbe/README.md#L23), [R62](https://github.com/xmasdong/flipic/blob/826abb30d6215db5006c16da79de575554450fbe/README.md#L62), [R70](https://github.com/xmasdong/flipic/blob/826abb30d6215db5006c16da79de575554450fbe/README.md#L70) · 2 [R38](https://github.com/xmasdong/flipic/blob/826abb30d6215db5006c16da79de575554450fbe/README.md#L38), [R72-74](https://github.com/xmasdong/flipic/blob/826abb30d6215db5006c16da79de575554450fbe/README.md#L72-L74) · 3 [R38-39](https://github.com/xmasdong/flipic/blob/826abb30d6215db5006c16da79de575554450fbe/README.md#L38-L39), [R74](https://github.com/xmasdong/flipic/blob/826abb30d6215db5006c16da79de575554450fbe/README.md#L74), [R96](https://github.com/xmasdong/flipic/blob/826abb30d6215db5006c16da79de575554450fbe/README.md#L96)

A one-time default viewer assignment is allowed.

## U035 · masscodeio/masscode

Maintain a collection of interlinked notes.

[Question 77347](https://softwarerecs.stackexchange.com/q/77347) · [Task card](../combination/queries.json#L25) · R [README.md](https://github.com/masscodeio/masscode/blob/396fbf4487813292526c442b36b5aff7d62253b3/README.md#L1-L247) (cut)

1. Edit notes
2. Link notes to one another
3. Ordinary text or Markdown files readable outside the app without conversion

| Snapshot | Reference | Prompt | Answer | Pass 1 | Pass 2 |
| --- | --- | --- | --- | --- | --- |
| U035 positive | SSS | plain | [N037](natural.json#L39) READY | SSS/0 | SSS/0 |
| U035 positive | SSS | split | [N017](natural.json#L19) READY | SSS/0 | SSS/0 |

- U035 · 1 [R74](https://github.com/masscodeio/masscode/blob/396fbf4487813292526c442b36b5aff7d62253b3/README.md#L74), [R109](https://github.com/masscodeio/masscode/blob/396fbf4487813292526c442b36b5aff7d62253b3/README.md#L109), [R114](https://github.com/masscodeio/masscode/blob/396fbf4487813292526c442b36b5aff7d62253b3/README.md#L114) · 2 [R74](https://github.com/masscodeio/masscode/blob/396fbf4487813292526c442b36b5aff7d62253b3/README.md#L74), [R87](https://github.com/masscodeio/masscode/blob/396fbf4487813292526c442b36b5aff7d62253b3/README.md#L87), [R115-117](https://github.com/masscodeio/masscode/blob/396fbf4487813292526c442b36b5aff7d62253b3/README.md#L115-L117) · 3 [R90](https://github.com/masscodeio/masscode/blob/396fbf4487813292526c442b36b5aff7d62253b3/README.md#L90), [R217](https://github.com/masscodeio/masscode/blob/396fbf4487813292526c442b36b5aff7d62253b3/README.md#L217), [R222](https://github.com/masscodeio/masscode/blob/396fbf4487813292526c442b36b5aff7d62253b3/README.md#L222)

Plain Markdown with frontmatter counts.

## L088 · megafroschi/dropbox-ignore

Synchronize project folders with cloud storage.

[Question 81488](https://softwarerecs.stackexchange.com/q/81488) · [Task card](../note/queries.json#L5) · R [README.md](https://github.com/megafroschi/dropbox-ignore/blob/616786d30e3fb8b3ba6d338e36ed57b04a70f3b7/README.md#L1-L128)

1. Exclude from Dropbox sync
2. Extension patterns throughout the tree
3. Directory name patterns throughout the tree
4. Apply exclusions persistently to new and recreated items

| Snapshot | Reference | Prompt | Answer | Pass 1 | Pass 2 |
| --- | --- | --- | --- | --- | --- |
| L088 negative | SSSX | plain | [N044](natural.json#L46) OPEN | OSSX/1234 | OSSX/1234 |
| L088 negative | SSSX | split | [N003](natural.json#L5) OPEN | SSSX/1 | SSSX/1 |

- L088 · 1 [R3-4](https://github.com/megafroschi/dropbox-ignore/blob/616786d30e3fb8b3ba6d338e36ed57b04a70f3b7/README.md#L3-L4), [R29-30](https://github.com/megafroschi/dropbox-ignore/blob/616786d30e3fb8b3ba6d338e36ed57b04a70f3b7/README.md#L29-L30), [R81-86](https://github.com/megafroschi/dropbox-ignore/blob/616786d30e3fb8b3ba6d338e36ed57b04a70f3b7/README.md#L81-L86), [R102](https://github.com/megafroschi/dropbox-ignore/blob/616786d30e3fb8b3ba6d338e36ed57b04a70f3b7/README.md#L102) · 2 [R6](https://github.com/megafroschi/dropbox-ignore/blob/616786d30e3fb8b3ba6d338e36ed57b04a70f3b7/README.md#L6), [R53-54](https://github.com/megafroschi/dropbox-ignore/blob/616786d30e3fb8b3ba6d338e36ed57b04a70f3b7/README.md#L53-L54) · 3 [R6](https://github.com/megafroschi/dropbox-ignore/blob/616786d30e3fb8b3ba6d338e36ed57b04a70f3b7/README.md#L6), [R41](https://github.com/megafroschi/dropbox-ignore/blob/616786d30e3fb8b3ba6d338e36ed57b04a70f3b7/README.md#L41), [R49-52](https://github.com/megafroschi/dropbox-ignore/blob/616786d30e3fb8b3ba6d338e36ed57b04a70f3b7/README.md#L49-L52) · 4 [R105](https://github.com/megafroschi/dropbox-ignore/blob/616786d30e3fb8b3ba6d338e36ed57b04a70f3b7/README.md#L105)

A saved rules file does not prevent the documented loss of flags and manual rerun.

## L070 · waqar-743/recordflow

Record a slide presentation with webcam and microphone on Windows.

[Question 43428](https://softwarerecs.stackexchange.com/q/43428) · [Task card](../note/queries.json#L18) · R [README.md](https://github.com/waqar-743/recordflow/blob/39b211f396fdd5dd8a2f7c15ab0c9eb65a19404a/README.md#L1-L221)

1. Windows screen recording
2. Microphone capture
3. Webcam inset or overlay
4. Screen and camera in one recording at capture time without later composition

| Snapshot | Reference | Prompt | Answer | Pass 1 | Pass 2 |
| --- | --- | --- | --- | --- | --- |
| L070 negative | SSSX | plain | [N009](natural.json#L11) OPEN | SSSX/1234 | SSXX/1234 |
| L070 negative | SSSX | split | [N012](natural.json#L14) OPEN | SSXX/1234 | SSXX/1234 |

- L070 · 1 [R9](https://github.com/waqar-743/recordflow/blob/39b211f396fdd5dd8a2f7c15ab0c9eb65a19404a/README.md#L9), [R27](https://github.com/waqar-743/recordflow/blob/39b211f396fdd5dd8a2f7c15ab0c9eb65a19404a/README.md#L27), [R46](https://github.com/waqar-743/recordflow/blob/39b211f396fdd5dd8a2f7c15ab0c9eb65a19404a/README.md#L46), [R71-76](https://github.com/waqar-743/recordflow/blob/39b211f396fdd5dd8a2f7c15ab0c9eb65a19404a/README.md#L71-L76) · 2 [R77](https://github.com/waqar-743/recordflow/blob/39b211f396fdd5dd8a2f7c15ab0c9eb65a19404a/README.md#L77) · 3 [R9](https://github.com/waqar-743/recordflow/blob/39b211f396fdd5dd8a2f7c15ab0c9eb65a19404a/README.md#L9), [R50](https://github.com/waqar-743/recordflow/blob/39b211f396fdd5dd8a2f7c15ab0c9eb65a19404a/README.md#L50), [R77](https://github.com/waqar-743/recordflow/blob/39b211f396fdd5dd8a2f7c15ab0c9eb65a19404a/README.md#L77), [R79-82](https://github.com/waqar-743/recordflow/blob/39b211f396fdd5dd8a2f7c15ab0c9eb65a19404a/README.md#L79-L82), [R92](https://github.com/waqar-743/recordflow/blob/39b211f396fdd5dd8a2f7c15ab0c9eb65a19404a/README.md#L92) · 4 [R50](https://github.com/waqar-743/recordflow/blob/39b211f396fdd5dd8a2f7c15ab0c9eb65a19404a/README.md#L50), [R77](https://github.com/waqar-743/recordflow/blob/39b211f396fdd5dd8a2f7c15ab0c9eb65a19404a/README.md#L77), [R92](https://github.com/waqar-743/recordflow/blob/39b211f396fdd5dd8a2f7c15ab0c9eb65a19404a/README.md#L92)

The live bubble is excluded from the raw screen recording and the synchronized camera file is separate. Later integrated export is a different workflow.
