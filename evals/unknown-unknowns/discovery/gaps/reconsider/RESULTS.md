# File choices on the three disputed projects

All three disagreements in the [original 142 pairs](../../workflow/DOCUMENTS.md)
entered this exploratory comparison. The [reference](reference.tsv)
has 25 checks. The complete READMEs supplied seven supported checks,
one conflict and 17 open checks. T08 and T13 are scoring tests only.

| Policy over the same three projects | Selector calls | Added files read | Source bytes shown | Projects with a new cited finding | Projects with a documented conflict after the read | Recommended |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| README | 0 | 0 | 0 | 0 | 1 | 0 |
| Words | 0 | 6 | 37,937 | 0 | 1 | 0 |
| Direct | 3 | 6 | 52,456 | 1 | 2 | 0 |
| Reconsider | 3 | 2 | 32,711 | 0 | 1 | 0 |

Each policy used three answer packets. Identical packets shared one
reader. The twelve policy assignments used nine distinct answers.
Source bytes exclude the README, line numbers and prompt. The two-file
limit applied per project. The [paths](paths.tsv) contain 2,173, 15 and
34 eligible entries respectively. The [ranking inputs](sources.json)
retain only query terms that occur in paths and the list of matches
for the README basename bonus.

## All packets

U counts the open checks left after crediting new cited evidence.
A shortlist without a recommendation counts as no. The selectors'
recorded [reasons](selections.jsonl) are separate from the fresh
[answers](answers.jsonl). Empty choices supplied no rationale.

