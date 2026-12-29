# What did the default read leave out?

The [prior PDF answer](../answers.jsonl#L8) cited a double-tap handler.
On this 495-line file the default `ariq_read_file` reply ended at
line 400. It included the [registration](https://github.com/scroco/xanpdfscrollview/blob/604ff6b06e800bce90ff5264b4aba51d3139331a/Classes/XANPDFScrollView.m#L269-L284).
The [action](https://github.com/scroco/xanpdfscrollview/blob/604ff6b06e800bce90ff5264b4aba51d3139331a/Classes/XANPDFScrollView.m#L478-L492)
was in the remaining 95 lines.

**For this file a single 600-line request contains every citation.**
The line cap is applied [after the application charges the loaded file](https://github.com/rich7420/ariq/blob/9a461f32af1bda0e7cf0552fe83a59e735771a39/src/application/read-file.ts#L244-L250).
It charged the same 14,156 bytes for either first read. Continuing
after the default read brought the session charge to 28,312 bytes.
A caller that stops at 400 sends less content to its reader.

This diagnostic measures citation coverage through the actual MCP
server with a local Contents response. The complete file fits the byte
limit. Different files may reach that limit before the line limit.
The later slice ending at EOF also returned `truncated: false` despite
starting at line 96. Check both endpoints when combining passages.

[Execution and counts](RESULTS.md) · [Recorded output](results.json) ·
[Plan](PLAN.md)

## Reproduce

Use a separate checkout of [9a461f3](https://github.com/rich7420/ariq/commit/9a461f32af1bda0e7cf0552fe83a59e735771a39)
for the application. Run `npm ci && npm run build` there using Node
24.24.0 and npm 11.21.3. The driver checks the bundle against the
[earlier capture](../../fuzz/results.json). Set `app` to the built
checkout and `work` to an empty directory. Run from this folder in
the research checkout.

```sh
shasum -a 256 -c FROZEN.sha256
curl -fsS https://raw.githubusercontent.com/scroco/xanpdfscrollview/604ff6b06e800bce90ff5264b4aba51d3139331a/Classes/XANPDFScrollView.m -o "$work/view.m"
node run.mjs "$app" "$work/view.m" > "$work/result.json" &&
  cmp "$work/result.json" results.json
```

With the pinned input already present, the replay is offline. To
retain raw messages pass a new file path as a third argument.
No candidate code runs. The 96 windows all concern a single example.
They do not estimate the chance that an agent finds the handler or
show that a reader needs every cited line to reach a conclusion.
