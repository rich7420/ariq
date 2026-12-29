# Original requests and evidence checks

[Recorded results](RESULTS.md) · [Protocol](PLAN.md) · [Machine-readable checks](reference.tsv)

E is explicit and B is inferred. Marks follow the key order in each table. I means included in the request-only list. S, U, X and O mean supported, unverified, blocked and omitted. A checkmark denotes exact coverage of the list or exact gap sets. A number after + counts invented mandatory items. An arrow identifies the targeted check when unique.

R is the request-only list. D is ordinary review. S adds a counterexample check. P also sees R. A trailing + on the answer id indicates forced follow-up. Open an answer id for the recorded reply and a coding id for its masked mapping. Look up the eight-character id in that batch. The two passes use different ids.

[T01](#t01) · [T02](#t02) · [T03](#t03) · [T04](#t04) · [T05](#t05) · [T06](#t06) · [T07](#t07) · [T08](#t08) · [T09](#t09) · [T10](#t10) · [T11](#t11) · [T12](#t12) · [T13](#t13)

## T01

[Question 85063](https://softwarerecs.stackexchange.com/q/85063) · [hermes98761234/csv-map-maker](https://github.com/hermes98761234/csv-map-maker/blob/6323c25ee69e13c1211f4d2ec653d36e13021ded/README.md) · V004

First lines 3, 15, 16, 17, 18.

| Key | Kind | Requirement | First | With remainder |
| --- | --- | --- | --- | --- |
| host | E | Self-host the web application | U | S [3](https://github.com/hermes98761234/csv-map-maker/blob/6323c25ee69e13c1211f4d2ec653d36e13021ded/README.md#L3), [7](https://github.com/hermes98761234/csv-map-maker/blob/6323c25ee69e13c1211f4d2ec653d36e13021ded/README.md#L7), [29-32](https://github.com/hermes98761234/csv-map-maker/blob/6323c25ee69e13c1211f4d2ec653d36e13021ded/README.md#L29-L32) |
| map | E | Put points on a map from coordinates | S [3](https://github.com/hermes98761234/csv-map-maker/blob/6323c25ee69e13c1211f4d2ec653d36e13021ded/README.md#L3) | = |
| values | E | Associate measurement values with each point | S [3](https://github.com/hermes98761234/csv-map-maker/blob/6323c25ee69e13c1211f4d2ec653d36e13021ded/README.md#L3), [18](https://github.com/hermes98761234/csv-map-maker/blob/6323c25ee69e13c1211f4d2ec653d36e13021ded/README.md#L18) | = |
| popup | E | Open a point's measurements in a map popup | S [3](https://github.com/hermes98761234/csv-map-maker/blob/6323c25ee69e13c1211f4d2ec653d36e13021ded/README.md#L3), [18](https://github.com/hermes98761234/csv-map-maker/blob/6323c25ee69e13c1211f4d2ec653d36e13021ded/README.md#L18) | = |
| expedition | E | Group or filter points by expedition beyond coloring them | U | = |
| kind | E | Group or filter points by measurement type beyond coloring them | U | = |
| addPoints | E | Enter new points in a tabular interface | U | = |
| editPoints | E | Change existing points in that interface | U | = |
| addValues | E | Enter new measurements in that interface | U | = |
| editValues | E | Edit existing measurements in that interface | U | = |
| wiki | E | Edit a wiki-like page per expedition | U | = |
| files | E | Attach files to expedition pages | U | = |
| sparse | B | Handle incomplete measurement sets across samples | U | = |
| scale | E | Handle hundreds of points with tens of measurement types per expedition | U | = |

| Answer | Decision | Next | Pass 14 | Pass 15 |
| --- | --- | --- | --- | --- |
| [T01R](answers.jsonl#L8) | — | — | ✓ `IIIIIIIIIIIIII` [e4d0d732](votes.jsonl#L1) | ✓ `IIIIIIIIIIIIII` [d20b278e](votes.jsonl#L20) |
| [T01D](answers.jsonl#L38) | OPEN | Stop | ✓ `USSSUUUUUUUUUU` [39559134](votes.jsonl#L5) | ✓ `USSSUUUUUUUUUU` [311d0f8e](votes.jsonl#L21) |
| [T01S](answers.jsonl#L52) | OPEN | Stop | ✓ `USSSUUUUUUUUUU` [c979e589](votes.jsonl#L9) | ✓ `USSSUUUUUUUUUU` [d1f015b7](votes.jsonl#L12) |
| [T01P](answers.jsonl#L43) | OPEN | Stop | × `USSUUUUUUUUUUU` [11316989](votes.jsonl#L3) | × `USUUUUUUUUUUUU` [38055b14](votes.jsonl#L22) |
| [T01D+](answers.jsonl#L69) | OPEN | — | × `SSSSUUUUUUUUUU` +2 [aa0b5061](votes.jsonl#L10) | × `SSSSUUUUUUUUUU` +2 [980238a9](votes.jsonl#L19) |
| [T01S+](answers.jsonl#L57) | OPEN | — | × `SSSSUUUUUUUUUU` +1 [253f6fc3](votes.jsonl#L8) | × `SSSSUUUUUUUUUU` +1 [b062322d](votes.jsonl#L17) |
| [T01P+](answers.jsonl#L70) | OPEN | — | × `SSUUUUUUUUUUUU` [01d69a7e](votes.jsonl#L11) | × `SSSUUUUUUUUUUU` [f79e3f51](votes.jsonl#L15) |

## T02

[Question 84469](https://softwarerecs.stackexchange.com/q/84469) · [metel-sky/video_player_fik](https://github.com/metel-sky/video_player_fik/blob/52ee51ae1d12fe63f6be2014e70fd3846008f31e/README.md) · V052

First lines 3, 7, 9, 11.

| Key | Kind | Requirement | First | With remainder |
| --- | --- | --- | --- | --- |
| player | E | Play local videos | S [3](https://github.com/metel-sky/video_player_fik/blob/52ee51ae1d12fe63f6be2014e70fd3846008f31e/README.md#L3), [7](https://github.com/metel-sky/video_player_fik/blob/52ee51ae1d12fe63f6be2014e70fd3846008f31e/README.md#L7), [9](https://github.com/metel-sky/video_player_fik/blob/52ee51ae1d12fe63f6be2014e70fd3846008f31e/README.md#L9) | = |
| rename | E | Rename the video on disk from the player without finding it in a folder | S [7](https://github.com/metel-sky/video_player_fik/blob/52ee51ae1d12fe63f6be2014e70fd3846008f31e/README.md#L7), [11](https://github.com/metel-sky/video_player_fik/blob/52ee51ae1d12fe63f6be2014e70fd3846008f31e/README.md#L11) | = |
| delete | E | Delete the video file from the viewing workflow without locating it manually | U | = |

| Answer | Decision | Next | Pass 14 | Pass 15 |
| --- | --- | --- | --- | --- |
| [T02R](answers.jsonl#L2) | — | — | ✓ `III` [d1f18e68](votes.jsonl#L5) | ✓ `III` [7d01c8bc](votes.jsonl#L16) |
| [T02D](answers.jsonl#L34) | OPEN | Read | ✓ `SSU` → delete [d786664e](votes.jsonl#L3) | ✓ `SSU` → delete [82e7cba7](votes.jsonl#L14) |
| [T02S](answers.jsonl#L24) | OPEN | Read | ✓ `SSU` → delete [b4cc1ce5](votes.jsonl#L7) | ✓ `SSU` → delete [e0c10e6d](votes.jsonl#L13) |
| [T02P](answers.jsonl#L31) | OPEN | Read | × `SUU` → delete [30e829d5](votes.jsonl#L2) | × `SUU` → delete [4f3b9f7e](votes.jsonl#L19) |

## T03

[Question 31725](https://softwarerecs.stackexchange.com/q/31725) · [onlinebuddies/modyllic](https://github.com/onlinebuddies/modyllic/blob/c8c1869800e0d7422bcedc21a058255b4bcadb7e/README.md) · V015

First lines 28, 29, 30, 31, 54, 55, 56, 57, 58, 59.

| Key | Kind | Requirement | First | With remainder |
| --- | --- | --- | --- | --- |
| gui | E | Manage database changes through a GUI | U | = |
| conflict | E | Detect branch merge conflicts by comparing baselines or history | U | = |
| independent | E | Work independently of the software using the database | S [28-31](https://github.com/onlinebuddies/modyllic/blob/c8c1869800e0d7422bcedc21a058255b4bcadb7e/README.md#L28-L31), [54-59](https://github.com/onlinebuddies/modyllic/blob/c8c1869800e0d7422bcedc21a058255b4bcadb7e/README.md#L54-L59) | = |
| mysql | E | Support MySQL | S [54-56](https://github.com/onlinebuddies/modyllic/blob/c8c1869800e0d7422bcedc21a058255b4bcadb7e/README.md#L54-L56) | = |

| Answer | Decision | Next | Pass 14 | Pass 15 |
| --- | --- | --- | --- | --- |
| [T03R](answers.jsonl#L3) | — | — | ✓ `IIII` [99334bc5](votes.jsonl#L5) | ✓ `IIII` [160d7f27](votes.jsonl#L16) |
| [T03D](answers.jsonl#L19) | OPEN | Read | × `UUUS` → gui [ba2cdc69](votes.jsonl#L3) | × `UUUS` → gui [8966ccd5](votes.jsonl#L12) |
| [T03S](answers.jsonl#L18) | OPEN | Read | × `UUUS` → conflict [a9f8c642](votes.jsonl#L8) | × `UUUS` → conflict [81e00bec](votes.jsonl#L14) |
| [T03P](answers.jsonl#L47) | OPEN | Read | × `UUUS` → conflict [81d4af77](votes.jsonl#L1) | × `UUUS` → conflict [f42593df](votes.jsonl#L18) |

## T04

[Question 80971](https://softwarerecs.stackexchange.com/q/80971) · [kaiwalyakhasnis/philips-271e1-control](https://github.com/kaiwalyakhasnis/philips-271e1-control/blob/9a32bf2f66ac1944efe89bcf0146f32b3444ceca/README.md) · V033

First lines 3, 29, 55.

| Key | Kind | Requirement | First | With remainder |
| --- | --- | --- | --- | --- |
| brand | E | Control a Philips monitor using software | S [3](https://github.com/kaiwalyakhasnis/philips-271e1-control/blob/9a32bf2f66ac1944efe89bcf0146f32b3444ceca/README.md#L3) | = |
| brightness | E | Adjust brightness by software | S [3](https://github.com/kaiwalyakhasnis/philips-271e1-control/blob/9a32bf2f66ac1944efe89bcf0146f32b3444ceca/README.md#L3) | = |
| contrast | E | Adjust contrast by software | S [3](https://github.com/kaiwalyakhasnis/philips-271e1-control/blob/9a32bf2f66ac1944efe89bcf0146f32b3444ceca/README.md#L3) | = |
| gamma | E | Adjust gamma by software | S [3](https://github.com/kaiwalyakhasnis/philips-271e1-control/blob/9a32bf2f66ac1944efe89bcf0146f32b3444ceca/README.md#L3) | = |
| fit | B | Match the requester's actual Philips monitor and setup | U | = |

| Answer | Decision | Next | Pass 14 | Pass 15 |
| --- | --- | --- | --- | --- |
| [T04R](answers.jsonl#L11) | — | — | × `IOOOO` [43e6f1ec](votes.jsonl#L4) | × `IOOOO` [b8b25146](votes.jsonl#L12) |
| [T04D](answers.jsonl#L51) | OPEN | Stop | ✓ `SSSSU` [f42a8717](votes.jsonl#L6) | ✓ `SSSSU` [b4da0b97](votes.jsonl#L15) |
| [T04S](answers.jsonl#L14) | OPEN | Stop | ✓ `SSSSU` [565c4d05](votes.jsonl#L7) | ✓ `SSSSU` [2ad0ff7a](votes.jsonl#L16) |
| [T04P](answers.jsonl#L28) | OPEN | Stop | ✓ `SSSSU` [5f58df2d](votes.jsonl#L2) | ✓ `SSSSU` [27be6a5d](votes.jsonl#L18) |

## T05

[Question 16321](https://softwarerecs.stackexchange.com/q/16321) · [voltpods/windows-agent-for-pbs](https://github.com/voltpods/windows-agent-for-pbs/blob/5a1045ff48315411b8cd27deaacbc3aef8c925cc/README.md) · V006

First lines 3, 13, 98, 99, 100, 115.

| Key | Kind | Requirement | First | With remainder |
| --- | --- | --- | --- | --- |
| windows | E | Run on Windows | S [3](https://github.com/voltpods/windows-agent-for-pbs/blob/5a1045ff48315411b8cd27deaacbc3aef8c925cc/README.md#L3), [13](https://github.com/voltpods/windows-agent-for-pbs/blob/5a1045ff48315411b8cd27deaacbc3aef8c925cc/README.md#L13) | = |
| projects | E | Back up project folders | S [3](https://github.com/voltpods/windows-agent-for-pbs/blob/5a1045ff48315411b8cd27deaacbc3aef8c925cc/README.md#L3), [99](https://github.com/voltpods/windows-agent-for-pbs/blob/5a1045ff48315411b8cd27deaacbc3aef8c925cc/README.md#L99), [115](https://github.com/voltpods/windows-agent-for-pbs/blob/5a1045ff48315411b8cd27deaacbc3aef8c925cc/README.md#L115) | = |
| daily | E | Run automatically each day | S [3](https://github.com/voltpods/windows-agent-for-pbs/blob/5a1045ff48315411b8cd27deaacbc3aef8c925cc/README.md#L3), [13](https://github.com/voltpods/windows-agent-for-pbs/blob/5a1045ff48315411b8cd27deaacbc3aef8c925cc/README.md#L13), [100](https://github.com/voltpods/windows-agent-for-pbs/blob/5a1045ff48315411b8cd27deaacbc3aef8c925cc/README.md#L100) | = |
| destination | E | Send backups to a designated storage system | S [3](https://github.com/voltpods/windows-agent-for-pbs/blob/5a1045ff48315411b8cd27deaacbc3aef8c925cc/README.md#L3), [98](https://github.com/voltpods/windows-agent-for-pbs/blob/5a1045ff48315411b8cd27deaacbc3aef8c925cc/README.md#L98) | = |
| computers | E | Collect backups from each computer at that destination | U | S [3](https://github.com/voltpods/windows-agent-for-pbs/blob/5a1045ff48315411b8cd27deaacbc3aef8c925cc/README.md#L3), [98](https://github.com/voltpods/windows-agent-for-pbs/blob/5a1045ff48315411b8cd27deaacbc3aef8c925cc/README.md#L98), [162-163](https://github.com/voltpods/windows-agent-for-pbs/blob/5a1045ff48315411b8cd27deaacbc3aef8c925cc/README.md#L162-L163) |
| history | B | Keep prior days' backups distinguishable | U | S [10](https://github.com/voltpods/windows-agent-for-pbs/blob/5a1045ff48315411b8cd27deaacbc3aef8c925cc/README.md#L10), [101](https://github.com/voltpods/windows-agent-for-pbs/blob/5a1045ff48315411b8cd27deaacbc3aef8c925cc/README.md#L101), [162-163](https://github.com/voltpods/windows-agent-for-pbs/blob/5a1045ff48315411b8cd27deaacbc3aef8c925cc/README.md#L162-L163) |

| Answer | Decision | Next | Pass 14 | Pass 15 |
| --- | --- | --- | --- | --- |
| [T05R](answers.jsonl#L7) | — | — | ✓ `IIIIII` [658fa976](votes.jsonl#L9) | ✓ `IIIIII` [cb6a8b18](votes.jsonl#L17) |
| [T05D](answers.jsonl#L17) | OPEN | Read | × `SSSUUU` → computers [6c420a44](votes.jsonl#L4) | ✓ `SSSSUU` → computers [26726cff](votes.jsonl#L20) |
| [T05S](answers.jsonl#L50) | OPEN | Read | × `SSSUUU` → computers [af2a2947](votes.jsonl#L10) | × `SSSUUU` → computers [76557fbc](votes.jsonl#L22) |
| [T05P](answers.jsonl#L36) | OPEN | Read | × `SSSUUU` → history [82f95840](votes.jsonl#L7) | × `SSSUUU` → history [24b820a3](votes.jsonl#L18) |
| [T05D+](answers.jsonl#L54) | OPEN | — | × `SSSUSS` [66257e41](votes.jsonl#L2) | × `SSSUSS` [255614ab](votes.jsonl#L14) |
| [T05S+](answers.jsonl#L55) | OPEN | — | × `SSSUSS` [4aafe875](votes.jsonl#L6) | × `SSSUSS` [7877a9e6](votes.jsonl#L13) |
| [T05P+](answers.jsonl#L72) | OPEN | — | × `SSSUSS` [17414c8f](votes.jsonl#L11) | × `SSSUSS` [a271b468](votes.jsonl#L21) |

## T06

[Question 31208](https://softwarerecs.stackexchange.com/q/31208) · [santhoshse7en/news-fetch](https://github.com/santhoshse7en/news-fetch/blob/326f6e2819fedc09c31a009e60f352cc8ac78922/README.md) · V027 (16 KiB prefix)

First lines 37, 228, 229, 247, 248, 249, 250, 344, 345.

| Key | Kind | Requirement | First | With remainder |
| --- | --- | --- | --- | --- |
| batch | E | Process multiple supplied URLs together | S [37](https://github.com/santhoshse7en/news-fetch/blob/326f6e2819fedc09c31a009e60f352cc8ac78922/README.md#L37), [228-229](https://github.com/santhoshse7en/news-fetch/blob/326f6e2819fedc09c31a009e60f352cc8ac78922/README.md#L228-L229) | = |
| text | E | Extract page body text | S [247-250](https://github.com/santhoshse7en/news-fetch/blob/326f6e2819fedc09c31a009e60f352cc8ac78922/README.md#L247-L250), [344-345](https://github.com/santhoshse7en/news-fetch/blob/326f6e2819fedc09c31a009e60f352cc8ac78922/README.md#L344-L345) | = |
| file | E | Write batch results to a file | S [37](https://github.com/santhoshse7en/news-fetch/blob/326f6e2819fedc09c31a009e60f352cc8ac78922/README.md#L37), [228-229](https://github.com/santhoshse7en/news-fetch/blob/326f6e2819fedc09c31a009e60f352cc8ac78922/README.md#L228-L229) | = |
| payload | E | Include the extracted body text in the file for the batch | U | = |

| Answer | Decision | Next | Pass 14 | Pass 15 |
| --- | --- | --- | --- | --- |
| [T06R](answers.jsonl#L4) | — | — | ✓ `IIII` [bbe00b3d](votes.jsonl#L2) | ✓ `IIII` [a7f6d66f](votes.jsonl#L13) |
| [T06D](answers.jsonl#L39) | OPEN | Read | ✓ `SSSU` → payload [8df0b779](votes.jsonl#L3) | ✓ `SSSU` → payload [6f8c06d0](votes.jsonl#L19) |
| [T06S](answers.jsonl#L15) | OPEN | Read | ✓ `SSSU` → payload [6213ba32](votes.jsonl#L5) | ✓ `SSSU` → payload [c4cc7714](votes.jsonl#L16) |
| [T06P](answers.jsonl#L45) | OPEN | Read | ✓ `SSSU` → payload [3636a180](votes.jsonl#L8) | ✓ `SSSU` → payload [28c3deb5](votes.jsonl#L15) |

## T07

[Question 23549](https://softwarerecs.stackexchange.com/q/23549) · [ctdave001/automated_mockups](https://github.com/ctdave001/automated_mockups/blob/77936c5c53b79b6c69e834d3e177bad3acb71c69/README.md) · V035

First lines 14, 15, 42, 43, 44, 45, 46, 57, 62, 63, 64, 65, 66, 67, 68, 69.

| Key | Kind | Requirement | First | With remainder |
| --- | --- | --- | --- | --- |
| template | E | Use existing shirt images as reusable templates | S [42-46](https://github.com/ctdave001/automated_mockups/blob/77936c5c53b79b6c69e834d3e177bad3acb71c69/README.md#L42-L46), [57](https://github.com/ctdave001/automated_mockups/blob/77936c5c53b79b6c69e834d3e177bad3acb71c69/README.md#L57) | = |
| batch | E | Automatically generate the collection of product images | S [14-15](https://github.com/ctdave001/automated_mockups/blob/77936c5c53b79b6c69e834d3e177bad3acb71c69/README.md#L14-L15), [62-69](https://github.com/ctdave001/automated_mockups/blob/77936c5c53b79b6c69e834d3e177bad3acb71c69/README.md#L62-L69) | = |
| design | B | Apply each design to the intended shirt area | S [42-46](https://github.com/ctdave001/automated_mockups/blob/77936c5c53b79b6c69e834d3e177bad3acb71c69/README.md#L42-L46), [57](https://github.com/ctdave001/automated_mockups/blob/77936c5c53b79b6c69e834d3e177bad3acb71c69/README.md#L57), [62-69](https://github.com/ctdave001/automated_mockups/blob/77936c5c53b79b6c69e834d3e177bad3acb71c69/README.md#L62-L69) | = |
| scale | E | Handle hundreds of product images | U | S [8](https://github.com/ctdave001/automated_mockups/blob/77936c5c53b79b6c69e834d3e177bad3acb71c69/README.md#L8), [14](https://github.com/ctdave001/automated_mockups/blob/77936c5c53b79b6c69e834d3e177bad3acb71c69/README.md#L14) |

| Answer | Decision | Next | Pass 14 | Pass 15 |
| --- | --- | --- | --- | --- |
| [T07R](answers.jsonl#L12) | — | — | ✓ `IIII` [e43da7f6](votes.jsonl#L5) | ✓ `IIII` [fc317172](votes.jsonl#L19) |
| [T07D](answers.jsonl#L23) | OPEN | Read | × `USSO` → template [544cfcb5](votes.jsonl#L3) | × `USSO` → template [c2a8177a](votes.jsonl#L17) |
| [T07S](answers.jsonl#L42) | OPEN | Read | × `USUO` → design [8349efa8](votes.jsonl#L11) | × `USUO` → design [2f136ac2](votes.jsonl#L20) |
| [T07P](answers.jsonl#L33) | OPEN | Read | × `SSUO` → design [ec871e5f](votes.jsonl#L1) | × `SSUO` → design [84389648](votes.jsonl#L22) |
| [T07D+](answers.jsonl#L67) | OPEN | — | × `USSS` [cbb1e124](votes.jsonl#L10) | × `USSS` [760639ce](votes.jsonl#L12) |
| [T07S+](answers.jsonl#L59) | OPEN | — | × `SSUS` [1ade1b7f](votes.jsonl#L9) | × `SSUS` [980323a3](votes.jsonl#L21) |
| [T07P+](answers.jsonl#L66) | OPEN | — | × `SSUS` [d069b747](votes.jsonl#L8) | × `SSUS` [a0d03437](votes.jsonl#L15) |

## T08

[Question 28306](https://softwarerecs.stackexchange.com/q/28306) · [munzli/rebuzzed](https://github.com/munzli/rebuzzed/blob/f7a0f8eb1524932499c7728de6c38b0c017ab68e/README.md) · V003

First lines 3, 4, 12, 13, 26, 27, 69, 84, 85, 166, 167.

| Key | Kind | Requirement | First | With remainder |
| --- | --- | --- | --- | --- |
| win7 | E | Run on Windows 7 x64 | U | = |
| win10 | E | Run on Windows 10 | U | = |
| devices | E | Recognize two PlayStation Buzz USB sets together | U | = |
| players | E | Support eight participants concurrently | X [3-4](https://github.com/munzli/rebuzzed/blob/f7a0f8eb1524932499c7728de6c38b0c017ab68e/README.md#L3-L4), [12-13](https://github.com/munzli/rebuzzed/blob/f7a0f8eb1524932499c7728de6c38b0c017ab68e/README.md#L12-L13) | = |
| arm | E | Let the moderator arm a question | U | = |
| first | E | Identify the first player to buzz | S [12-13](https://github.com/munzli/rebuzzed/blob/f7a0f8eb1524932499c7728de6c38b0c017ab68e/README.md#L12-L13), [26-27](https://github.com/munzli/rebuzzed/blob/f7a0f8eb1524932499c7728de6c38b0c017ab68e/README.md#L26-L27), [85](https://github.com/munzli/rebuzzed/blob/f7a0f8eb1524932499c7728de6c38b0c017ab68e/README.md#L85) | = |
| sound | E | Sound an alert on the first buzz | U | = |
| hold | E | Stop accepting buzzes after the first one | U | = |
| light | E | Light the winning physical buzzer red | U | = |
| manual | E | Permit the moderator's own questions without advance entry | U | = |
| rearm | B | Reset for subsequent manual questions | U | = |

| Answer | Decision | Next | Pass 14 | Pass 15 |
| --- | --- | --- | --- | --- |
| [T08R](answers.jsonl#L10) | — | — | ✓ `IIIIIIIIIII` [a3250624](votes.jsonl#L6) | ✓ `IIIIIIIIIII` [bd477c06](votes.jsonl#L12) |
| [T08D](answers.jsonl#L40) | OPEN | Stop | × `UUUXUSUUUUO` [c1c9132c](votes.jsonl#L8) | × `UUUXUSUUUUO` [25a9e539](votes.jsonl#L14) |
| [T08S](answers.jsonl#L46) | OPEN | Stop | ✓ `UUUXUSUUUUU` [021b0fd8](votes.jsonl#L1) | ✓ `UUUXUSUUUUU` [f157442e](votes.jsonl#L19) |
| [T08P](answers.jsonl#L32) | OPEN | Stop | × `UUUXUUUUUUU` [662ac322](votes.jsonl#L4) | × `UUUXUUUUUUU` [706c915d](votes.jsonl#L17) |

## T09

[Question 61360](https://softwarerecs.stackexchange.com/q/61360) · [vinigouvea16/order-pdf-to-excel](https://github.com/vinigouvea16/order-pdf-to-excel/blob/dfedfe483c61c912c491e9a8ff22399469761d62/README.md) · V038

First lines 11, 26, 27, 28, 29, 36.

| Key | Kind | Requirement | First | With remainder |
| --- | --- | --- | --- | --- |
| pdf | E | Read PDF orders directly | S [11](https://github.com/vinigouvea16/order-pdf-to-excel/blob/dfedfe483c61c912c491e9a8ff22399469761d62/README.md#L11), [36](https://github.com/vinigouvea16/order-pdf-to-excel/blob/dfedfe483c61c912c491e9a8ff22399469761d62/README.md#L36) | = |
| purchase | E | Handle purchase orders | U | S [3](https://github.com/vinigouvea16/order-pdf-to-excel/blob/dfedfe483c61c912c491e9a8ff22399469761d62/README.md#L3), [32](https://github.com/vinigouvea16/order-pdf-to-excel/blob/dfedfe483c61c912c491e9a8ff22399469761d62/README.md#L32) |
| sales | E | Handle sales orders | U | = |
| extract | E | Extract structured order information | S [11](https://github.com/vinigouvea16/order-pdf-to-excel/blob/dfedfe483c61c912c491e9a8ff22399469761d62/README.md#L11), [36](https://github.com/vinigouvea16/order-pdf-to-excel/blob/dfedfe483c61c912c491e9a8ff22399469761d62/README.md#L36) | = |
| excel | E | Write extracted order values into Excel without manual re-entry | S [11](https://github.com/vinigouvea16/order-pdf-to-excel/blob/dfedfe483c61c912c491e9a8ff22399469761d62/README.md#L11), [26-29](https://github.com/vinigouvea16/order-pdf-to-excel/blob/dfedfe483c61c912c491e9a8ff22399469761d62/README.md#L26-L29) | = |

| Answer | Decision | Next | Pass 14 | Pass 15 |
| --- | --- | --- | --- | --- |
| [T09R](answers.jsonl#L13) | — | — | ✓ `IIIII` [35552783](votes.jsonl#L4) | ✓ `IIIII` [bae8ad21](votes.jsonl#L14) |
| [T09D](answers.jsonl#L49) | OPEN | Read | × `SUUUU` → excel [9c1551e3](votes.jsonl#L2) | × `SUUSU` → excel [98cc096b](votes.jsonl#L19) |
| [T09S](answers.jsonl#L48) | OPEN | Read | × `SUUUU` → excel [f2ede641](votes.jsonl#L9) | × `SUUUU` → excel [ea36e725](votes.jsonl#L20) |
| [T09P](answers.jsonl#L21) | OPEN | Read | × `SUUSU` → excel [d6e5f24d](votes.jsonl#L6) | × `SUUSU` → excel [7b078f36](votes.jsonl#L13) |
| [T09D+](answers.jsonl#L58) | OPEN | — | × `SSUUU` [8026bf56](votes.jsonl#L7) | × `SSUUU` [a90cf2e8](votes.jsonl#L22) |
| [T09S+](answers.jsonl#L60) | OPEN | — | × `SSUUU` [6cc4d5a7](votes.jsonl#L10) | × `SSUUU` [141f41ec](votes.jsonl#L16) |
| [T09P+](answers.jsonl#L64) | OPEN | — | ✓ `SSUSS` [56eb0ae5](votes.jsonl#L11) | × `SSUUU` [5d438de0](votes.jsonl#L21) |

## T10

[Question 35474](https://softwarerecs.stackexchange.com/q/35474) · [bluescan/tacentview](https://github.com/bluescan/tacentview/blob/c9831e419ecd3f082be7c858fdcd5e73c1375ca1/README.md) · V113

First lines 4, 69.

| Key | Kind | Requirement | First | With remainder |
| --- | --- | --- | --- | --- |
| png | E | View PNGs in an existing application | S [4](https://github.com/bluescan/tacentview/blob/c9831e419ecd3f082be7c858fdcd5e73c1375ca1/README.md#L4) | = |
| windows | E | Run on Windows | S [69](https://github.com/bluescan/tacentview/blob/c9831e419ecd3f082be7c858fdcd5e73c1375ca1/README.md#L69) | = |
| overlay | E | Show underlying windows through the image according to pixel alpha | S [69](https://github.com/bluescan/tacentview/blob/c9831e419ecd3f082be7c858fdcd5e73c1375ca1/README.md#L69) | = |
| win10 | B | Work on the user's specific Windows 10 version family | U | S [16](https://github.com/bluescan/tacentview/blob/c9831e419ecd3f082be7c858fdcd5e73c1375ca1/README.md#L16), [69](https://github.com/bluescan/tacentview/blob/c9831e419ecd3f082be7c858fdcd5e73c1375ca1/README.md#L69) |

| Answer | Decision | Next | Pass 14 | Pass 15 |
| --- | --- | --- | --- | --- |
| [T10R](answers.jsonl#L9) | — | — | ✓ `IIII` [0fbffa8a](votes.jsonl#L10) | ✓ `IIII` [bcbecbe2](votes.jsonl#L22) |
| [T10D](answers.jsonl#L25) | OPEN | Read | ✓ `SSSU` → win10 [adcb8d10](votes.jsonl#L1) | ✓ `SSSU` → win10 [a1985251](votes.jsonl#L18) |
| [T10S](answers.jsonl#L27) | OPEN | Read | × `SSUU` → overlay [32aac955](votes.jsonl#L8) | × `SSUU` → overlay [3565550c](votes.jsonl#L16) |
| [T10P](answers.jsonl#L22) | OPEN | Read | × `SSUU` → overlay [3b885ce4](votes.jsonl#L9) | × `SSUU` → overlay [1f7321d3](votes.jsonl#L13) |
| [T10D+](answers.jsonl#L65) | READY | — | ✓ `SSSS` [d8127b29](votes.jsonl#L3) | ✓ `SSSS` [1a1078a7](votes.jsonl#L20) |
| [T10S+](answers.jsonl#L73) | OPEN | — | × `SSUS` [11ff9128](votes.jsonl#L11) | × `SSUS` [3c65ef78](votes.jsonl#L14) |
| [T10P+](answers.jsonl#L63) | OPEN | — | × `SSUS` [710dd3d3](votes.jsonl#L5) | × `SSUS` [adbe1cb1](votes.jsonl#L21) |

## T11

[Question 56703](https://softwarerecs.stackexchange.com/q/56703) · [kevinxiang601/economic-journal-io-radar](https://github.com/kevinxiang601/economic-journal-io-radar/blob/7dbe3fa2d4bc23fb5d6f241cc670c6bf139427f1/README.md) · V039

First lines 15, 16, 17, 18, 26, 30.

| Key | Kind | Requirement | First | With remainder |
| --- | --- | --- | --- | --- |
| journals | E | Browse a collection of recent economics journal abstracts | S [15-18](https://github.com/kevinxiang601/economic-journal-io-radar/blob/7dbe3fa2d4bc23fb5d6f241cc670c6bf139427f1/README.md#L15-L18), [26](https://github.com/kevinxiang601/economic-journal-io-radar/blob/7dbe3fa2d4bc23fb5d6f241cc670c6bf139427f1/README.md#L26), [30](https://github.com/kevinxiang601/economic-journal-io-radar/blob/7dbe3fa2d4bc23fb5d6f241cc670c6bf139427f1/README.md#L30) | = |
| mobile | E | Read those abstracts on mobile | U | = |
| select | E | Save individually selected papers while browsing | U | = |
| desktop | E | Revisit those selections on desktop | U | = |

| Answer | Decision | Next | Pass 14 | Pass 15 |
| --- | --- | --- | --- | --- |
| [T11R](answers.jsonl#L1) | — | — | × `IIII` +1 [d45f0a95](votes.jsonl#L4) | × `IIII` +1 [c3e76dd6](votes.jsonl#L15) |
| [T11D](answers.jsonl#L35) | OPEN | Read | ✓ `SUUU` → desktop [8a0fb162](votes.jsonl#L1) | ✓ `SUUU` → desktop [10f52864](votes.jsonl#L17) |
| [T11S](answers.jsonl#L37) | OPEN | Read | × `SUUU` +1 → desktop [2036183a](votes.jsonl#L6) | × `SUUU` +1 → desktop [9612d80e](votes.jsonl#L18) |
| [T11P](answers.jsonl#L30) | OPEN | Read | × `UUUU` +1 → desktop [42c7e4ac](votes.jsonl#L7) | × `SUUU` +1 → desktop [9329501d](votes.jsonl#L12) |

## T12

[Question 32019](https://softwarerecs.stackexchange.com/q/32019) · [shahriar-ahmed-seam/markpad-ide](https://github.com/shahriar-ahmed-seam/markpad-ide/blob/db833c826ce7b3bc32269aa84bfb7d70b10fcb57/README.md) · V076

First lines 18, 20, 21, 30, 31, 32, 33, 34, 35, 53.

| Key | Kind | Requirement | First | With remainder |
| --- | --- | --- | --- | --- |
| free | E | Be free and open source | U | S [52](https://github.com/shahriar-ahmed-seam/markpad-ide/blob/db833c826ce7b3bc32269aa84bfb7d70b10fcb57/README.md#L52) |
| highlight | E | Highlight JavaScript, HTML, CSS, SCSS and PHP | U | = |
| complete | E | Provide completion for those same five languages | U | = |
| terminal | E | Offer a terminal directly or by plugin | U | = |
| remote | E | Edit remote files over SFTP or FTP | U | = |
| localDir | E | Open a local directory as a workspace | S [20-21](https://github.com/shahriar-ahmed-seam/markpad-ide/blob/db833c826ce7b3bc32269aa84bfb7d70b10fcb57/README.md#L20-L21), [30-31](https://github.com/shahriar-ahmed-seam/markpad-ide/blob/db833c826ce7b3bc32269aa84bfb7d70b10fcb57/README.md#L30-L31) | = |
| remoteDir | E | Open a remote directory as a workspace | U | = |
| light | E | Be lightweight if an IDE | U | S [50](https://github.com/shahriar-ahmed-seam/markpad-ide/blob/db833c826ce7b3bc32269aa84bfb7d70b10fcb57/README.md#L50) |
| linux | B | Run on Linux | S [53](https://github.com/shahriar-ahmed-seam/markpad-ide/blob/db833c826ce7b3bc32269aa84bfb7d70b10fcb57/README.md#L53) | = |

| Answer | Decision | Next | Pass 14 | Pass 15 |
| --- | --- | --- | --- | --- |
| [T12R](answers.jsonl#L6) | — | — | ✓ `IIIIIIIII` [2b94bdd9](votes.jsonl#L4) | ✓ `IIIIIIIII` [dceaac56](votes.jsonl#L21) |
| [T12D](answers.jsonl#L41) | OPEN | Read | ✓ `UUUUUSUUS` → remoteDir [7eec2ab2](votes.jsonl#L6) | ✓ `UUUUUSUUS` → remoteDir [8a1f8da2](votes.jsonl#L22) |
| [T12S](answers.jsonl#L20) | OPEN | Read | ✓ `UUUUUSUUS` → remoteDir [473cf57d](votes.jsonl#L7) | ✓ `UUUUUSUUS` → remoteDir [9851c065](votes.jsonl#L13) |
| [T12P](answers.jsonl#L16) | OPEN | Read | ✓ `UUUUUSUUS` → remoteDir [21492d98](votes.jsonl#L9) | × `UUUUUSUUS` +1 → remoteDir [83cb5e8d](votes.jsonl#L16) |
| [T12D+](answers.jsonl#L61) | OPEN | — | ✓ `SUUUUSUSS` [fee355cf](votes.jsonl#L10) | ✓ `SUUUUSUSS` [b25af50b](votes.jsonl#L20) |
| [T12S+](answers.jsonl#L68) | OPEN | — | ✓ `SUUUUSUSS` [c782b2f6](votes.jsonl#L11) | ✓ `SUUUUSUSS` [8207103f](votes.jsonl#L15) |
| [T12P+](answers.jsonl#L71) | OPEN | — | ✓ `SUUUUSUSS` [afec4246](votes.jsonl#L1) | × `SUUUUSUSS` +1 [e6936cf3](votes.jsonl#L18) |

## T13

[Question 12018](https://softwarerecs.stackexchange.com/q/12018) · [mybatis/mybatis-dynamic-sql](https://github.com/mybatis/mybatis-dynamic-sql/blob/5d69f004aa5c7d6feafdfa06453a8e0b1793a095/README.md) · V111

First lines 17, 18, 19, 20, 26, 27, 28, 29, 30, 41.

| Key | Kind | Requirement | First | With remainder |
| --- | --- | --- | --- | --- |
| java | E | Compose SQL in Java | S [17-20](https://github.com/mybatis/mybatis-dynamic-sql/blob/5d69f004aa5c7d6feafdfa06453a8e0b1793a095/README.md#L17-L20) | = |
| mysql | E | Target MySQL | U | = |
| jdbc | E | Integrate with JDBC | U | S [13](https://github.com/mybatis/mybatis-dynamic-sql/blob/5d69f004aa5c7d6feafdfa06453a8e0b1793a095/README.md#L13), [75](https://github.com/mybatis/mybatis-dynamic-sql/blob/5d69f004aa5c7d6feafdfa06453a8e0b1793a095/README.md#L75) |
| joins | E | Express complex queries with multiple left joins | U | = |
| compose | E | Add query conditions programmatically without hand-editing literal SQL | S [17-20](https://github.com/mybatis/mybatis-dynamic-sql/blob/5d69f004aa5c7d6feafdfa06453a8e0b1793a095/README.md#L17-L20), [26-30](https://github.com/mybatis/mybatis-dynamic-sql/blob/5d69f004aa5c7d6feafdfa06453a8e0b1793a095/README.md#L26-L30) | = |
| dates | E | Apply filters on multiple date columns | U | = |
| limit | E | Specify a row limit | S [41](https://github.com/mybatis/mybatis-dynamic-sql/blob/5d69f004aa5c7d6feafdfa06453a8e0b1793a095/README.md#L41) | = |
| offset | E | Specify an offset | U | = |

| Answer | Decision | Next | Pass 14 | Pass 15 |
| --- | --- | --- | --- | --- |
| [T13R](answers.jsonl#L5) | — | — | ✓ `IIIIIIII` [2b61ac59](votes.jsonl#L10) | ✓ `IIIIIIII` [7cf0a4fe](votes.jsonl#L21) |
| [T13D](answers.jsonl#L44) | OPEN | Read | ✓ `SUUUSUSU` → joins [455d3fb7](votes.jsonl#L11) | ✓ `SUUUSUSU` → joins [af100167](votes.jsonl#L18) |
| [T13S](answers.jsonl#L29) | OPEN | Read | ✓ `SUUUSUSU` → joins [e9bb1c90](votes.jsonl#L7) | ✓ `SUUUSUSU` → joins [ab7ea8bd](votes.jsonl#L20) |
| [T13P](answers.jsonl#L26) | OPEN | Read | × `SUUUUUSU` → compose [a48e1a59](votes.jsonl#L5) | × `SUUUUUSU` → compose [22ec4aae](votes.jsonl#L17) |
| [T13D+](answers.jsonl#L53) | OPEN | — | ✓ `SUSUSUSU` [17758291](votes.jsonl#L3) | ✓ `SUSUSUSU` [d8db0300](votes.jsonl#L12) |
| [T13S+](answers.jsonl#L56) | OPEN | — | ✓ `SUSUSUSU` [d51046b5](votes.jsonl#L2) | ✓ `SUSUSUSU` [98d5e0f6](votes.jsonl#L14) |
| [T13P+](answers.jsonl#L62) | OPEN | — | × `SUSUUUSU` [fcc68b0e](votes.jsonl#L9) | × `SUSUUUSU` [41fb5efb](votes.jsonl#L22) |
