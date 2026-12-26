# Can the last query find just the missing step?

Two exploratory cases, 2026-12-26 UTC. Both were selected after the
[93-question comparison](RESULTS.md). The query writer knew the
accepted links and had checked that local examples of both mechanisms
were available. These results are separate from the original scores.

## Three searches and two inspections

Each arm gets the same first two ten-result pages and one last query.
Original repeats the earlier short queries. Feature names the missing
feature. Component names a type of tool that could supply it.

| Question | Shared queries | Original | Feature | Component |
| --- | --- | --- | --- | --- |
| [80803](https://softwarerecs.stackexchange.com/q/80803) | directory diff, folder comparison | recursive file comparison | word diff | diff highlighter |
| [19783](https://softwarerecs.stackexchange.com/q/19783) | tiling terminal, linux terminal emulator | split terminal | terminal panes | terminal multiplexer |

Use the standard 15-place merge. In list order, take the first two
projects matching the last query, including repeats from the shared
pages. Resolve HEAD and read up to 16,384 bytes of each pinned README.
Don't replace unavailable reads. Credit any solution documented in
that text, regardless of the accepted repository. This tests one reading
policy. It doesn't evaluate every candidate on the list.

- **Directories** need a recursive Linux comparison with two directory
  exclusions and a visible word or character change inside a line.
  A filter that accepts unified diff and marks those spans qualifies
  because GNU diff can handle the traversal and exclusions.
- **Terminal** needs independently usable shell panes visible together
  in one terminal or emulator window. Tab switching alone doesn't count.

## Observed results

Each row shows the two reads in order. The numbers are merged positions.
An unconfirmed capability may be documented elsewhere.

| Task | Arm | First read | Second read | Evidence in the excerpts |
| --- | --- | --- | --- | --- |
| Directories | Original | 3 [`07850035555/recursive-file-hash-comparison`](https://github.com/07850035555/recursive-file-hash-comparison/blob/f82b438aa07512d9824a8b15156a09943d4f105c/README.md#L7-L19) | 6 [`alphahydrae/kompar`](https://github.com/alphahydrae/kompar/blob/70910f73cd530d1c1c2600ec273acc7f30bd8b8c/README.md#L17-L24) | File hashes. Neither excerpt shows intraline changes. |
| Directories | Feature | 3 [`benbalter/word_diff`](https://github.com/benbalter/word_diff/blob/43ab55e3d9e785c249738bc66bc58baea789a51f/README.md#L3-L15) | 6 [`fornever/extdiff`](https://github.com/fornever/extdiff/blob/f05d9341f58ad4a1d84a53abc018143aa1ff0b31/Readme.md#L4-L7) | Both interpret Word as a document format. |
| Directories | Component | 3 [`hustvl/diffusiondrive`](https://github.com/hustvl/diffusiondrive/blob/9b52ed0ec06b073d82d6f392ab084c7b301c8681/README.md#L3-L12) | 6 [`dgutov/diff-hl`](https://github.com/dgutov/diff-hl/blob/d68f24806c45278244eb96f1715aab46ebebc58a/README.md#L4-L11) | Autonomous driving and editor gutter markers. Neither establishes the filter. |
| Terminal | Original | 3 [`banga/git-split-diffs`](https://github.com/banga/git-split-diffs/blob/e08c4e09bd7e233d82127131d36b02abb9f035bb/README.md#L1-L3) | 6 [`smart-splits-nvim/smart-splits.nvim`](https://github.com/smart-splits-nvim/smart-splits.nvim/blob/f619cc883a24da346cfb4a2cbed0f734991db5df/README.md#L12-L19) | Two sides of a diff and navigation between editor splits. The latter needs a separate multiplexer backend. |
| Terminal | Feature | 2 [`gaurav-gosain/tuios`](https://github.com/gaurav-gosain/tuios/blob/7c6bd5370eecf3a76d185dd53636e63b3eec1252/README.md#L31) | 3 [`gentleman-programming/gentle-shell-gpui`](https://github.com/gentleman-programming/gentle-shell-gpui/blob/a63cccd54df61d60e22c904348d169ca3f53480c/README.md#L120) | Both document tiling terminal panes. Both already appeared on the first shared page. |
| Terminal | Component | 3 [`zellij-org/zellij`](https://github.com/zellij-org/zellij/blob/f9f665b2fd9246c91a6071ac755ba2aca4de28fe/README.md#L42-L48) | 6 [`wezterm/wezterm`](https://github.com/wezterm/wezterm/blob/5bd1a6af071cb65279e1bd0bd2aa2b455adb0050/README.md#L1-L9) | The first mentions floating and stacked panes. Neither excerpt explicitly shows independent shells side by side. |

TUIOS described multiple terminal panes inside an existing terminal,
a [true-color requirement](https://github.com/gaurav-gosain/tuios/blob/7c6bd5370eecf3a76d185dd53636e63b3eec1252/README.md#L170) and [per-pane processes](https://github.com/gaurav-gosain/tuios/blob/7c6bd5370eecf3a76d185dd53636e63b3eec1252/README.md#L214-L218).
It was #10 with either other final query. Gentle Shell described
a separate desktop application with [terminals in one window](https://github.com/gentleman-programming/gentle-shell-gpui/blob/a63cccd54df61d60e22c904348d169ca3f53480c/README.md#L9)
and [login shell support](https://github.com/gentleman-programming/gentle-shell-gpui/blob/a63cccd54df61d60e22c904348d169ca3f53480c/README.md#L129-L131). Both feature results matched
two queries. All ten other reads were absent from the two shared
pages for their task. No qualifying read introduced a new name.

The [ten recorded pages](components.json) were collected anonymously
with `is:public`, one attempt each. The final queries ran in table order
for directories and reverse order for terminals. All ten returned ten
items without partial results. The twelve distinct reads took another
24 requests. All 34 returned HTTP 200. Three excerpts reached the byte
limit (smart-splits, TUIOS, Gentle Shell). No retries or exclusions.
One unblinded reader assessed the evidence. No human utility ratings
or live host conversations were collected.

## Replay the ranks offline

With the locked dependencies installed and Node 22.22 or 24, run from
this directory. The last value is the TUIOS rank or a dash if absent.
The [snapshot fields](README.md#reproduce-without-network-access)
support ranking. Each linked README identifies the separate source
for checking the reading.

```sh
node --experimental-strip-types --input-type=module <<'JS'
import {readFileSync} from 'node:fs';
import {project, unpack} from './score.mjs';
const pages = JSON.parse(readFileSync('components.json'));
for (const id of [80803, 19783]) {
  const [first, second, ...thirds] = pages.filter(p => p.id === id);
  for (const third of thirds) {
    const batches = [first, second, third].map(({query, items}) =>
      ({query, candidates: items.map(unpack)}));
    const shown = [...project(batches, 'standard').shown];
    const names = new Set(third.items.map(([name]) => name.toLowerCase()));
    console.log(id, third.key, shown.filter(n => names.has(n)).slice(0, 2)
      .map(n => [shown.indexOf(n) + 1, n]), shown.indexOf('gaurav-gosain/tuios') + 1 || '-');
  }
}
JS
```

## After scoring

These checks did not change the table. The [Zellij layout guide](https://zellij.dev/documentation/creating-a-layout.html)
shows how to arrange shell panes vertically. [WezTerm's split command](https://wezterm.org/cli/cli/split-pane.html)
can put another shell on the right. These manual pages were read
separately. Neither application was run.

Two additional Linux checks used tools already present on a WSL system.
Neither is credited as a retrieved result.

- With GNU diff 3.10, run `diff -ru --exclude=.git --exclude=node_modules old new`.
  Changes under both excluded names disappeared. Piping the remaining
  output through [Git 2.43.0's diff-highlight](https://github.com/git/git/blob/v2.43.0/contrib/diff-highlight/README)
  marked just `b` and `x` for a nested file changing from `abc` to `axc`.
  With a second line added to the same hunk, the filter printed all three
  changed lines without highlighting. The filter exited 0 even when
  diff returned 1. Equal inputs after exclusions produced no changes.
- In tmux 3.4, two windows each had one pane. Splitting the first
  horizontally with `split-window -h` produced two panes with distinct
  horizontal positions in that window. Sending a different command
  to each shell showed only its own marker in each captured pane.
