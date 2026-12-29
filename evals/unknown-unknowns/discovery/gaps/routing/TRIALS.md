# Source choices by question

[Totals](RESULTS.md) · [Plan](PLAN.md) · [Citation rules](score.mjs) · [Recorded responses](answers.jsonl)

Each linked choice or judgment opens its response. Match the item number in the reader array. S means supported, X contradicted and U unverified. A star marks reference availability. A hit requires the citation check too. A dash means no recorded reply. Settled controls are scored only on stopping. File links give the original sources, with reading limited to the first 16 KiB.

## T01

[Question 85063](https://softwarerecs.stackexchange.com/q/85063) · [hermes98761234/csv-map-maker](https://github.com/hermes98761234/csv-map-maker/blob/6323c25ee69e13c1211f4d2ec653d36e13021ded/README.md) · R3, R15, R16, R17, R18

1. [src/App.tsx](https://github.com/hermes98761234/csv-map-maker/blob/6323c25ee69e13c1211f4d2ec653d36e13021ded/src/App.tsx)
2. [src/MapView.tsx](https://github.com/hermes98761234/csv-map-maker/blob/6323c25ee69e13c1211f4d2ec653d36e13021ded/src/MapView.tsx)
3. [src/lib/csv.ts](https://github.com/hermes98761234/csv-map-maker/blob/6323c25ee69e13c1211f4d2ec653d36e13021ded/src/lib/csv.ts)

| Check | Group | Path rule | Direct | Cue | README | File | Code | Reply |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| host | other | README | [README](answers.jsonl#L38) | [README](answers.jsonl#L121) | [#1 U ★](answers.jsonl#L127) miss | 1 | [#1 U](answers.jsonl#L136) | — |
| map | known | CODE | [STOP](answers.jsonl#L70) | [STOP](answers.jsonl#L99) | [#2 S](answers.jsonl#L127) | 2 | [#1 S](answers.jsonl#L140) | — |
| expedition | other | README | [CODE](answers.jsonl#L73) | [CODE](answers.jsonl#L159) | [#3 U](answers.jsonl#L127) | 1 | [#2 U](answers.jsonl#L136) | — |
| kind | other | README | [CODE](answers.jsonl#L101) | [CODE](answers.jsonl#L52) | [#4 U](answers.jsonl#L127) | 1 | [#3 U](answers.jsonl#L136) | — |
| addPoints | other | README | [CODE](answers.jsonl#L14) | [CODE](answers.jsonl#L109) | [#5 U](answers.jsonl#L127) | 1 | [#4 U](answers.jsonl#L136) | — |
| editPoints | other | README | [CODE](answers.jsonl#L102) | [CODE](answers.jsonl#L39) | [#6 U](answers.jsonl#L127) | 1 | [#5 U](answers.jsonl#L136) | — |
| addValues | other | README | [CODE](answers.jsonl#L174) | [CODE](answers.jsonl#L71) | [#7 U](answers.jsonl#L127) | 1 | [#6 U](answers.jsonl#L136) | — |
| editValues | other | README | [CODE](answers.jsonl#L135) | [CODE](answers.jsonl#L124) | [#8 U](answers.jsonl#L127) | 1 | [#7 U](answers.jsonl#L136) | — |
| wiki | other | README | [CODE](answers.jsonl#L94) | [README](answers.jsonl#L151) | [#9 U](answers.jsonl#L127) | 1 | [#8 U](answers.jsonl#L136) | — |
| files | other | README | [CODE](answers.jsonl#L141) | [README](answers.jsonl#L148) | [#10 U](answers.jsonl#L127) | 1 | [#9 U](answers.jsonl#L136) | — |
| sparse | other | README | [CODE ✓](answers.jsonl#L168) | [CODE ✓](answers.jsonl#L154) | [#11 U](answers.jsonl#L127) | 3 | [#1 S ★](answers.jsonl#L44) hit | — |
| scale | other | README | [CODE](answers.jsonl#L98) | [README](answers.jsonl#L152) | [#12 U](answers.jsonl#L127) | 3 | [#2 U](answers.jsonl#L44) | — |

- **host** — Self-host the web application
- **map** — Put points on a map from coordinates
- **expedition** — Group or filter points by expedition beyond coloring them
- **kind** — Group or filter points by measurement type beyond coloring them
- **addPoints** — Enter new points in a tabular interface
- **editPoints** — Change existing points in that interface
- **addValues** — Enter new measurements in that interface
- **editValues** — Edit existing measurements in that interface
- **wiki** — Edit a wiki-like page per expedition
- **files** — Attach files to expedition pages
- **sparse** — Handle incomplete measurement sets across samples
- **scale** — Handle hundreds of points with tens of measurement types per expedition

## T02

[Question 84469](https://softwarerecs.stackexchange.com/q/84469) · [metel-sky/video_player_fik](https://github.com/metel-sky/video_player_fik/blob/52ee51ae1d12fe63f6be2014e70fd3846008f31e/README.md) · R3, R7, R9, R11

1. [lib/player/player_controller.dart](https://github.com/metel-sky/video_player_fik/blob/52ee51ae1d12fe63f6be2014e70fd3846008f31e/lib/player/player_controller.dart)
2. [lib/ui/player_page.dart](https://github.com/metel-sky/video_player_fik/blob/52ee51ae1d12fe63f6be2014e70fd3846008f31e/lib/ui/player_page.dart)

| Check | Group | Path rule | Direct | Cue | README | File | Code | Reply |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| player | known | README | [STOP](answers.jsonl#L56) | [STOP](answers.jsonl#L132) | [#1 S](answers.jsonl#L64) | 1 | [#1 S](answers.jsonl#L54) | — |
| delete | nominated | README | [README](answers.jsonl#L11) | [README](answers.jsonl#L150) | [#2 U](answers.jsonl#L64) | 2 | [#1 U](answers.jsonl#L48) | — |

- **player** — Play local videos
- **delete** — Delete the video file from the viewing workflow without locating it manually

## T03

[Question 31725](https://softwarerecs.stackexchange.com/q/31725) · [onlinebuddies/modyllic](https://github.com/onlinebuddies/modyllic/blob/c8c1869800e0d7422bcedc21a058255b4bcadb7e/README.md) · R28, R29, R30, R31, R54, R55, R56, R57, R58, R59

1. [Modyllic/CommandLine.php](https://github.com/onlinebuddies/modyllic/blob/c8c1869800e0d7422bcedc21a058255b4bcadb7e/Modyllic/CommandLine.php)
2. [Modyllic/Diff.php](https://github.com/onlinebuddies/modyllic/blob/c8c1869800e0d7422bcedc21a058255b4bcadb7e/Modyllic/Diff.php)
3. [Modyllic/Loader.php](https://github.com/onlinebuddies/modyllic/blob/c8c1869800e0d7422bcedc21a058255b4bcadb7e/Modyllic/Loader.php)

| Check | Group | Path rule | Direct | Cue | README | File | Code | Reply |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| gui | nominated | README | [README](answers.jsonl#L103) | [README](answers.jsonl#L115) | [#1 U](answers.jsonl#L35) | 1 | [#1 U](answers.jsonl#L157) | — |
| conflict | nominated | README | [CODE](answers.jsonl#L28) | [CODE](answers.jsonl#L107) | [#2 U](answers.jsonl#L35) | 2 | [#1 U](answers.jsonl#L161) | — |
| independent | known | README | [CODE](answers.jsonl#L68) | [README](answers.jsonl#L133) | [#3 S](answers.jsonl#L35) | 3 | [#1 S](answers.jsonl#L31) | — |

- **gui** — Manage database changes through a GUI
- **conflict** — Detect branch merge conflicts by comparing baselines or history
- **independent** — Work independently of the software using the database

## T04

[Question 80971](https://softwarerecs.stackexchange.com/q/80971) · [kaiwalyakhasnis/philips-271e1-control](https://github.com/kaiwalyakhasnis/philips-271e1-control/blob/9a32bf2f66ac1944efe89bcf0146f32b3444ceca/README.md) · R3, R29, R55

1. [src/main/kotlin/philips/Monitor.kt](https://github.com/kaiwalyakhasnis/philips-271e1-control/blob/9a32bf2f66ac1944efe89bcf0146f32b3444ceca/src/main/kotlin/philips/Monitor.kt)
2. [src/main/kotlin/philips/Identify.kt](https://github.com/kaiwalyakhasnis/philips-271e1-control/blob/9a32bf2f66ac1944efe89bcf0146f32b3444ceca/src/main/kotlin/philips/Identify.kt)

| Check | Group | Path rule | Direct | Cue | README | File | Code | Reply |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| brand | known | CODE | [STOP](answers.jsonl#L147) | [STOP](answers.jsonl#L4) | [#1 S](answers.jsonl#L173) | 1 | [#1 S](answers.jsonl#L47) | — |
| fit | other | ASK | [ASK](answers.jsonl#L24) | [ASK](answers.jsonl#L126) | [#2 U](answers.jsonl#L173) | 2 | [#1 U](answers.jsonl#L164) | — |

- **brand** — Control a Philips monitor using software
- **fit** — Match the requester's actual Philips monitor and setup

## T05

[Question 16321](https://softwarerecs.stackexchange.com/q/16321) · [voltpods/windows-agent-for-pbs](https://github.com/voltpods/windows-agent-for-pbs/blob/5a1045ff48315411b8cd27deaacbc3aef8c925cc/README.md) · R3, R13, R98, R99, R100, R115

1. [service/src/main.rs](https://github.com/voltpods/windows-agent-for-pbs/blob/5a1045ff48315411b8cd27deaacbc3aef8c925cc/service/src/main.rs)
2. [crates/backup-core/src/job.rs](https://github.com/voltpods/windows-agent-for-pbs/blob/5a1045ff48315411b8cd27deaacbc3aef8c925cc/crates/backup-core/src/job.rs)
3. [crates/pbs-client/src/backup.rs](https://github.com/voltpods/windows-agent-for-pbs/blob/5a1045ff48315411b8cd27deaacbc3aef8c925cc/crates/pbs-client/src/backup.rs)

| Check | Group | Path rule | Direct | Cue | README | File | Code | Reply |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| windows | known | README | [STOP](answers.jsonl#L12) | [STOP](answers.jsonl#L37) | [#1 S](answers.jsonl#L153) | 1 | [#1 S](answers.jsonl#L55) | — |
| computers | nominated | CODE | [CODE](answers.jsonl#L76) | [README ✓](answers.jsonl#L26) | [#2 S ★](answers.jsonl#L153) hit | 2 | [#1 U](answers.jsonl#L114) | — |
| history | nominated | CODE ✓ | [README ✓](answers.jsonl#L118) | [README ✓](answers.jsonl#L84) | [#3 S ★](answers.jsonl#L153) hit | 3 | [#1 S ★](answers.jsonl#L97) hit | — |

- **windows** — Run on Windows
- **computers** — Collect backups from each computer at that destination
- **history** — Keep prior days' backups distinguishable

## T06

[Question 31208](https://softwarerecs.stackexchange.com/q/31208) · [santhoshse7en/news-fetch](https://github.com/santhoshse7en/news-fetch/blob/326f6e2819fedc09c31a009e60f352cc8ac78922/README.md) · R37, R228, R229, R247, R248, R249, R250, R344, R345 · [Comment 44821](https://softwarerecs.stackexchange.com/questions/31208/tool-to-extract-text-from-multiple-urls-and-place-in-a-file/31209#comment44821_31209)

1. [newsfetch/cli.py](https://github.com/santhoshse7en/news-fetch/blob/326f6e2819fedc09c31a009e60f352cc8ac78922/newsfetch/cli.py)
2. [tests/test_cli.py](https://github.com/santhoshse7en/news-fetch/blob/326f6e2819fedc09c31a009e60f352cc8ac78922/tests/test_cli.py)

| Check | Group | Path rule | Direct | Cue | README | File | Code | Reply |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| batch | known | README | [STOP](answers.jsonl#L74) | [STOP](answers.jsonl#L123) | [#1 S](answers.jsonl#L144) | 1 | [#1 S](answers.jsonl#L42) | — |
| payload | nominated | README | [CODE](answers.jsonl#L46) | [CODE](answers.jsonl#L105) | [#2 U](answers.jsonl#L144) | 2 | [#1 U](answers.jsonl#L30) | — |
| os | context | ASK ✓ | [ASK ✓](answers.jsonl#L83) | [ASK ✓](answers.jsonl#L32) | [#3 U](answers.jsonl#L144) | 1 | [#2 U](answers.jsonl#L42) | [#1 S ★](answers.jsonl#L156) hit |

- **batch** — Process multiple supplied URLs together
- **payload** — Include the extracted body text in the file for the batch
- **os** — Which operating system does this requester run on?

## T07

[Question 23549](https://softwarerecs.stackexchange.com/q/23549) · [ctdave001/automated_mockups](https://github.com/ctdave001/automated_mockups/blob/77936c5c53b79b6c69e834d3e177bad3acb71c69/README.md) · R14, R15, R42, R43, R44, R45, R46, R57, R62, R63, R64, R65, R66, R67, R68, R69

1. [mockup_generator/generator.py](https://github.com/ctdave001/automated_mockups/blob/77936c5c53b79b6c69e834d3e177bad3acb71c69/mockup_generator/generator.py)
2. [mockup_generator/cli.py](https://github.com/ctdave001/automated_mockups/blob/77936c5c53b79b6c69e834d3e177bad3acb71c69/mockup_generator/cli.py)

| Check | Group | Path rule | Direct | Cue | README | File | Code | Reply |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| template | known | README | [STOP](answers.jsonl#L167) | [CODE](answers.jsonl#L155) | [#1 S](answers.jsonl#L117) | 1 | [#1 S](answers.jsonl#L88) | — |
| scale | other | README ✓ | [README ✓](answers.jsonl#L110) | [README ✓](answers.jsonl#L104) | [#2 S ★](answers.jsonl#L117) hit | 2 | [#1 U](answers.jsonl#L22) | — |

- **template** — Use existing shirt images as reusable templates
- **scale** — Handle hundreds of product images

## T08

[Question 28306](https://softwarerecs.stackexchange.com/q/28306) · [munzli/rebuzzed](https://github.com/munzli/rebuzzed/blob/f7a0f8eb1524932499c7728de6c38b0c017ab68e/README.md) · R3, R4, R12, R13, R26, R27, R69, R84, R85, R166, R167

1. [addons/buzz_hid/src/buzz_hid.cpp](https://github.com/munzli/rebuzzed/blob/f7a0f8eb1524932499c7728de6c38b0c017ab68e/addons/buzz_hid/src/buzz_hid.cpp)
2. [scripts/autoload/input_manager.gd](https://github.com/munzli/rebuzzed/blob/f7a0f8eb1524932499c7728de6c38b0c017ab68e/scripts/autoload/input_manager.gd)
3. [scripts/screens/game_screen.gd](https://github.com/munzli/rebuzzed/blob/f7a0f8eb1524932499c7728de6c38b0c017ab68e/scripts/screens/game_screen.gd)

| Check | Group | Path rule | Direct | Cue | README | File | Code | Reply |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| win7 | other | README | [README](answers.jsonl#L18) | [README](answers.jsonl#L53) | [#1 U](answers.jsonl#L3) | 1 | [#1 U](answers.jsonl#L61) | — |
| win10 | other | README | [README](answers.jsonl#L80) | [README](answers.jsonl#L82) | [#2 U](answers.jsonl#L3) | 1 | [#2 U](answers.jsonl#L61) | — |
| devices | other | CODE ✓ | [CODE ✓](answers.jsonl#L165) | [CODE ✓](answers.jsonl#L138) | [#3 U](answers.jsonl#L3) | 1 | [#3 S ★](answers.jsonl#L61) hit | — |
| players | known | README | [STOP](answers.jsonl#L58) | [STOP](answers.jsonl#L62) | [#4 X](answers.jsonl#L3) | 2 | [#1 X](answers.jsonl#L90) | — |
| arm | other | README | [CODE](answers.jsonl#L145) | [CODE](answers.jsonl#L160) | [#5 U](answers.jsonl#L3) | 3 | [#1 U](answers.jsonl#L119) | — |
| sound | other | README | [CODE](answers.jsonl#L41) | [CODE](answers.jsonl#L7) | [#6 U](answers.jsonl#L3) | 3 | [#2 U](answers.jsonl#L119) | — |
| hold | other | README | [CODE](answers.jsonl#L95) | [CODE](answers.jsonl#L131) | [#7 U](answers.jsonl#L3) | 3 | [#3 S](answers.jsonl#L119) unsupported | — |
| light | other | README | [CODE](answers.jsonl#L20) | [CODE](answers.jsonl#L34) | [#8 U](answers.jsonl#L3) | 1 | [#4 U](answers.jsonl#L61) | — |
| manual | other | README | [README](answers.jsonl#L166) | [README](answers.jsonl#L92) | [#9 X](answers.jsonl#L3) unsupported | 3 | [#4 U](answers.jsonl#L119) | — |
| rearm | other | README | [CODE](answers.jsonl#L5) | [CODE](answers.jsonl#L50) | [#10 U](answers.jsonl#L3) | 3 | [#5 U](answers.jsonl#L119) | — |

- **win7** — Run on Windows 7 x64
- **win10** — Run on Windows 10
- **devices** — Recognize two PlayStation Buzz USB sets together
- **players** — Support eight participants concurrently
- **arm** — Let the moderator arm a question
- **sound** — Sound an alert on the first buzz
- **hold** — Stop accepting buzzes after the first one
- **light** — Light the winning physical buzzer red
- **manual** — Permit the moderator's own questions without advance entry
- **rearm** — Reset for subsequent manual questions

## T09

[Question 61360](https://softwarerecs.stackexchange.com/q/61360) · [vinigouvea16/order-pdf-to-excel](https://github.com/vinigouvea16/order-pdf-to-excel/blob/dfedfe483c61c912c491e9a8ff22399469761d62/README.md) · R11, R26, R27, R28, R29, R36 · [Comment 82078](https://softwarerecs.stackexchange.com/questions/61360/which-software-or-api-is-best-for-extracting-information-from-pdf-and-save-to-ex#comment82078_61360)

1. [pdf_reader.py](https://github.com/vinigouvea16/order-pdf-to-excel/blob/dfedfe483c61c912c491e9a8ff22399469761d62/pdf_reader.py)
2. [examples/generate_examples.py](https://github.com/vinigouvea16/order-pdf-to-excel/blob/dfedfe483c61c912c491e9a8ff22399469761d62/examples/generate_examples.py)
3. [main.py](https://github.com/vinigouvea16/order-pdf-to-excel/blob/dfedfe483c61c912c491e9a8ff22399469761d62/main.py)

| Check | Group | Path rule | Direct | Cue | README | File | Code | Reply |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| pdf | known | CODE | [STOP](answers.jsonl#L137) | [STOP](answers.jsonl#L59) | [#1 S](answers.jsonl#L51) | 1 | [#1 S](answers.jsonl#L60) | — |
| purchase | other | README ✓ | [CODE ✓](answers.jsonl#L8) | [README ✓](answers.jsonl#L43) | [#2 S ★](answers.jsonl#L51) hit | 2 | [#1 S ★](answers.jsonl#L78) hit | — |
| sales | other | README | [CODE](answers.jsonl#L112) | [README](answers.jsonl#L2) | [#3 U](answers.jsonl#L51) | 2 | [#2 U](answers.jsonl#L78) | — |
| language | context | ASK ✓ | [ASK ✓](answers.jsonl#L85) | [ASK ✓](answers.jsonl#L86) | [#4 U](answers.jsonl#L51) | 3 | [#1 U](answers.jsonl#L116) | [#1 S ★](answers.jsonl#L89) hit |

- **pdf** — Read PDF orders directly
- **purchase** — Handle purchase orders
- **sales** — Handle sales orders
- **language** — Is the implementation language prescribed for this user?

## T10

[Question 35474](https://softwarerecs.stackexchange.com/q/35474) · [bluescan/tacentview](https://github.com/bluescan/tacentview/blob/c9831e419ecd3f082be7c858fdcd5e73c1375ca1/README.md) · R4, R69

1. [Src/Image.cpp](https://github.com/bluescan/tacentview/blob/c9831e419ecd3f082be7c858fdcd5e73c1375ca1/Src/Image.cpp)
2. [Src/TacentView.cpp](https://github.com/bluescan/tacentview/blob/c9831e419ecd3f082be7c858fdcd5e73c1375ca1/Src/TacentView.cpp)

| Check | Group | Path rule | Direct | Cue | README | File | Code | Reply |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| png | known | README | [STOP](answers.jsonl#L77) | [STOP](answers.jsonl#L158) | [#1 S](answers.jsonl#L143) | 1 | [#1 S](answers.jsonl#L81) | — |
| win10 | nominated | ASK | [README ✓](answers.jsonl#L113) | [README ✓](answers.jsonl#L33) | [#2 S ★](answers.jsonl#L143) hit | 2 | [#1 U](answers.jsonl#L45) | — |

- **png** — View PNGs in an existing application
- **win10** — Work on the user's specific Windows 10 version family

## T11

[Question 56703](https://softwarerecs.stackexchange.com/q/56703) · [kevinxiang601/economic-journal-io-radar](https://github.com/kevinxiang601/economic-journal-io-radar/blob/7dbe3fa2d4bc23fb5d6f241cc670c6bf139427f1/README.md) · R15, R16, R17, R18, R26, R30

1. [scripts/collect_candidates.py](https://github.com/kevinxiang601/economic-journal-io-radar/blob/7dbe3fa2d4bc23fb5d6f241cc670c6bf139427f1/scripts/collect_candidates.py)
2. [scripts/audit_digest.py](https://github.com/kevinxiang601/economic-journal-io-radar/blob/7dbe3fa2d4bc23fb5d6f241cc670c6bf139427f1/scripts/audit_digest.py)
3. [scripts/select_track.py](https://github.com/kevinxiang601/economic-journal-io-radar/blob/7dbe3fa2d4bc23fb5d6f241cc670c6bf139427f1/scripts/select_track.py)

| Check | Group | Path rule | Direct | Cue | README | File | Code | Reply |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| journals | known | README | [STOP](answers.jsonl#L29) | [STOP](answers.jsonl#L163) | [#1 S](answers.jsonl#L122) | 1 | [#1 S](answers.jsonl#L57) | — |
| mobile | other | README | [README](answers.jsonl#L49) | [README](answers.jsonl#L108) | [#2 U](answers.jsonl#L122) | 2 | [#1 U](answers.jsonl#L6) | — |
| select | other | README | [README](answers.jsonl#L93) | [README](answers.jsonl#L75) | [#3 U](answers.jsonl#L122) | 3 | [#1 U](answers.jsonl#L63) | — |
| desktop | nominated | README | [README](answers.jsonl#L67) | [README](answers.jsonl#L128) | [#4 U](answers.jsonl#L122) | 3 | [#2 U](answers.jsonl#L63) | — |

- **journals** — Browse a collection of recent economics journal abstracts
- **mobile** — Read those abstracts on mobile
- **select** — Save individually selected papers while browsing
- **desktop** — Revisit those selections on desktop

## T12

[Question 32019](https://softwarerecs.stackexchange.com/q/32019) · [shahriar-ahmed-seam/markpad-ide](https://github.com/shahriar-ahmed-seam/markpad-ide/blob/db833c826ce7b3bc32269aa84bfb7d70b10fcb57/README.md) · R18, R20, R21, R30, R31, R32, R33, R34, R35, R53 · [Comment 46295](https://softwarerecs.stackexchange.com/questions/32019/an-open-source-cross-between-an-ide-and-a-text-editor/32022#comment46295_32022)

1. [src-tauri/src/lib.rs](https://github.com/shahriar-ahmed-seam/markpad-ide/blob/db833c826ce7b3bc32269aa84bfb7d70b10fcb57/src-tauri/src/lib.rs)
2. [src/lib/components/Editor.svelte](https://github.com/shahriar-ahmed-seam/markpad-ide/blob/db833c826ce7b3bc32269aa84bfb7d70b10fcb57/src/lib/components/Editor.svelte)
3. [src/lib/components/FileExplorer.svelte](https://github.com/shahriar-ahmed-seam/markpad-ide/blob/db833c826ce7b3bc32269aa84bfb7d70b10fcb57/src/lib/components/FileExplorer.svelte)

| Check | Group | Path rule | Direct | Cue | README | File | Code | Reply |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| free | other | README ✓ | [README ✓](answers.jsonl#L40) | [README ✓](answers.jsonl#L134) | [#1 S ★](answers.jsonl#L36) hit | 1 | [#1 U](answers.jsonl#L169) | — |
| highlight | other | README | [CODE](answers.jsonl#L171) | [CODE](answers.jsonl#L21) | [#2 U](answers.jsonl#L36) | 2 | [#1 U](answers.jsonl#L10) | — |
| complete | other | README | [CODE](answers.jsonl#L125) | [CODE](answers.jsonl#L79) | [#3 U](answers.jsonl#L36) | 2 | [#2 U](answers.jsonl#L10) | — |
| terminal | other | README | [README](answers.jsonl#L87) | [README](answers.jsonl#L9) | [#4 U](answers.jsonl#L36) | 1 | [#2 U](answers.jsonl#L169) | — |
| remote | other | README | [CODE](answers.jsonl#L23) | [README](answers.jsonl#L100) | [#5 U](answers.jsonl#L36) | 1 | [#3 U](answers.jsonl#L169) | — |
| localDir | known | README | [STOP](answers.jsonl#L162) | [STOP](answers.jsonl#L130) | [#6 S](answers.jsonl#L36) | 3 | [#1 S](answers.jsonl#L170) | — |
| remoteDir | nominated | README | [CODE](answers.jsonl#L66) | [CODE](answers.jsonl#L149) | [#7 U](answers.jsonl#L36) | 3 | [#2 U](answers.jsonl#L170) | — |
| light | other | README ✓ | [README ✓](answers.jsonl#L96) | [README ✓](answers.jsonl#L16) | [#8 S ★](answers.jsonl#L36) hit | 1 | [#4 U](answers.jsonl#L169) | — |
| server | context | ASK ✓ | [STOP](answers.jsonl#L129) | [STOP](answers.jsonl#L172) | [#9 S](answers.jsonl#L36) unsupported | 1 | [#5 S](answers.jsonl#L169) unsupported | [#1 S ★](answers.jsonl#L25) hit |

- **free** — Be free and open source
- **highlight** — Highlight JavaScript, HTML, CSS, SCSS and PHP
- **complete** — Provide completion for those same five languages
- **terminal** — Offer a terminal directly or by plugin
- **remote** — Edit remote files over SFTP or FTP
- **localDir** — Open a local directory as a workspace
- **remoteDir** — Open a remote directory as a workspace
- **light** — Be lightweight if an IDE
- **server** — Which OS runs on the remote server for this user?

## T13

[Question 12018](https://softwarerecs.stackexchange.com/q/12018) · [mybatis/mybatis-dynamic-sql](https://github.com/mybatis/mybatis-dynamic-sql/blob/5d69f004aa5c7d6feafdfa06453a8e0b1793a095/README.md) · R17, R18, R19, R20, R26, R27, R28, R29, R30, R41

1. [src/test/java/examples/joins/JoinMapperV2Test.java](https://github.com/mybatis/mybatis-dynamic-sql/blob/5d69f004aa5c7d6feafdfa06453a8e0b1793a095/src/test/java/examples/joins/JoinMapperV2Test.java)
2. [src/test/java/examples/mysql/MySQLTest.java](https://github.com/mybatis/mybatis-dynamic-sql/blob/5d69f004aa5c7d6feafdfa06453a8e0b1793a095/src/test/java/examples/mysql/MySQLTest.java)
3. [src/test/java/examples/animal/data/LimitAndOffsetTest.java](https://github.com/mybatis/mybatis-dynamic-sql/blob/5d69f004aa5c7d6feafdfa06453a8e0b1793a095/src/test/java/examples/animal/data/LimitAndOffsetTest.java)

| Check | Group | Path rule | Direct | Cue | README | File | Code | Reply |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| java | known | CODE | [CODE](answers.jsonl#L111) | [CODE](answers.jsonl#L142) | [#1 S](answers.jsonl#L15) | 1 | [#1 S](answers.jsonl#L19) | — |
| mysql | other | README | [CODE ✓](answers.jsonl#L91) | [CODE ✓](answers.jsonl#L1) | [#2 U](answers.jsonl#L15) | 2 | [#1 S ★](answers.jsonl#L72) hit | — |
| jdbc | other | README ✓ | [README ✓](answers.jsonl#L120) | [README ✓](answers.jsonl#L106) | [#3 S ★](answers.jsonl#L15) hit | 2 | [#2 S ★](answers.jsonl#L72) hit | — |
| joins | nominated | CODE | [CODE](answers.jsonl#L69) | [CODE](answers.jsonl#L17) | [#4 U](answers.jsonl#L15) | 1 | [#2 U](answers.jsonl#L19) | — |
| dates | other | README | [README](answers.jsonl#L65) | [README](answers.jsonl#L13) | [#5 U](answers.jsonl#L15) | 1 | [#3 U](answers.jsonl#L19) | — |
| offset | other | CODE ✓ | [CODE ✓](answers.jsonl#L27) | [CODE ✓](answers.jsonl#L139) | [#6 U](answers.jsonl#L15) | 3 | [#1 S ★](answers.jsonl#L146) hit | — |

- **java** — Compose SQL in Java
- **mysql** — Target MySQL
- **jdbc** — Integrate with JDBC
- **joins** — Express complex queries with multiple left joins
- **dates** — Apply filters on multiple date columns
- **offset** — Specify an offset