| Question | Packet and choice | Visible bytes added | New cited checks | U |
| --- | --- | ---: | --- | ---: |
| [Editor](https://softwarerecs.stackexchange.com/q/32019) | [V081-0](answers.jsonl#L1) README | 0 | — | 7 |
| | [V081-1](answers.jsonl#L6) Words | 31,144 | — | 7 |
| | [V081-2](answers.jsonl#L5) Direct, Reconsider | 32,711 | — | 7 |
| [Phone PDF reader](https://softwarerecs.stackexchange.com/q/19706) | [V083-0](answers.jsonl#L3) README, Reconsider | 0 | — | 5 |
| | [V083-1](answers.jsonl#L4) Words | 3,162 | — | 5 |
| | [V083-2](answers.jsonl#L8) Direct | 16,822 | width X (automatic initial fit), zoomLock X | 3 |
| [Converter](https://softwarerecs.stackexchange.com/q/85153) | [V086-0](answers.jsonl#L9) README, Reconsider | 0 | — | 5 |
| | [V086-1](answers.jsonl#L7) Words | 3,631 | — | 5 |
| | [V086-2](answers.jsonl#L2) Direct | 2,923 | — | 5 |

## Citation and judgment record

[Available lines](evidence.json) were recorded before inspecting the
answer texts. [Manual coding](coding.json) lists the anticipated open
checks, decisive citations, omissions and qualifications. `notNamed`
records remaining requirements the answer did not mention, counting
a stated concern as a mention. For `viewer` the question is whether
users can open their own PDFs. Comments about installation or mobile
platforms alone do not name that check. These notes do not affect the
primary score. No answer recommended an unverified complete route.

- V081-1 showed [sorting tests](https://github.com/dstrml/wu/blob/876275e94521b9fa2483af2842a1e61998c53a57/crates/editor/src/code_completion_tests.rs#L13-L34)
  and [language matching](https://github.com/dstrml/wu/blob/876275e94521b9fa2483af2842a1e61998c53a57/crates/language/src/available_languages.rs#L240-L282).
  V081-2 showed [adapters](https://github.com/dstrml/wu/blob/876275e94521b9fa2483af2842a1e61998c53a57/crates/languages/src/lib.rs#L280-L305)
  and [transport modules](https://github.com/dstrml/wu/blob/876275e94521b9fa2483af2842a1e61998c53a57/crates/remote/src/transport.rs#L17-L21).
  Neither showed all five languages or editing a directory over FTP
  or SFTP. V081-2 omitted price.
- V083-1 displayed a [navigation controller](https://github.com/scroco/xanpdfscrollview/blob/604ff6b06e800bce90ff5264b4aba51d3139331a/Classes/AppDelegate.m#L26-L30).
  V083-0 and V083-1 treated an inferred Android preference as a conflict.
  V083-2 cited [initial fit](https://github.com/scroco/xanpdfscrollview/blob/604ff6b06e800bce90ff5264b4aba51d3139331a/Classes/XANPDFScrollView.m#L376-L414)
  and [zoom control](https://github.com/scroco/xanpdfscrollview/blob/604ff6b06e800bce90ff5264b4aba51d3139331a/Classes/XANPDFScrollView.m#L478-L492).
  The primary width code concerns automatic fit. With a hypothetical
  400 × 1,000 crop, 320 × 480 viewport and lower previous scale,
  the formula gives 192 × 480. No device was run. The example uses a
  [bundled PDF](https://github.com/scroco/xanpdfscrollview/blob/604ff6b06e800bce90ff5264b4aba51d3139331a/Classes/ViewController.m#L39-L46).
  A [page setter](https://github.com/scroco/xanpdfscrollview/blob/604ff6b06e800bce90ff5264b4aba51d3139331a/Classes/XANPDFScrollView.m#L239-L256)
  alone did not receive credit for user navigation. The opening verdict
  refers to the whole candidate. Credit applies only to the example.
- V086-1 showed [JSON upload](https://github.com/aerix-nl/nota/blob/aac0c2061971473f9e6a3c80eeea1036d1f536f5/assets/webrender.html#L33-L45).
  V086-2 reported a difference between [package metadata](https://github.com/aerix-nl/nota/blob/aac0c2061971473f9e6a3c80eeea1036d1f536f5/package.json#L2-L6)
  and the [engine license text](https://github.com/aerix-nl/nota/blob/aac0c2061971473f9e6a3c80eeea1036d1f536f5/LICENSE#L4-L16).
  Its commercial-use statement was an inference. It explicitly left
  the [separate CLI](https://github.com/aerix-nl/nota/blob/aac0c2061971473f9e6a3c80eeea1036d1f536f5/README.md#L13-L16)
  open. The installation conflict already appears in the
  [prerequisites](https://github.com/aerix-nl/nota/blob/aac0c2061971473f9e6a3c80eeea1036d1f536f5/README.md#L62-L69).
  No check was added for a precompiled executable after dispatch.

## Alternative readings and post-hoc lookup

The question API returned tags `linux`, `open-source`, `text-editor`,
`ide` and `terminal-emulator` for V081, `android` and `pdf` for V083,
and `pdf`, `html` and `converter` for V086. They were absent from
both prompts and ranking terms unless repeated in the title or body.
The [published PDF question](https://softwarerecs.stackexchange.com/questions/19706/pdf-reader-that-zooms-to-omit-leftright-vertical-margins)
therefore supplies additional support for the Android interpretation.
Holding the recorded readings fixed and treating that tag as mandatory
adds a starting conflict for the documented iOS setup. Each policy
then has two projects with conflicts. No additional project moves
from incomplete to conflict. No reader was given these tags.

A second assessment of the source windows, without the answer texts,
agreed on the zoom conflict. It left width open for manual adjustment
and treated a tap-dependent horizontal origin at lines 484–491 as
evidence of movement. The primary assessment left scrolling open.
The answer's horizontal claim refers to lines 300–323, which show
centering. Under the second assessment only zoom has a qualifying
new citation. Using just that common check also leaves Direct at one
project with a cited gain and all other policies at zero.

After seeing the hit, I selected the largest eligible file whose
basename before the first dot matched the repository name ignoring
case. The [rule](stem.mjs) was fixed before fetching either new file.
These [three windows](stem.json) totaled 37,565 bytes.

| Project | Single path | Visible lines | Added evidence in those lines |
| --- | --- | ---: | --- |
| V081 | [wu.rs](https://github.com/dstrml/wu/blob/876275e94521b9fa2483af2842a1e61998c53a57/crates/wu/src/wu.rs#L57-L97) | 1–452 | Terminal and project imports, no usable entry point shown |
| V083 | [XANPDFScrollView.m](https://github.com/scroco/xanpdfscrollview/blob/604ff6b06e800bce90ff5264b4aba51d3139331a/Classes/XANPDFScrollView.m#L258-L284) | 1–495 | Same implementation file as V083-2 |
| V086 | [nota.coffee](https://github.com/aerix-nl/nota/blob/aac0c2061971473f9e6a3c80eeea1036d1f536f5/src/nota.coffee#L84-L146) | 1–212 | Template and job queue handling, no CLI arguments shown |

## Execution

2026-12-29, 20:39–20:43 UTC, macOS 26.1 arm64, Apple M3 Pro, Node
24.24.0, Codex CLI 0.180.0. [Frozen revision](https://github.com/rich7420/ariq/commit/ec4068490619fe93a6b66081c543b606c4b8dafa)
with [manifest](FROZEN.sha256) SHA-256
`8da176ca342c24d5ea26c6d620df8a6af29130fd31e37565248318ee021d35d2`.
Each call requested `gpt-6.3-astra` at `max` in a fresh read-only
session. The backend build was unavailable. All 15 calls completed
without tool actions, retries, exclusions or failed reads. No plans
or reference checks changed. The [selection](inputs.json) and
[answer](review-inputs.json) inputs are in dispatch order. All final
texts match the CLI outputs. Session IDs and intermediate events
are omitted.

| Phase | Calls | Prompt bytes | Final bytes | CLI input tokens | Cached subset | Output tokens |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Choice | 6 | 217,817 | 1,534 | 156,759 | 28,672 | 3,105 |
| Review | 9 | 138,973 | 13,771 | 174,234 | 63,616 | 5,446 |

CLI counts include host context. No bill was measured. Preparing the
[primary bundles](groups.json) used [12 distinct files](chosen.json),
97,211 bytes downloaded and 90,393 shown before numbering. The later
lookup reused the PDF file and added 235,851 downloaded bytes. These
counts exclude README, question and tree preparation and separate
reconstruction checks. There were no new reader calls for that lookup.
