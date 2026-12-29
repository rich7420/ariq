# When a stop hides a counterexample

**One reader found a reason to rule out the demonstrated PDF mode.**
Its selector asked which code controlled zoom. The selector given
one more sentence about reconsidering the recommendation chose
nothing on that question. Both final answers declined to recommend
the candidate. The difference was what they could show the user.

[Three questions and results](RESULTS.md) · [Six selections](selections.jsonl) ·
[Nine answers](answers.jsonl) · [Scoring](coding.json) · [Plan](PLAN.md)

## Why one read mattered

The [reader request](https://softwarerecs.stackexchange.com/q/19706)
asks for a view with the margins removed and zoom fixed. The
[README](https://github.com/scroco/xanpdfscrollview/blob/604ff6b06e800bce90ff5264b4aba51d3139331a/README.textile#L5-L18)
advertises cropping. The [controller](https://github.com/scroco/xanpdfscrollview/blob/604ff6b06e800bce90ff5264b4aba51d3139331a/Classes/ViewController.m#L36-L58)
switches it on and off. The [view](https://github.com/scroco/xanpdfscrollview/blob/604ff6b06e800bce90ff5264b4aba51d3139331a/Classes/XANPDFScrollView.m#L258-L284)
registers double taps and the [handler](https://github.com/scroco/xanpdfscrollview/blob/604ff6b06e800bce90ff5264b4aba51d3139331a/Classes/XANPDFScrollView.m#L478-L492)
changes the zoom. The [answer](answers.jsonl#L8) cites both ends.
This is a source-level conflict for the example. Other integrations
and the behavior of a running app remain untested.

The [README-only answer](answers.jsonl#L3) also said no, partly on
the assumption that the user required Android. The supplied title
and body mention an Android discussion without stating a platform
requirement. The [original post](https://softwarerecs.stackexchange.com/questions/19706/pdf-reader-that-zooms-to-omit-leftright-vertical-margins)
does carry the `android` tag. The experiment omitted tags by design.
If Android is mandatory, the example's documented iOS requirement
already rules out that route. The new zoom evidence would then
explain another conflict without deciding whether to keep looking.

In the editor question both selectors [asked](selections.jsonl#L4)
about remote editing and language coverage. They found relevant code.
Neither file established all five required languages or editing over
FTP or SFTP. The [answer](answers.jsonl#L5) also lost an earlier
[open question about price](answers.jsonl#L1). A relevant read can
still leave the user with a less complete list of gaps.

## Limits and sensitivity

- **Supported on these packets.** A host can name the question behind
  a choice and a separate reader can cite evidence against the
  demonstrated route. Only one of three projects had such a result.
- **Uncertain.** One draw per policy on three deliberately selected
  disagreements cannot tell us whether the extra sentence made the
  host stop. Empty selections carried no reason. The stopped PDF
  case and the converter with an existing installation conflict
  have different consequences.
- **Post-hoc check.** The useful file shares the project's name.
  Taking just the largest matching file also locates the zoom code.
  The view itself connects the crop setter, layout and double-tap
  action. It does not show how the sample app enables cropping.
  This comparison covers file availability only. No reader was
  tested on the one-file alternative.
- **Keep the current defaults.** These runs provide no evidence of
  a better default instruction, independent discovery of another
  project, user learning, or cheaper completion of the task. They
  use bounded source excerpts outside ARIQ. In a [separate MCP
  replay](slices/README.md) the default 400 lines included the
  gesture registration and ended before the handler.

In the [live host follow-up](follow/README.md), both readers of
those first 400 lines requested exactly the remaining 95. In a
separate control, a host pointed out that a setting could change
after cropping. The initial value was already visible.

## Reproduce

From this folder with Node 20 or later, the offline check recomputes
the cohort, word ranking, grouping, costs and scores from the public
records. The semantic coding is manual. Inspect [the new evidence](evidence.json)
and [the original criteria](reference.tsv) to change a judgment.

```sh
shasum -a 256 -c FROZEN.sha256
node --test study.test.mjs score.test.mjs
node replay.mjs
node stem.mjs
```

To re-fetch the three questions, trees, READMEs and selected files,
then verify bytes, path menus, ranking inputs and both sets of prompt
digests, run the following. These commands use the public Stack
Exchange and GitHub endpoints. They make no model calls and execute
no code from the candidates. An edit to a question or a missing
revision can prevent a match.

```sh
node packets.mjs
node stem.mjs --restore
```
