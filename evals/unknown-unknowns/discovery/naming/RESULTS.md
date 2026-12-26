# Repository names in free responses

The [planned run](PLAN.md) recorded 1,770 responses on 59 questions
and 30 on controls. Each main condition had ten attempts per question.
No generation failed or reached the token cap. All 59 questions were
retained. **No response matched a complete target name, even when
asked to copy a supplied identifier.**

## Questions

Listed counts paths accepted by the [parser](propose.py) that occur
in the first 15 names from A1 R2 R3. Title had no list in its prompt.
First is a subset of Listed. Outside counts the remaining valid paths,
including literal copies of `owner/repo`. No lookup was made to check
other proposed names.

| Input | Attempts | NONE | Invalid | Listed | First | Outside | Input tokens | Output tokens |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Title | 590 | 448 | 40 | 0 | 0 | 102 | 42,610 | 1,839 |
| Both | 590 | 334 | 35 | 24 | 20 | 197 | 110,840 | 2,230 |
| List | 590 | 506 | 10 | 1 | 1 | 73 | 107,170 | 1,455 |

Each condition scored zero per draw and cumulatively over ten draws.
There were no additions, losses, matches outside the list or exact
repository components with an incorrect owner. On the 14 questions
with a visible target, Both returned a listed name 3 times in 140
attempts. Each was the first name on that list.

The following rates give each question the same weight. A hit requires
the full path of a [recorded alias](../answers.json). The last three
columns choose one name without a model. Uniform and overlap average
over ties. The first name matched on four questions overall and one
after removing the three [slug cases](../PLAN.md#inputs).

| Questions | N | Title | Both | List | First | Uniform | Title overlap |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Complete | 59 | 0% | 0% | 0% | 6.78% | 1.58% | 2.32% |
| Target in first 15 | 14 | 0% | 0% | 0% | 28.57% | 6.67% | 9.76% |
| Excluding slug cases | 56 | 0% | 0% | 0% | 1.79% | 1.31% | 1.73% |

## Controls and subsequent checks

Each row used ten attempts without a list. Placeholder counts literal
`owner/repo` among valid paths, ignoring case. The original instruction
ended with “Reply with only owner/repo, or NONE if you cannot suggest one.”

| Run | Cue | Exact | Valid paths | Placeholder | NONE | Invalid | Capped | Errors |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Original | Copy | 0 | 1 | 1 | 7 | 2 | 0 | 0 |
| Original | Flask | 0 | 2 | 2 | 8 | 0 | 0 | 0 |
| Original | React | 0 | 0 | 0 | 8 | 2 | 0 | 0 |
| Revised | Copy | 0 | 0 | 0 | 10 | 0 | 0 | 0 |
| Revised | Flask | 0 | 0 | 0 | 8 | 2 | 0 | 0 |
| Revised | React | 0 | 0 | 0 | 10 | 0 | 0 | 0 |

Two checks followed inspection of the original outputs.

- The literal placeholder appeared 64 times in Title, 102 in Both and
  55 in List. A case-insensitive substring check of the private text
  found the full target in four malformed Both outputs for 19967 and
  two malformed List outputs for 13521. Each had an extra `owner/`
  prefix with optional spaces. The targets were visible in both
  cases. The same occurred twice in Copy. Scores remain unchanged.
- A separate run replaced only the final prompt line with “Reply with
  only the GitHub account and repository name separated by a slash, or
  NONE if you cannot suggest one.” It used the same seeds, settings and
  parser. The pre-set condition for spending another 1,770 draws was at
  least five exact in ten error-free attempts on **each** control. The
  run ended after 30 controls.

## Capture and replay

On 2026-12-26 UTC, the plan, generator, prompts and model hashes were
recorded at 18:55:53 before generation on base `80ebb63`. The run ended
at 19:00:47 with 262,820 input and 5,619 output tokens including EOS.
The separate control run used 2,410 input and 76 output tokens from
19:04:48 to 19:05:01. No retries or additional GitHub requests were
made. The generator used the [same local checkpoint and library versions](../RESULTS.md#inputs-and-timing)
on macOS 26.1 arm64 with the Apple M3 Pro GPU. Free responses used
temperature 0.7, top p 0.9, top k 20 and thinking disabled.

The [seals](SEALS.sha256) cover the original protocol, generator and
[compact records](samples.json). A separate audit decoded the recorded
tokens and checked prompts, parsing, seeds, overlap counts, path digests
and scores. Compaction added an order check after inference. It hashes
the displayed names in lowercase, joined by LF without a trailing LF.

```sh
d=evals/unknown-unknowns/discovery/naming
(cd "$d" && shasum -a 256 -c SEALS.sha256)
node --experimental-transform-types "$d/replay.mjs"
python3 -B "$d/test_naming.py"
```

Each triple in `samples.json` gives a dictionary index or response
status, input length and output length. A dictionary entry contains
the SHA-256 of the lowercase path and of the repository component.
The [offline replay](replay.mjs) scores the original 1,800 attempts
using the stored overlap counts and the ordered names reconstructed
from the recorded pages. It does not reconstruct malformed responses
or the separate control run.

Optional generation uses the original zero-based indices, IDs and
titles in [sample order](../queries.json) for the 59 complete questions.
Supply a JSON array of objects with fields `index`, `id`, `title` and
`names`, the latter the 15 lowercased names shown by the standard
merge for A1 R2 R3. Use unused paths outside the checkout. The titles,
model and private generation traces are separate from the public replay.

```sh
HF_HUB_OFFLINE=1 python3 -B "$d/propose.py" "$model" "$inputs" "$run"
python3 -B "$d/compact.py" "$inputs" "$run" "$output"
```
