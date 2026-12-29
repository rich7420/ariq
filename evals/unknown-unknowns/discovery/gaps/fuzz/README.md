# Does filtering evidence hide an open question?

[PR 43](https://github.com/handsomepidian9527/ariq/pull/43) kept the
same checks and links in all 768 generated histories. In 493 limited
reports at least one conflict had **neither side visible** in the
evidence list. The check still listed both sets of receipt IDs.
A client can tell when it needs the underlying passages even when
the visible examples look decisive.

[Plan](PLAN.md) · [Run counts and digests](results.json) ·
[Execution record](RESULTS.md)

For example, run seed 13, index 0. The final selection shows e8, e2 and
e3. Only e8 supports chart export. The report still marks a conflict,
citing e1 and e7 against it. Table export stays supported and offline
table use stays open. The source contents and judgments are synthetic.

This also checks rollback. Each history ran again with an extra
two-row batch whose first row would register a new passage and check.
Every batch was rejected for its second row. Every subsequent reply
matched the run without that batch.

## Replay

Use the research checkout for the scripts and an isolated checkout of
[9a461f3](https://github.com/rich7420/ariq/commit/9a461f32af1bda0e7cf0552fe83a59e735771a39)
for the notebook. Set `app` to that checkout. Build once with
`npm ci && npm run build` there. From this directory on Node 24 run

```sh
shasum -a 256 -c FROZEN.sha256
node run.mjs "$app" 13 0 --trace
node run.mjs "$app" 2>observed.json
diff results.json observed.json
node run.mjs "$app" --trace | node visibility.mjs
```

The driver receives only generated observations. The last two runs each
use all three seeds. The trace contains requests and response bodies in
dispatch order with the driver's session placeholder, omitting random
session IDs, timing and transport metadata. Each SHA-256 in
[results.json](results.json) covers one seed's newline-terminated trace
lines. The runner checks the server's startup digest against the file on
disk. Compare both the release revision and the build digest before
comparing results. The build digest can depend on the build environment.

This is a bounded functional check on one server revision. It covers
host-supplied links, one persistent lead, short interviews and two
host-reported search outcomes per session. It cannot tell if a host missed an
entire requirement, misread a passage or should have looked elsewhere.
For the reading task see [the study of missing evidence](../README.md).
