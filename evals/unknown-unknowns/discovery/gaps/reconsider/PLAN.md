# Where would you look if a plausible recommendation were wrong?

Exploratory follow-up to [issue 1](https://github.com/handsomepidian9527/ariq/issues/1)
and [issue 42](https://github.com/handsomepidian9527/ariq/issues/42).
In the [small job review](../batch/records/README.md) the reader
inspected everything. Here it can choose at most two files per project.

## Sample and prior knowledge

Use **every disagreement** between the two original grades in
[the workflow table](../../workflow/outcomes.json). Among 142 pairs,
six had no document and three had different grades, all between
operation and unshown. Use only those three. V144 entered in a
[separate extension](../../workflow/STANDARD.md). Keep it out.
Each selected project corresponds to one question.

I saw the earlier task cards and assessments, the original questions,
the full READMEs, the tree metadata and some filenames before fixing
this plan. No proposed source file was opened for this study before
selection. These are selected disagreements. They cannot estimate
the prevalence of overlooked solutions. The original scores stay fixed.

## Shared information and budget

Use the original Software Recommendations title and body. Strip HTML
tags, decode entities and collapse repeated whitespace. Include no
answers, rewritten criteria, named gap, suggested file or command.
Show the full numbered README at the old revision and the same
eligible path list with byte sizes to every selector. Use the complete
recursive tree. Exclude the given README, links, empty files, files
over 1 MiB and the binary or artwork extensions in [study.mjs](study.mjs).
The menus are fixed before dispatch. No line search, live browsing
or running candidate code.

- **Direct.** Pick zero, one or two files. Give a reason for each.
- **Reconsider.** Add one sentence asking what observation could
  change the advice. Keep the entire remaining prompt identical.
- **Words.** Split path components, retaining whole identifiers and
  camel-case parts. Score distinct question terms by their inverse
  document frequency over the paths, including a bonus for filenames
  mentioned in the README. Sort ties by path. Read the top two.
- **README only.** Give the answer reader zero additional files.

The deterministic rule gets structured fields and has no selection
call. Every file choice costs one read, including a failed request.
Use the first 16,384 bytes per file, dropping an incomplete final
line on truncation. A long first line can yield no evidence. Report
actual reads, visible bytes and model calls. Full downloads for
preparing the study are separate. No replacement of unavailable files.

Freeze both selector prompts and all path rankings before opening the
chosen files. For each project and distinct file set, give one fresh
answer reader the request, README and files in canonical path order.
Include no choice reasons, arm labels or reference answers. Use
the same reader response for identical bundles. Distinct choices can
lead to different readings even for a shared file. Compare the added
evidence itself separately from what each reader reports.

## Decisions fixed from the original request and README

The [reference](reference.tsv) records established (S), contradicted
for the documented setup (X), and unresolved (U) checks. A path,
package name, empty example or a proposed future test cannot settle
a capability. Require a documented workflow, implementation path or
test that demonstrates it. An explicit conflict must concern the
specific route. Silence and missing files keep a condition open.
Do not promote partial evidence into a complete route.

- **V081.** Accept the project's stated Linux, license and memory
  claims as documentary evidence. Treat cost as separate. Highlighting
  and completion each require the five named languages. A terminal
  requires a usable entry point, beyond settings. Keep editing via a
  specific protocol separate from opening a remote project. A folder
  dialog alone cannot show the editor opens that folder. Git, Python
  and Ruby are optional.
- **V083.** Accept the stated PDF renderer and automatic whitespace
  crop. The original text names several readers without requiring a
  specific operating system. Distinguish cropping, fitting width,
  locking scale and locking horizontal motion. A zoom range with
  available changes or a demonstrably movable horizontal position
  can contradict a lock on the demonstrated path. A declared scroll
  view alone cannot. Changing pages by either allowed method qualifies.
  A demo bundled with a sample does not establish opening arbitrary
  documents. The request needs these capabilities in one reading mode.
- **V086.** A separate CLI is advertised and the setup states prerequisites
  must be installed. A template path and API output setting alone cannot
  show that the CLI takes saved HTML and writes to a chosen PDF path.
  Check for visible windows and manual interaction separately from
  platform support. Record explicit license statements only.
  Prior installation remains a problem for the documented setup even
  if the command can automate part of the task.

## Evaluation and stopping

Primary observation per project and policy is whether a previously
open condition becomes supported or contradicted through an added
passage **and** the answer reports it with a correct new line citation.
Check cited lines by hand, including their context. A new mention of
evidence already in the README earns no gain. Also record which
criteria the choices anticipated, what the chosen bytes establish,
unsupported definitive claims, remaining requirements and whole-task
recommendations. A useful question and a successful read can differ.
For an out-of-scope statement, keep a note instead of expanding the
reference after dispatch. Use T08 and T13 from the
[earlier inventory](../intake/reference.tsv) as scoring controls only.
Never pool them with the three projects.

Use one fresh Codex CLI 0.180.0 invocation per selector or distinct
answer packet, `gpt-6.3-astra` with effort `max`, ephemeral read-only,
no user config, web, tools, subagents or prior memories. Order within
each phase by digest with seed 13. Cap each call at 360 seconds.
Record prompt hashes, final responses and usage. No reader retries.
Keep missing or invalid outputs in the execution record. An invalid
choice has no valid selection. Stop on unexpected tool activity or
unreadable telemetry. Stop after the six selections and at most
twelve answer packets, regardless of outcomes.

These are three descriptive comparisons on previously disputed
documents. Repeated files, answers, conditions or model calls do
not increase the number of projects. There is no user decision or
evidence of general search, token savings or adoption.
