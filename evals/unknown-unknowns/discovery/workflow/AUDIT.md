# Checking the positive citations

This is a **post hoc** check after revealing both [assessment passes](RESULTS.md).
I checked the cited lines of all 27 main Direct pairs against their
task cards. For 28306, 84469 and 32019 I also checked the question
context. The two checks below were specified at 06:43:21 UTC before
computing their effects. The check covered positive evidence only.
It cannot estimate reader accuracy or the number of missed positives.

## Scope of evidence

1. [USB buzzers, V003](DOCUMENTS.md#question-28306). Both passes
   gave Direct credit. The [card](queries.json) says at least two
   connected PlayStation Buzz USB controllers. The [question](https://softwarerecs.stackexchange.com/q/28306)
   concerns two sets for eight players. The distinction between
   handsets and USB sets matters. Lines 3–4, 12–13, 84–85 and 166–167
   describe first-press play with four players sharing **one** USB
   device. Counting that as evidence for the two sets was an error.
   The first check withholds this credit alone.
2. The strict check also withholds the following three credits.
   They reflect ambiguity about what the card requires. We have no
   evidence that the projects cannot do the work.
   - [Linux folder workspace, V076](DOCUMENTS.md#question-32019).
     Lines 18–21, 30–35 and 53 cover folder editing, Monaco and
     Linux. The description focuses on Markdown. The stricter
     reading requires a programming source file.
   - [Renaming video, V052](DOCUMENTS.md#question-84469).
     Lines 3, 7, 9 and 11 link a playlist command to the on-disk
     file. The stricter reading requires an explicit connection
     to the currently playing item.
   - [Java query API, V111](DOCUMENTS.md#question-12018).
     Lines 17–20, 26–30 and 41 show filtering and a limit in
     Kotlin and describe Java use as similar. The stricter
     reading requires a Java example.

## Sensitivity

In memory only, replace Direct with operation on the named pairs
in both passes. Keep all operation credit, projects, unavailable
reads, predictions, weights and denominators fixed. No other
grades change. Both passes give the same Direct counts.

| Evidence rule | Stop | Ordinary | Workflow | README | StopPick | OrdinaryPick | WorkflowPick | READMEPick |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Original | 6 | 7 | 6 | 4 | 10 | 11 | 12 | 10 |
| USB removed | 6 | 7 | 6 | 4 | 9 | 10 | 11 | 9 |
| Strict | 6 | 6 | 5 | 4 | 7 | 7 | 8 | 6 |

The first two reads supported four tasks in every row. The primary
Workflow minus Ordinary net stayed between −3 and −1. The two methods
used the same fourth queries on 28306 and 12018. Neither selected
V052 or V076. For StopPick minus Stop the original range was +4 to
+5. Removing USB credit left +3 to +4. The strict rule left +1 to +2.
The remaining certain gain in the strict row was V130 on 12018.

The [Standard chooser](STANDARD.md) had eight original Direct
routes. It never selected V003. Withholding V052 leaves seven in
the strict check. Compared with StopPick, the net changes from −2
to −1 to zero. At zero, the two methods cover **different tasks**.
Standard gains V143 at rank ten on 32019 and loses V130 at rank
30 on 12018. The V143 excerpt identifies a Lua IDE and explicitly
shows directory, project and editing support on Linux. Compared
with Stop, Standard keeps a certain gain on 32019 and a possible
one on 23549 under the strict check.

### First gains with six additional reads

The [allocation](ALLOCATION.md) uses StopPick only. The same
candidates were read in every row. Fractions reflect uniform
tie handling. Ranges cover missing reads, with a single value
per document across policies.

| Evidence rule | Joint | Gap | Binary | Uniform | Ceiling |
| --- | ---: | ---: | ---: | ---: | ---: |
| Original | 5 | 24/11 | 9/4 to 21/8 | 1.8 to 2.1 | 6 |
| USB removed | 5 | 24/11 | 15/8 to 9/4 | 1.5 to 1.8 | 5 to 6 |
| Strict | 3 | 12/11 | 9/8 to 3/2 | 0.9 to 1.2 | 3 to 4 |

The [metadata control](METADATA.md) also uses these rows. It was
planned after observing the main results.

## Journal abstracts

A separate post hoc check at 07:32:19 UTC asked how much the main
comparison depends on [V125](DOCUMENTS.md#question-56703). Lines
36–37 list several journal sources and describe matching titles and
abstracts. Lines 62–64 explicitly mention abstracts for one journal
and give the output fields as title, link, summary and date. They do
not say whether every feed supplies a full abstract.

Both assessments gave Direct credit. Only Ordinary read V125.
Withholding this credit alone changes one certain loss into a tie.
Workflow minus Ordinary then has zero gains, one loss (35474),
17 ties and two unresolved cases. The net becomes **−2 to 0** in
both passes. This check allows a tie but still no net gain. It does
not change the three scenarios above. To reproduce it, replace the
`omit` array below with `['56703/simon-world/dsh-journal-monitor']`
and use `[1]` for the omission counts.

## Replay

Run from the repository root with Node 22.22 or 24. This leaves
the locked files and original grades intact.

```sh
cd evals/unknown-unknowns/discovery/workflow
node --experimental-transform-types --input-type=module <<'JS'
import {readFileSync} from 'node:fs';
import {score} from './replay.mjs';
import {allocate} from './allocation.mjs';
import {standard} from './standard.mjs';
import {metadata} from './metadata.mjs';
const read = name => JSON.parse(readFileSync(name + '.json', 'utf8'));
const omit = ['28306/munzli/rebuzzed', '32019/shahriar-ahmed-seam/markpad-ide',
  '84469/metel-sky/video_player_fik', '12018/mybatis/mybatis-dynamic-sql'];
for (const count of [0, 1, 4]) {
  const tasks = read('queries'), data = read('outcomes');
  for (const key of omit.slice(0, count)) {
    if (data.grades[key].join() !== 'direct,direct') throw Error(key);
    data.grades[key] = ['operation', 'operation'];
  }
  for (const pass of [0, 1]) {
    const s = score(tasks, data, pass);
    const {gains, jointMinus, ceiling} = allocate(s, data.forecasts);
    const first = s.rows.filter(r => r.firstStatus.direct === 'yes').length;
    const {counts, pairs} = s.direct;
    const limited = standard(tasks, data, read('standard'), pass).direct;
    const hints = metadata(tasks, data, read('relevance'), pass);
    console.log(JSON.stringify({count, pass, first, counts, limited,
      control: {gains: hints.gains, minusJoint: hints.minusJoint},
      workflowMinusOrdinary: pairs.ordinary_vs_workflow,
      pickMinusStop: pairs.stop_vs_stopPick, gains, jointMinus, ceiling}));
  }
}
JS
```
