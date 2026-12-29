# Source checks on the remaining obstacles

[Rules fixed before the reads](RECHECK-PLAN.md) · [File choices and digests](recheck.json) ·
[Original readings](DOCUMENTS.md) · [Interpretation](../gaps/batch/README.md#the-other-three-obstacles)

The [original table](outcomes.json) has 142 candidate and question
pairs, including six unavailable in both passes. Four received two
blocked grades. V137 is the [discovery case](../gaps/batch/README.md)
with a separate budget. The other three share two questions. Original
grades are unchanged.

| Candidate | Question | Specific restriction after review | Full alternative demonstrated | Tree bytes | File bytes |
| --- | --- | --- | --- | ---: | ---: |
| V013 | [43222](DOCUMENTS.md#question-43222) | Supported for the save action | Unverified | 4,297 | 90,108 |
| V025 | [85153](DOCUMENTS.md#question-85153) | Installer requirement unresolved | Unverified | 5,513 | 27,696 |
| V110 | [85153](DOCUMENTS.md#question-85153) | Dialog necessity contradicted for a built print page | Unverified | 64,083 | 22,849 |

## V013 · PDF Mithra

The [Windows launcher](https://github.com/drkbhere/pdf-mithra/blob/38b06d004e543a9fdc1487e0c9a795c745d1ad3b/Pdf-Mithra.bat#L8-L40)
opens the application. The [keyword filter](https://github.com/drkbhere/pdf-mithra/blob/38b06d004e543a9fdc1487e0c9a795c745d1ad3b/src/app.py#L710-L739)
can match text, section or color meaning.
[Save](https://github.com/drkbhere/pdf-mithra/blob/38b06d004e543a9fdc1487e0c9a795c745d1ad3b/src/app.py#L1177-L1220)
uses the filtered data, handles JSON, CSV and HTML explicitly and
writes UTF-8 text. The [other branch](https://github.com/drkbhere/pdf-mithra/blob/38b06d004e543a9fdc1487e0c9a795c745d1ad3b/src/app.py#L1137-L1168)
includes a per-document intersection with filtered annotations
and [combined Markdown](https://github.com/drkbhere/pdf-mithra/blob/38b06d004e543a9fdc1487e0c9a795c745d1ad3b/src/extract.py#L730-L746).
No PDF encoder appears in that save path. An unrestricted filename
field does not supply the conversion.

## V025 · Html2Pdf

The [local file branch](https://github.com/netetireallyhuman/html2pdf/blob/02fb30c1be17fbf7d03043f771a6b77688e9d805/H2P/Program.cs#L33-L50)
takes input and output paths. Overwriting an existing destination
prompts unless forced. The [file overload](https://github.com/netetireallyhuman/html2pdf/blob/02fb30c1be17fbf7d03043f771a6b77688e9d805/Html2Pdf/Generator.cs#L72-L76)
passes an absolute URI. The [driver path](https://github.com/netetireallyhuman/html2pdf/blob/02fb30c1be17fbf7d03043f771a6b77688e9d805/Html2Pdf/Generator.cs#L120-L146)
uses ChromeScraper. It [prints to PDF and writes the bytes](https://github.com/netetireallyhuman/html2pdf/blob/02fb30c1be17fbf7d03043f771a6b77688e9d805/Html2Pdf/Generator.cs#L215-L218).
The [build references](https://github.com/netetireallyhuman/html2pdf/blob/02fb30c1be17fbf7d03043f771a6b77688e9d805/Html2Pdf/Html2Pdf.csproj#L26-L43)
include a WebScraper DLL or package and Selenium. This traces the
Chrome dependency. Browser provisioning is outside the three files.
The [README](https://github.com/netetireallyhuman/html2pdf/blob/02fb30c1be17fbf7d03043f771a6b77688e9d805/README.md#L40)
asks for a local installation.

## V110 · MkDocs Print Site

The [build hook](https://github.com/timvink/mkdocs-print-site-plugin/blob/631fb9f40160fa7258018dce40182dab37897aa8/src/mkdocs_print_site_plugin/plugin.py#L288-L313)
writes the combined HTML page. The
[export guide](https://github.com/timvink/mkdocs-print-site-plugin/blob/631fb9f40160fa7258018dce40182dab37897aa8/docs/how-to/export-PDF.md#L20-L40)
documents an unattended Chrome command with an output filename
and a URL for that page. Its [second example](https://github.com/timvink/mkdocs-print-site-plugin/blob/631fb9f40160fa7258018dce40182dab37897aa8/docs/how-to/export-PDF.md#L70-L95)
opens a URL and writes a PDF to a given path.
The [HTML instructions](https://github.com/timvink/mkdocs-print-site-plugin/blob/631fb9f40160fa7258018dce40182dab37897aa8/docs/how-to/export-HTML.md#L14-L25)
use local paths to produce standalone HTML. The reviewed examples
leave the combined requirements of a local HTML input, PDF output
and operation without a mandatory installer unresolved.

## Reproduction

2026-12-29 UTC, research base `4b978adb8475c17bc62a48030a42c2603c6f4ef3`.
The SHA-256 of the plan at launch was
`b63ff02d5e06c9dacf109cf770d56d7a4b198c88be1c45c745762cfe831c7f78`.
GitHub CLI 2.87.3 returned three complete recursive tree listings
(73,893 bytes of JSON). The GitHub connector returned all nine selected
files (140,653 bytes of file content). Every file matched its Git blob
ID and size. No failed or oversized reads, retries, target executions or
reader model trials.

From this directory run `node recheck.mjs` to check the selection and
totals offline. To check the source bytes too, place each file from the
[manifest](recheck.json) under `root/ID/path` using the listed revision.
For example, with a local checkout of PDF Mithra and a new scratch directory

```sh
mkdir -p "$root/V013/src"
git -C "$mithra" show 38b06d004e543a9fdc1487e0c9a795c745d1ad3b:src/app.py > "$root/V013/src/app.py"
```

After restoring all nine files, run `node recheck.mjs "$root"`. Source
verification checks bytes and SHA-256. The behavioral readings above
are manual.
