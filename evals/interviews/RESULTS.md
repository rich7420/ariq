# D46 replay observations

On 2026-12-26 the replay used the first five names from each of five
[recorded GitHub searches](../unknown-unknowns/data/dev-results.json)
at `cdfdf30`. [The original run](../unknown-unknowns/RESULTS.md) used
ten-result pages. This replay made zero network calls. Counts below use
case-insensitive full repository names in the session's full evidence list.

Every path starts with `markdown editor javascript`. Neutral means the
same terms with `in:name,description,topics,readme`. Added counts names
absent from the initial page. Exclusive counts names absent from both the
initial and neutral pages. The free response changes the task to preview.

| Path | Questions | Pages | Next query | Added | Exclusive |
| --- | ---: | ---: | --- | ---: | ---: |
| Settled request or factual lookup | 0 | 1 | — | 0 | 0 |
| Skip and finish | 1 | 1 | — | 0 | 0 |
| Continue without asking | 0 | 2 | Neutral | 2 | 0 |
| Skip and continue | 1 | 2 | Neutral | 2 | 0 |
| Source text | 1 | 2 | `code highlighting textarea` | 5 | 5 |
| Formatted text | 1 | 2 | `wysiwyg markdown editor` | 4 | 3 |
| Preview only | 1 | 2 | `topic:gfm` | 4 | 4 |

The two neutral paths returned the same evidence URLs. Continuing without
a question took four calls to `ariq_explore`. Asking, skipping and continuing
took six. Both include one call to upgrade the two initial leads.

## Separate README checks

The replay upgrades one initial receipt for the first two requests and two
for the fallback scenario. The initial documents were checked at these pins.

- Rank 1 [SimpleMDE](https://github.com/sparksuite/simplemde-markdown-editor/blob/6abda7ab68cc20f4aca870eb243747951b90ab04/README.md#L80-L81)
  documents immediate textarea synchronization with `forceSync`, off by default.
- Rank 5 [Outline](https://github.com/outline/rich-markdown-editor/blob/be1b9426a292fd41beb4db8d70d6695a9416dbea/README.md#L8-L10)
  documents visual editing and plain Markdown output.

The first result on each follow-up page was checked separately, outside
the replay. The session retains new follow-up names as leads.

- Neutral [lepture/editor](https://github.com/lepture/editor/blob/7cc8fe036ed0b6b90b8eb0894590fc15a6cb1abf/README.md#L9-L38)
  describes plain Markdown editing in place of a textarea.
- Source [React Textarea Code Editor](https://github.com/uiwjs/react-textarea-code-editor/blob/ac6b7f84ff99cfb326a43a446841f69b525e7be9/README.md#L54-L94)
  documents highlighting and a JavaScript example with an on-change handler.
- Formatted [TOAST UI Editor](https://github.com/nhn/tui.editor/blob/892eb6f7941a77f12bab9bee80d01d048ce42907/README.md#L56-L76)
  lists Markdown editing, preview and visual table editing.
- Preview [Marked](https://github.com/markedjs/marked/blob/ccc160aa3bc65539b516d90ebcd903cd009c7c6f/README.md#L85-L102)
  shows conversion of Markdown to HTML in the browser.
