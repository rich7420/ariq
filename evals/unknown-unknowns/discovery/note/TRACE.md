# What the chosen projects implement

These are the only two questions with a paired difference in
[README gains](RESULTS.md). After locking the scores we inspected
**all four** projects chosen by Plain or Note on these questions, at
their original commits. We checked code paths without running the
projects or grading any new documents.

## Entering individual assets

On [70273](DOCUMENTS.md#question-70273) both Plain draws and the
first Note draw chose rank 12. The second Note draw chose rank 13.

- **Rank 12, Asset Management App.** The entire README is 211 bytes.
  The server [accepts JSON and mounts an asset route](https://github.com/sureshbabusarathy-hue/asset-management-app/blob/87c7405a78c53057bab98a1b453ca8eecf87929c/asset-v2/backend/server.js#L8-L16).
  The [POST handler](https://github.com/sureshbabusarathy-hue/asset-management-app/blob/87c7405a78c53057bab98a1b453ca8eecf87929c/asset-v2/backend/routes/assets.js#L7-L15) is for administrators and managers.
  It [sets the creator and calls the model with the submitted fields](https://github.com/sureshbabusarathy-hue/asset-management-app/blob/87c7405a78c53057bab98a1b453ca8eecf87929c/asset-v2/backend/controllers/assetController.js#L92-L103).
  A manager's project can also be assigned here.
  The [schema](https://github.com/sureshbabusarathy-hue/asset-management-app/blob/87c7405a78c53057bab98a1b453ca8eecf87929c/asset-v2/backend/models/Asset.js#L22-L56) requires a name, a category such as
  furniture, and a type. Project, state and location are nullable.
  There is no product reference. A [save hook](https://github.com/sureshbabusarathy-hue/asset-management-app/blob/87c7405a78c53057bab98a1b453ca8eecf87929c/asset-v2/backend/models/Asset.js#L58-L64)
  supplies an identifier if absent. This traces an API path. The
  268,954-byte frontend exceeded the file limit.
- **Rank 13, Asset Register.** The [form](https://github.com/lmrkmrcs/asset-register/blob/ae305a382e801523079f80193118de0d8b3f158b/templates/index.html#L9-L24) asks for a tag
  and name. Category and location are text fields. The [route](https://github.com/lmrkmrcs/asset-register/blob/ae305a382e801523079f80193118de0d8b3f158b/app.py#L34-L56)
  checks those first two inputs, supplies defaults and calls
  [a single insert](https://github.com/lmrkmrcs/asset-register/blob/ae305a382e801523079f80193118de0d8b3f158b/db.py#L84-L93). The [table](https://github.com/lmrkmrcs/asset-register/blob/ae305a382e801523079f80193118de0d8b3f158b/schema.sql#L5-L16) requires a
  unique tag and has no product reference.

## Filtering a directed graph in browser JavaScript

On [30918](DOCUMENTS.md#question-30918) both Plain draws chose
rank 7. Both Note draws chose rank 13.

- **Rank 7, Cypher.js.** One README demo returns edges without a
  property restriction. Another filters paths and returns group names.
  The [web demo](https://github.com/niclasko/Cypher.js/blob/1f705d575e46dee470f31e04f34bda8c6db84815/index.html#L25-L36) runs a local engine in a worker. It
  [submits the query](https://github.com/niclasko/Cypher.js/blob/1f705d575e46dee470f31e04f34bda8c6db84815/index.html#L282-L295) and [passes graph results](https://github.com/niclasko/Cypher.js/blob/1f705d575e46dee470f31e04f34bda8c6db84815/index.html#L268-L275)
  to a viewer. The [worker](https://github.com/niclasko/Cypher.js/blob/1f705d575e46dee470f31e04f34bda8c6db84815/js/Cypher.js#L7367-L7380) sends results back to
  [the caller](https://github.com/niclasko/Cypher.js/blob/1f705d575e46dee470f31e04f34bda8c6db84815/js/Cypher.js#L7426-L7466). The engine checks [direction and edge properties](https://github.com/niclasko/Cypher.js/blob/1f705d575e46dee470f31e04f34bda8c6db84815/js/Cypher.js#L357-L405)
  and [binds the matches](https://github.com/niclasko/Cypher.js/blob/1f705d575e46dee470f31e04f34bda8c6db84815/js/Cypher.js#L757-L780). It [projects returned values](https://github.com/niclasko/Cypher.js/blob/1f705d575e46dee470f31e04f34bda8c6db84815/js/Cypher.js#L3518-L3525)
  into [rows and graph objects](https://github.com/niclasko/Cypher.js/blob/1f705d575e46dee470f31e04f34bda8c6db84815/js/Cypher.js#L2682-L2713). The
  [graph result](https://github.com/niclasko/Cypher.js/blob/1f705d575e46dee470f31e04f34bda8c6db84815/js/Cypher.js#L2665-L2672) drops links whose endpoints are
  missing. The [test inputs](https://github.com/niclasko/Cypher.js/blob/1f705d575e46dee470f31e04f34bda8c6db84815/js/Cypher.test.js#L94-L99) include returning both
  endpoints with a relationship. A [separate input](https://github.com/niclasko/Cypher.js/blob/1f705d575e46dee470f31e04f34bda8c6db84815/js/Cypher.test.js#L33-L34)
  constrains the starting node and returns a path length.
  The [minified browser file](https://github.com/niclasko/Cypher.js/blob/1f705d575e46dee470f31e04f34bda8c6db84815/js/Cypher.min.js#L2) also contains the direction,
  property and endpoint checks. We did not establish build equivalence
  or observe a single query performing every step.
- **Rank 13, gRex.** The README shows an outgoing edge traversal
  filtered by ID or weight. The [build script](https://github.com/jbmusso/grex/blob/dcf6202461e27e08955e65f205c1a1a36c4f5e4c/gulpfile.js#L20-L32) bundles
  [a client factory](https://github.com/jbmusso/grex/blob/dcf6202461e27e08955e65f205c1a1a36c4f5e4c/src/grex.js#L14-L18) and [graph and pipeline wrappers](https://github.com/jbmusso/grex/blob/dcf6202461e27e08955e65f205c1a1a36c4f5e4c/src/grex.js#L35-L49).
  The client [accepts wrappers or strings](https://github.com/jbmusso/grex/blob/dcf6202461e27e08955e65f205c1a1a36c4f5e4c/src/rexsterclient.js#L12-L36), [posts a
  script to Rexster](https://github.com/jbmusso/grex/blob/dcf6202461e27e08955e65f205c1a1a36c4f5e4c/src/rexsterclient.js#L61-L83) over HTTP and
  [passes results to a handler](https://github.com/jbmusso/grex/blob/dcf6202461e27e08955e65f205c1a1a36c4f5e4c/src/rexsterclient.js#L93-L107) which
  [returns them by default](https://github.com/jbmusso/grex/blob/dcf6202461e27e08955e65f205c1a1a36c4f5e4c/src/rexsterclient.js#L38-L52). Tests illustrate a
  [vertex lookup](https://github.com/jbmusso/grex/blob/dcf6202461e27e08955e65f205c1a1a36c4f5e4c/test/client.fetch.js#L22-L28) and a [wrapped query](https://github.com/jbmusso/grex/blob/dcf6202461e27e08955e65f205c1a1a36c4f5e4c/test/client.gremlin.js#L82-L88).
  The [script builder and transport](https://github.com/jbmusso/grex/blob/dcf6202461e27e08955e65f205c1a1a36c4f5e4c/package.json#L37-L41) are dependencies.
  The two browser bundles exceeded the file limit. We did not
  verify a browser receiving the filtered edges, server configuration
  or compatibility with a current deployment.

## Separate cost

On 2026-12-27 from 10:58:09 to 10:59:32 UTC, four GitHub tree reads
and 18 file reads returned 23,074 bytes of compact tree JSON and
352,071 source bytes. We limited each project to one tree and eight
regular text files of at most 256 KiB each, counting failed requests.
All returned successfully. Each file matched the Git blob ID and size
in the tree. None of these calls entered any policy or score. The
source check only covers the two cases selected by the difference.
