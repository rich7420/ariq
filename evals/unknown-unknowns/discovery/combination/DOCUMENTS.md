# The 20 excerpts that enter the paired difference

[Results](RESULTS.md) · [Task cards](queries.json) · [Rubric](../workflow/PLAN.md#evidence)

Ranks come from the merged results. Follow each name to the captured
commit. Columns A and B give the grade and the cited source lines.
A plus sign after the byte count marks a truncated excerpt. The other
files fit within the 16,384-byte limit. The two reads at ranks 1 and 2
are shared. The other two have nonzero weights in this comparison.

## Ratings for a series of images

[Question 84363](https://softwarerecs.stackexchange.com/q/84363)

| Rank | Project | Bytes | A | B |
| ---: | --- | ---: | --- | --- |
| 1 | [firingblanks/image-rating-survey](https://github.com/firingblanks/image-rating-survey/blob/edcf94c303963a6dd586b55a8d8abefe0dddc9bc/README.md#L5) | 1607 | operation 5 | operation 5 |
| 2 | [zijianchen98/subjective-iqa-tool](https://github.com/zijianchen98/subjective-iqa-tool/blob/6c86ea65bb7dc9d2178c3737beb109b12fc04163/README.md#L23-L27) | 1623 | operation 23-27,41-44 | operation 23-27,39-44 |
| 4 | [jkordani/simple-image-survey](https://github.com/jkordani/simple-image-survey/blob/adb3f363b73747d96f49f818d1a9a72e2eb43f5f/README#L60) | 3455 | operation 60,64 | operation 60,64 |
| 6 | [impel-intelligence/datapoint-cli](https://github.com/impel-intelligence/datapoint-cli/blob/0a4b07badb013bb6f8e319dfade68e767facee2e/README.md#L3-L5) | 3916 | unshown 3-5,34-40,76-79 | operation 3-5,34-40,76-79 |

The second project [applies a slider to successive images](https://github.com/zijianchen98/subjective-iqa-tool/blob/6c86ea65bb7dc9d2178c3737beb109b12fc04163/README.md#L23-L27) and
[records scores by filename](https://github.com/zijianchen98/subjective-iqa-tool/blob/6c86ea65bb7dc9d2178c3737beb109b12fc04163/README.md#L39-L44). The test required defining a question
set and reusing it across images. At rank 4 the [instructions](https://github.com/jkordani/simple-image-survey/blob/adb3f363b73747d96f49f818d1a9a72e2eb43f5f/README#L60-L64)
cover image order and quiz responses. At rank 6 the tool
[advertises ratings](https://github.com/impel-intelligence/datapoint-cli/blob/0a4b07badb013bb6f8e319dfade68e767facee2e/README.md#L3-L5), but its [two-logo example](https://github.com/impel-intelligence/datapoint-cli/blob/0a4b07badb013bb6f8e319dfade68e767facee2e/README.md#L34-L40) reports
[one comparison](https://github.com/impel-intelligence/datapoint-cli/blob/0a4b07badb013bb6f8e319dfade68e767facee2e/README.md#L76-L79). This was the only disagreement. Both passes
withheld Direct credit.

## Replacing text expansion rules on Windows

[Question 56615](https://softwarerecs.stackexchange.com/q/56615)

| Rank | Project | Bytes | A | B |
| ---: | --- | ---: | --- | --- |
| 1 | [espanso/espanso](https://github.com/espanso/espanso/blob/f906eec756253cedf1b74d832f05f354db895eea/README.md#L38) | 4721 | operation 38,51,65-72 | operation 38,51,65-72 |
| 2 | [lissy93/espanso-config](https://github.com/lissy93/espanso-config/blob/fe2ca93dc6f35594f2e489fb84b7ec25774092a9/README.md#L10) | 5167 | direct 10,22-23,29-32 | direct 10,22-23,29-36 |
| 4 | [xmichelo/beeftext](https://github.com/xmichelo/beeftext/blob/767614fe6b127015e3f620598ae9e6cc0b247335/README.md#L5) | 3260 | unshown 5 | unshown 5,14 |
| 7 | [ozymandiasthegreat/xpander](https://github.com/ozymandiasthegreat/xpander/blob/924a5e7f172342ceb431caa18f7ccc55833697c8/README.md#L28) | 8965 | operation 28,30,34-36,89-90 | operation 28,30,34-36,89-90 |

The first project [groups rules in YAML](https://github.com/espanso/espanso/blob/f906eec756253cedf1b74d832f05f354db895eea/README.md#L65-L72). The second
[lists Windows support](https://github.com/lissy93/espanso-config/blob/fe2ca93dc6f35594f2e489fb84b7ec25774092a9/README.md#L10), shows [loading a replacement configuration](https://github.com/lissy93/espanso-config/blob/fe2ca93dc6f35594f2e489fb84b7ec25774092a9/README.md#L22-L23)
and [groups shortcuts in one file](https://github.com/lissy93/espanso-config/blob/fe2ca93dc6f35594f2e489fb84b7ec25774092a9/README.md#L29-L36). Both passes counted this under
the allowed configuration route. Neither of the two third choices
established bulk removal or replacement.

## Recording a Windows screen with narration

[Question 75875](https://softwarerecs.stackexchange.com/q/75875)

| Rank | Project | Bytes | A | B |
| ---: | --- | ---: | --- | --- |
| 1 | [rdp/screen-capture-recorder-to-video-windows-free](https://github.com/rdp/screen-capture-recorder-to-video-windows-free/blob/c89929db024e6713ab798cee89eda27d91875411/README.adoc#L49-L51) | 10715 | unshown 49-51,55 | unshown 49-51,55 |
| 2 | [junyuecao/androidscreenrecordandcrop](https://github.com/junyuecao/androidscreenrecordandcrop/blob/c7eadc32ae8a1b9bf6ec8fb3b37f331c3cc7fd2b/README.md#L9-L12) | 595 | unshown 9-12 | unshown 3-4,9-12 |
| 5 | [clipy-recorder/clipy](https://github.com/clipy-recorder/clipy/blob/d8568fd9f939954922429866c06250d625e77d3f/README.md#L145-L146) | 16384+ | operation 145-146,330 | operation 145-147,330 |
| 9 | [moduleart/quick-screen-recorder](https://github.com/moduleart/quick-screen-recorder/blob/d4f254cd5d85bf0d8424d970ab5766de26b563f8/README.md#L7) | 2017 | operation 7,31,35 | operation 7,31,35 |

The first example combines screen capture with [system audio](https://github.com/rdp/screen-capture-recorder-to-video-windows-free/blob/c89929db024e6713ab798cee89eda27d91875411/README.adoc#L49-L55)
and mentions other audio devices. Neither pass credited microphone
narration on those lines. Rank 5 [lists screen and voice](https://github.com/clipy-recorder/clipy/blob/d8568fd9f939954922429866c06250d625e77d3f/README.md#L330) and
describes [keeping recordings locally](https://github.com/clipy-recorder/clipy/blob/d8568fd9f939954922429866c06250d625e77d3f/README.md#L145-L147). Rank 9 names
[AVI and microphone support](https://github.com/moduleart/quick-screen-recorder/blob/d4f254cd5d85bf0d8424d970ab5766de26b563f8/README.md#L31-L35). Neither excerpt specified a
recording mode or saved preset that avoids per-recording codec selection.

## Resuming a download on Linux

[Question 3511](https://softwarerecs.stackexchange.com/q/3511)

| Rank | Project | Bytes | A | B |
| ---: | --- | ---: | --- | --- |
| 1 | [fortography/prism-download-manager](https://github.com/fortography/prism-download-manager/blob/849ec124a7446867b5a786fd44fc3786b10431ce/README.md#L9) | 13441 | direct 9,63,127,143-144 | direct 63,127,141-144 |
| 2 | [nexonic-technologies/nexonic-download-manager](https://github.com/nexonic-technologies/nexonic-download-manager/blob/b28cb394707d566986b614aea9e160d1962808e6/README.md#L12-L13) | 16384+ | operation 12-13,15 | operation 12-13,15 |
| 3 | [code-hex/pget](https://github.com/code-hex/pget/blob/7cb7dea95a0f9b510dc7a64e8c1f521178734e6f/README.md#L14) | 3159 | operation 14,17-18,83 | operation 14,17-18,83 |
| 5 | [harshsinghsv/swiftdl](https://github.com/harshsinghsv/swiftdl/blob/b37b56d5289bc271e3c2a3ffc89a482635e64b10/README.md#L44) | 16384+ | direct 44,139,187-191,235,247 | direct 44,139,189,191,235,247 |

Prism lists [Linux](https://github.com/fortography/prism-download-manager/blob/849ec124a7446867b5a786fd44fc3786b10431ce/README.md#L9), describes [resuming at the saved position](https://github.com/fortography/prism-download-manager/blob/849ec124a7446867b5a786fd44fc3786b10431ce/README.md#L63)
and [checking the remote file](https://github.com/fortography/prism-download-manager/blob/849ec124a7446867b5a786fd44fc3786b10431ce/README.md#L141-L144), and includes a
[dropped-connection case](https://github.com/fortography/prism-download-manager/blob/849ec124a7446867b5a786fd44fc3786b10431ce/README.md#L127). At rank 3 Pget [lists resume support](https://github.com/code-hex/pget/blob/7cb7dea95a0f9b510dc7a64e8c1f521178734e6f/README.md#L14-L18)
without specifying the byte offset. At rank 5 SwiftDL
[tracks missing ranges](https://github.com/harshsinghsv/swiftdl/blob/b37b56d5289bc271e3c2a3ffc89a482635e64b10/README.md#L187-L191) and [allows up to one second of repeated data](https://github.com/harshsinghsv/swiftdl/blob/b37b56d5289bc271e3c2a3ffc89a482635e64b10/README.md#L247).
Both passes counted the saved ranges. A separate check in the
[replay test](../../../../test/evals/discovery-combination.test.ts)
withheld that grade in memory. Both passes still gave a tie because
the first read already qualified.

## Handwriting on an iPhone

[Question 46891](https://softwarerecs.stackexchange.com/q/46891)

| Rank | Project | Bytes | A | B |
| ---: | --- | ---: | --- | --- |
| 1 | [simonbs/infinitecanvas](https://github.com/simonbs/infinitecanvas/blob/a2e1e16b01babdab147ee0751820615e400f1c2c/README.md#L3) | 1176 | unshown 3,9-11 | unshown 3,9-11 |
| 2 | [alhammadialihameed/inkstead](https://github.com/alhammadialihameed/inkstead/blob/c1cb89f26910b152c62c6da18016908de48eb030/README.md#L4-L5) | 4314 | operation 4-5,40 | operation 4-5,40 |
| 4 | [parkjaeuk0210/interectnote-ios](https://github.com/parkjaeuk0210/interectnote-ios/blob/8cbce76b2e8ef01234794c865a7bba84d58d415b/README.md#L7) | 2657 | unshown 7,32,71-75 | unshown 7,32,71-75 |
| 14 | [edouaz/opennotes](https://github.com/edouaz/opennotes/blob/771e577504e4adb77b9748ab3a885e0f40549b01/README.md#L6) | 5440 | operation 6,20,22 | operation 6,18,20,22 |

Rank 1 describes a [large fixed drawing surface](https://github.com/simonbs/infinitecanvas/blob/a2e1e16b01babdab147ee0751820615e400f1c2c/README.md#L3-L11).
Rank 2 describes [freehand writing](https://github.com/alhammadialihameed/inkstead/blob/c1cb89f26910b152c62c6da18016908de48eb030/README.md#L40). Rank 4 lists an
[infinite canvas](https://github.com/parkjaeuk0210/interectnote-ios/blob/8cbce76b2e8ef01234794c865a7bba84d58d415b/README.md#L7) and [editing notes](https://github.com/parkjaeuk0210/interectnote-ios/blob/8cbce76b2e8ef01234794c865a7bba84d58d415b/README.md#L71-L75) without establishing
handwriting. Rank 14 describes [writing tools and page thumbnails](https://github.com/edouaz/opennotes/blob/771e577504e4adb77b9748ab3a885e0f40549b01/README.md#L18-L22)
without establishing that the user can keep adding handwritten
pages. The test required both parts in one excerpt.
