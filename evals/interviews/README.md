# Would the answer change the search?

A preference is worth asking about when only the user can settle it and the
answer changes what to investigate next. Here is one way to check that in
[standard exploration](../../skills/ariq/SKILL.md). These variants reuse
[one earlier public task](https://softwarerecs.stackexchange.com/q/31096).
The scenario and branches were chosen after reading the search pages.

## Try these requests separately

| Request | Expected questions | Next step |
| --- | --- | --- |
| We use SimpleMDE. Our form must keep the original textarea current as the author types. Which setting handles that? | 0 | Use the stated constraint. Check the setting and propose a test before submit. |
| Does SimpleMDE immediately sync the original textarea by default? | 0 | Look up the default. Asking the author to pick an editing style cannot answer it. |
| Our JavaScript form stores Markdown. We know SimpleMDE and Outline's editor. We have time to prototype one fallback. What else should we try? | 1 | Inspect both approaches first. Ask whether to highlight the source in a textarea or edit formatted text directly. Allow another answer or skip. |

For the third request, compare both choices with a free response ("Just
render a preview") and a skip. On a skip, finish immediately if the evidence
is sufficient. A host can also continue a standard search without assuming
a preference. The equal-budget control broadens the original search to
README text. No question and a skipped question use that same control.

## What this checks

[Recorded results](RESULTS.md) show the branches changed the candidate
lists. The branch with the most new names still leaves Markdown support
open. The broad search already found a plain Markdown editor, and another
option covers both editing modes. Ask about a constraint that matters to
the prototype. Counting different repository names cannot decide that.

To try a candidate, edit a Markdown table, submit the form and compare the
stored source with the intended change. For preview only, keep the original
field and compare the rendered table. No candidate was installed here.

Run `npm test -- test/evals/interviews.test.ts` after `npm ci`. The
[offline replay](../../test/evals/interviews.test.ts) scripts the choices
and reports existing pages to `Explorations`. It does not test a host's
decision to ask, measure useful discoveries or establish user preferences.
