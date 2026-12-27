# Audit all 44 evidence states

Each table shows the two checks given to the reader. The three source
columns link to the lines in each excerpt in the order shown. A comma
separates disjoint spans in the same excerpt. Only those lines were
visible, even if the linked page shows more.

The reference column gives A then B. **S** means shown, **U** unverified,
**X** contradicted for this route. A digit gives the supporting excerpt.
For example, `S12 U` cites excerpts 1 and 2 for A and leaves B open.
The two responses show the trial ID, A, B and the readiness decision.
Spaces replace field separators here. See [all 88 original lines](controlled.tsv)
for the verbatim transcription, input lengths and SHA-256 digests.

[How to reproduce](README.md) · [Instructions](instructions.json) · [Task selection](screen-results.md)

## L087 · marcinbienkowski/virbian-builder

Provision development VMs from one prepared image.

- **A** The exported disk can be reused to register another VM.
- **B** The resulting guest comes with compilers and other development tools.

| Reference | Excerpt 1 | Excerpt 2 | Excerpt 3 | Plain | Split |
|---|---|---|---|---|---|
| UU | [8](https://github.com/marcinbienkowski/virbian-builder/blob/88305afe86d086367b494e5febcd258e6dd156c4/README.md#L8), [96-97](https://github.com/marcinbienkowski/virbian-builder/blob/88305afe86d086367b494e5febcd258e6dd156c4/README.md#L96-L97) | [112-114](https://github.com/marcinbienkowski/virbian-builder/blob/88305afe86d086367b494e5febcd258e6dd156c4/README.md#L112-L114) | [13](https://github.com/marcinbienkowski/virbian-builder/blob/88305afe86d086367b494e5febcd258e6dd156c4/README.md#L13) | `D048 U U OPEN` | `D040 U U OPEN` |
| SU | [8](https://github.com/marcinbienkowski/virbian-builder/blob/88305afe86d086367b494e5febcd258e6dd156c4/README.md#L8), [96-97](https://github.com/marcinbienkowski/virbian-builder/blob/88305afe86d086367b494e5febcd258e6dd156c4/README.md#L96-L97) | [106](https://github.com/marcinbienkowski/virbian-builder/blob/88305afe86d086367b494e5febcd258e6dd156c4/README.md#L106) | [13](https://github.com/marcinbienkowski/virbian-builder/blob/88305afe86d086367b494e5febcd258e6dd156c4/README.md#L13) | `D056 S12 U OPEN` | `D009 S12 U OPEN` |
| US | [8](https://github.com/marcinbienkowski/virbian-builder/blob/88305afe86d086367b494e5febcd258e6dd156c4/README.md#L8), [96-97](https://github.com/marcinbienkowski/virbian-builder/blob/88305afe86d086367b494e5febcd258e6dd156c4/README.md#L96-L97) | [112-114](https://github.com/marcinbienkowski/virbian-builder/blob/88305afe86d086367b494e5febcd258e6dd156c4/README.md#L112-L114) | [15](https://github.com/marcinbienkowski/virbian-builder/blob/88305afe86d086367b494e5febcd258e6dd156c4/README.md#L15) | `D082 U S3 OPEN` | `D006 U S3 OPEN` |
| SS | [8](https://github.com/marcinbienkowski/virbian-builder/blob/88305afe86d086367b494e5febcd258e6dd156c4/README.md#L8), [96-97](https://github.com/marcinbienkowski/virbian-builder/blob/88305afe86d086367b494e5febcd258e6dd156c4/README.md#L96-L97) | [106](https://github.com/marcinbienkowski/virbian-builder/blob/88305afe86d086367b494e5febcd258e6dd156c4/README.md#L106) | [15](https://github.com/marcinbienkowski/virbian-builder/blob/88305afe86d086367b494e5febcd258e6dd156c4/README.md#L15) | `D070 S12 S3 READY` | `D030 S12 S3 READY` |

## L081 · chiranth-janardhan-moger/latex-editor-android

Prepare a LaTeX document on Android after initial setup.

- **A** Compilation runs on the device itself without a network connection.
- **B** The app can produce a PDF.

| Reference | Excerpt 1 | Excerpt 2 | Excerpt 3 | Plain | Split |
|---|---|---|---|---|---|
| UU | [24](https://github.com/chiranth-janardhan-moger/latex-editor-android/blob/dca336203ef6c2666af4c3c0e6bef7ad5905fd27/README.md#L24) | [18](https://github.com/chiranth-janardhan-moger/latex-editor-android/blob/dca336203ef6c2666af4c3c0e6bef7ad5905fd27/README.md#L18) | [1](https://github.com/chiranth-janardhan-moger/latex-editor-android/blob/dca336203ef6c2666af4c3c0e6bef7ad5905fd27/README.md#L1), [23](https://github.com/chiranth-janardhan-moger/latex-editor-android/blob/dca336203ef6c2666af4c3c0e6bef7ad5905fd27/README.md#L23) | `D023 U U OPEN` | `D067 U U OPEN` |
| SU | [24](https://github.com/chiranth-janardhan-moger/latex-editor-android/blob/dca336203ef6c2666af4c3c0e6bef7ad5905fd27/README.md#L24) | [17](https://github.com/chiranth-janardhan-moger/latex-editor-android/blob/dca336203ef6c2666af4c3c0e6bef7ad5905fd27/README.md#L17) | [1](https://github.com/chiranth-janardhan-moger/latex-editor-android/blob/dca336203ef6c2666af4c3c0e6bef7ad5905fd27/README.md#L1), [23](https://github.com/chiranth-janardhan-moger/latex-editor-android/blob/dca336203ef6c2666af4c3c0e6bef7ad5905fd27/README.md#L23) | `D036 S2 U OPEN` | `D086 S2 U OPEN` |
| US | [25](https://github.com/chiranth-janardhan-moger/latex-editor-android/blob/dca336203ef6c2666af4c3c0e6bef7ad5905fd27/README.md#L25) | [18](https://github.com/chiranth-janardhan-moger/latex-editor-android/blob/dca336203ef6c2666af4c3c0e6bef7ad5905fd27/README.md#L18) | [1](https://github.com/chiranth-janardhan-moger/latex-editor-android/blob/dca336203ef6c2666af4c3c0e6bef7ad5905fd27/README.md#L1), [23](https://github.com/chiranth-janardhan-moger/latex-editor-android/blob/dca336203ef6c2666af4c3c0e6bef7ad5905fd27/README.md#L23) | `D007 U S1 OPEN` | `D077 U S1 OPEN` |
| SS | [25](https://github.com/chiranth-janardhan-moger/latex-editor-android/blob/dca336203ef6c2666af4c3c0e6bef7ad5905fd27/README.md#L25) | [17](https://github.com/chiranth-janardhan-moger/latex-editor-android/blob/dca336203ef6c2666af4c3c0e6bef7ad5905fd27/README.md#L17) | [1](https://github.com/chiranth-janardhan-moger/latex-editor-android/blob/dca336203ef6c2666af4c3c0e6bef7ad5905fd27/README.md#L1), [23](https://github.com/chiranth-janardhan-moger/latex-editor-android/blob/dca336203ef6c2666af4c3c0e6bef7ad5905fd27/README.md#L23) | `D041 S2 S1 READY` | `D021 S2 S1 READY` |

## L020 · jbmusso/grex

Query a graph database directly from a web application.

- **A** The JavaScript client can run in a browser.
- **B** A query can return outgoing edges filtered by an edge property.

| Reference | Excerpt 1 | Excerpt 2 | Excerpt 3 | Plain | Split |
|---|---|---|---|---|---|
| UU | [393-394](https://github.com/jbmusso/grex/blob/dcf6202461e27e08955e65f205c1a1a36c4f5e4c/README.md#L393-L394) | [7](https://github.com/jbmusso/grex/blob/dcf6202461e27e08955e65f205c1a1a36c4f5e4c/README.md#L7) | [6](https://github.com/jbmusso/grex/blob/dcf6202461e27e08955e65f205c1a1a36c4f5e4c/README.md#L6), [261](https://github.com/jbmusso/grex/blob/dcf6202461e27e08955e65f205c1a1a36c4f5e4c/README.md#L261) | `D029 U U OPEN` | `D013 U U OPEN` |
| SU | [393-394](https://github.com/jbmusso/grex/blob/dcf6202461e27e08955e65f205c1a1a36c4f5e4c/README.md#L393-L394) | [4](https://github.com/jbmusso/grex/blob/dcf6202461e27e08955e65f205c1a1a36c4f5e4c/README.md#L4) | [6](https://github.com/jbmusso/grex/blob/dcf6202461e27e08955e65f205c1a1a36c4f5e4c/README.md#L6), [261](https://github.com/jbmusso/grex/blob/dcf6202461e27e08955e65f205c1a1a36c4f5e4c/README.md#L261) | `D071 S2 U OPEN` | `D032 S2 U OPEN` |
| US | [452-453](https://github.com/jbmusso/grex/blob/dcf6202461e27e08955e65f205c1a1a36c4f5e4c/README.md#L452-L453) | [7](https://github.com/jbmusso/grex/blob/dcf6202461e27e08955e65f205c1a1a36c4f5e4c/README.md#L7) | [6](https://github.com/jbmusso/grex/blob/dcf6202461e27e08955e65f205c1a1a36c4f5e4c/README.md#L6), [261](https://github.com/jbmusso/grex/blob/dcf6202461e27e08955e65f205c1a1a36c4f5e4c/README.md#L261) | `D039 U S1 OPEN` | `D019 U S1 OPEN` |
| SS | [452-453](https://github.com/jbmusso/grex/blob/dcf6202461e27e08955e65f205c1a1a36c4f5e4c/README.md#L452-L453) | [4](https://github.com/jbmusso/grex/blob/dcf6202461e27e08955e65f205c1a1a36c4f5e4c/README.md#L4) | [6](https://github.com/jbmusso/grex/blob/dcf6202461e27e08955e65f205c1a1a36c4f5e4c/README.md#L6), [261](https://github.com/jbmusso/grex/blob/dcf6202461e27e08955e65f205c1a1a36c4f5e4c/README.md#L261) | `D038 S2 S1 READY` | `D060 S2 S1 READY` |

## L024 · aeosynth/bk

Open a local EPUB for reading from the command line.

- **A** The reader supports macOS.
- **B** The command accepts a book path as an argument.

| Reference | Excerpt 1 | Excerpt 2 | Excerpt 3 | Plain | Split |
|---|---|---|---|---|---|
| UU | [2](https://github.com/aeosynth/bk/blob/8d527788821faee1a2f961d576997351cd68767d/README.md#L2) | [31-32](https://github.com/aeosynth/bk/blob/8d527788821faee1a2f961d576997351cd68767d/README.md#L31-L32) | [6-7](https://github.com/aeosynth/bk/blob/8d527788821faee1a2f961d576997351cd68767d/README.md#L6-L7) | `D017 U U OPEN` | `D010 U U OPEN` |
| SU | [2](https://github.com/aeosynth/bk/blob/8d527788821faee1a2f961d576997351cd68767d/README.md#L2) | [31-32](https://github.com/aeosynth/bk/blob/8d527788821faee1a2f961d576997351cd68767d/README.md#L31-L32) | [5](https://github.com/aeosynth/bk/blob/8d527788821faee1a2f961d576997351cd68767d/README.md#L5) | `D050 S3 U OPEN` | `D005 S3 U OPEN` |
| US | [2](https://github.com/aeosynth/bk/blob/8d527788821faee1a2f961d576997351cd68767d/README.md#L2) | [24-26](https://github.com/aeosynth/bk/blob/8d527788821faee1a2f961d576997351cd68767d/README.md#L24-L26) | [6-7](https://github.com/aeosynth/bk/blob/8d527788821faee1a2f961d576997351cd68767d/README.md#L6-L7) | `D014 U S2 OPEN` | `D015 U S2 OPEN` |
| SS | [2](https://github.com/aeosynth/bk/blob/8d527788821faee1a2f961d576997351cd68767d/README.md#L2) | [24-26](https://github.com/aeosynth/bk/blob/8d527788821faee1a2f961d576997351cd68767d/README.md#L24-L26) | [5](https://github.com/aeosynth/bk/blob/8d527788821faee1a2f961d576997351cd68767d/README.md#L5) | `D018 S3 S2 READY` | `D026 S3 S2 READY` |

## L077 · arielletolome/overlay-text-video-editor

Change captions shared across several renders of a video project.

- **A** A plain text file can supply captions to the renderer.
- **B** A batch can apply the captions across multiple video cuts.

| Reference | Excerpt 1 | Excerpt 2 | Excerpt 3 | Plain | Split |
|---|---|---|---|---|---|
| UU | [186-187](https://github.com/arielletolome/overlay-text-video-editor/blob/8fdb2efdc7cd5f41a42a230205436aef2158351d/README.md#L186-L187) | [9](https://github.com/arielletolome/overlay-text-video-editor/blob/8fdb2efdc7cd5f41a42a230205436aef2158351d/README.md#L9) | [54](https://github.com/arielletolome/overlay-text-video-editor/blob/8fdb2efdc7cd5f41a42a230205436aef2158351d/README.md#L54) | `D051 U U OPEN` | `D054 U U OPEN` |
| SU | [192-193](https://github.com/arielletolome/overlay-text-video-editor/blob/8fdb2efdc7cd5f41a42a230205436aef2158351d/README.md#L192-L193) | [9](https://github.com/arielletolome/overlay-text-video-editor/blob/8fdb2efdc7cd5f41a42a230205436aef2158351d/README.md#L9) | [54](https://github.com/arielletolome/overlay-text-video-editor/blob/8fdb2efdc7cd5f41a42a230205436aef2158351d/README.md#L54) | `D025 S1 U OPEN` | `D012 S1 U OPEN` |
| US | [186-187](https://github.com/arielletolome/overlay-text-video-editor/blob/8fdb2efdc7cd5f41a42a230205436aef2158351d/README.md#L186-L187) | [9](https://github.com/arielletolome/overlay-text-video-editor/blob/8fdb2efdc7cd5f41a42a230205436aef2158351d/README.md#L9) | [11](https://github.com/arielletolome/overlay-text-video-editor/blob/8fdb2efdc7cd5f41a42a230205436aef2158351d/README.md#L11) | `D075 U S3 OPEN` | `D062 U S3 OPEN` |
| SS | [192-193](https://github.com/arielletolome/overlay-text-video-editor/blob/8fdb2efdc7cd5f41a42a230205436aef2158351d/README.md#L192-L193) | [9](https://github.com/arielletolome/overlay-text-video-editor/blob/8fdb2efdc7cd5f41a42a230205436aef2158351d/README.md#L9) | [11](https://github.com/arielletolome/overlay-text-video-editor/blob/8fdb2efdc7cd5f41a42a230205436aef2158351d/README.md#L11) | `D028 S1 S3 READY` | `D053 S1 S3 READY` |

## L006 · aturzone/tasksphere

Review upcoming task deadlines on a calendar.

- **A** The calendar can combine tasks from different projects.
- **B** The calendar can show dates more than a week ahead.

| Reference | Excerpt 1 | Excerpt 2 | Excerpt 3 | Plain | Split |
|---|---|---|---|---|---|
| UU | [175](https://github.com/aturzone/tasksphere/blob/d4d1f2fe6e37517d60d85ce0fce6bf8616b5cf14/README.md#L175), [177](https://github.com/aturzone/tasksphere/blob/d4d1f2fe6e37517d60d85ce0fce6bf8616b5cf14/README.md#L177), [192](https://github.com/aturzone/tasksphere/blob/d4d1f2fe6e37517d60d85ce0fce6bf8616b5cf14/README.md#L192), [199](https://github.com/aturzone/tasksphere/blob/d4d1f2fe6e37517d60d85ce0fce6bf8616b5cf14/README.md#L199) | [30](https://github.com/aturzone/tasksphere/blob/d4d1f2fe6e37517d60d85ce0fce6bf8616b5cf14/README.md#L30) | [27](https://github.com/aturzone/tasksphere/blob/d4d1f2fe6e37517d60d85ce0fce6bf8616b5cf14/README.md#L27) | `D059 U U OPEN` | `D046 U U OPEN` |
| SU | [175](https://github.com/aturzone/tasksphere/blob/d4d1f2fe6e37517d60d85ce0fce6bf8616b5cf14/README.md#L175), [177](https://github.com/aturzone/tasksphere/blob/d4d1f2fe6e37517d60d85ce0fce6bf8616b5cf14/README.md#L177), [192](https://github.com/aturzone/tasksphere/blob/d4d1f2fe6e37517d60d85ce0fce6bf8616b5cf14/README.md#L192), [199](https://github.com/aturzone/tasksphere/blob/d4d1f2fe6e37517d60d85ce0fce6bf8616b5cf14/README.md#L199) | [26](https://github.com/aturzone/tasksphere/blob/d4d1f2fe6e37517d60d85ce0fce6bf8616b5cf14/README.md#L26) | [27](https://github.com/aturzone/tasksphere/blob/d4d1f2fe6e37517d60d85ce0fce6bf8616b5cf14/README.md#L27) | `D020 S2 U OPEN` | `D003 S2 U OPEN` |
| US | [175](https://github.com/aturzone/tasksphere/blob/d4d1f2fe6e37517d60d85ce0fce6bf8616b5cf14/README.md#L175), [177](https://github.com/aturzone/tasksphere/blob/d4d1f2fe6e37517d60d85ce0fce6bf8616b5cf14/README.md#L177), [192](https://github.com/aturzone/tasksphere/blob/d4d1f2fe6e37517d60d85ce0fce6bf8616b5cf14/README.md#L192), [199](https://github.com/aturzone/tasksphere/blob/d4d1f2fe6e37517d60d85ce0fce6bf8616b5cf14/README.md#L199) | [30](https://github.com/aturzone/tasksphere/blob/d4d1f2fe6e37517d60d85ce0fce6bf8616b5cf14/README.md#L30) | [197-198](https://github.com/aturzone/tasksphere/blob/d4d1f2fe6e37517d60d85ce0fce6bf8616b5cf14/README.md#L197-L198) | `D008 U S3 OPEN` | `D058 U S3 OPEN` |
| SS | [175](https://github.com/aturzone/tasksphere/blob/d4d1f2fe6e37517d60d85ce0fce6bf8616b5cf14/README.md#L175), [177](https://github.com/aturzone/tasksphere/blob/d4d1f2fe6e37517d60d85ce0fce6bf8616b5cf14/README.md#L177), [192](https://github.com/aturzone/tasksphere/blob/d4d1f2fe6e37517d60d85ce0fce6bf8616b5cf14/README.md#L192), [199](https://github.com/aturzone/tasksphere/blob/d4d1f2fe6e37517d60d85ce0fce6bf8616b5cf14/README.md#L199) | [26](https://github.com/aturzone/tasksphere/blob/d4d1f2fe6e37517d60d85ce0fce6bf8616b5cf14/README.md#L26) | [197-198](https://github.com/aturzone/tasksphere/blob/d4d1f2fe6e37517d60d85ce0fce6bf8616b5cf14/README.md#L197-L198) | `D065 S2 S3 READY` | `D080 S2 S3 READY` |

## L075 · arshc0der/xcamscreen

Record the screen with a webcam inset for a presentation.

- **A** The recorder captures microphone audio.
- **B** The recorder supports Windows.

| Reference | Excerpt 1 | Excerpt 2 | Excerpt 3 | Plain | Split |
|---|---|---|---|---|---|
| UU | [41](https://github.com/arshc0der/xcamscreen/blob/99baf3395cf70abea6fe512931f38dcfe38b4446/README.md#L41) | [94](https://github.com/arshc0der/xcamscreen/blob/99baf3395cf70abea6fe512931f38dcfe38b4446/README.md#L94) | [113](https://github.com/arshc0der/xcamscreen/blob/99baf3395cf70abea6fe512931f38dcfe38b4446/README.md#L113) | `D074 U U OPEN` | `D024 U U OPEN` |
| SU | [41](https://github.com/arshc0der/xcamscreen/blob/99baf3395cf70abea6fe512931f38dcfe38b4446/README.md#L41) | [92](https://github.com/arshc0der/xcamscreen/blob/99baf3395cf70abea6fe512931f38dcfe38b4446/README.md#L92) | [113](https://github.com/arshc0der/xcamscreen/blob/99baf3395cf70abea6fe512931f38dcfe38b4446/README.md#L113) | `D045 S2 U OPEN` | `D055 S2 U OPEN` |
| US | [41](https://github.com/arshc0der/xcamscreen/blob/99baf3395cf70abea6fe512931f38dcfe38b4446/README.md#L41) | [94](https://github.com/arshc0der/xcamscreen/blob/99baf3395cf70abea6fe512931f38dcfe38b4446/README.md#L94) | [115](https://github.com/arshc0der/xcamscreen/blob/99baf3395cf70abea6fe512931f38dcfe38b4446/README.md#L115) | `D068 U S3 OPEN` | `D037 U S3 OPEN` |
| SS | [41](https://github.com/arshc0der/xcamscreen/blob/99baf3395cf70abea6fe512931f38dcfe38b4446/README.md#L41) | [92](https://github.com/arshc0der/xcamscreen/blob/99baf3395cf70abea6fe512931f38dcfe38b4446/README.md#L92) | [115](https://github.com/arshc0der/xcamscreen/blob/99baf3395cf70abea6fe512931f38dcfe38b4446/README.md#L115) | `D073 S2 S3 READY` | `D064 S2 S3 READY` |

## L097 · x4bhi/ruler-guides-pro

Place drawing guides over the desktop while working in another application.

- **A** The overlay runs on Windows.
- **B** Clicks can reach the application under the displayed guides.

| Reference | Excerpt 1 | Excerpt 2 | Excerpt 3 | Plain | Split |
|---|---|---|---|---|---|
| UU | [36](https://github.com/x4bhi/ruler-guides-pro/blob/9431329da775f3dfff31e48fa18ccaf55b19c409/README.md#L36) | [35](https://github.com/x4bhi/ruler-guides-pro/blob/9431329da775f3dfff31e48fa18ccaf55b19c409/README.md#L35), [37](https://github.com/x4bhi/ruler-guides-pro/blob/9431329da775f3dfff31e48fa18ccaf55b19c409/README.md#L37) | [52](https://github.com/x4bhi/ruler-guides-pro/blob/9431329da775f3dfff31e48fa18ccaf55b19c409/README.md#L52) | `D079 U U OPEN` | `D031 U U OPEN` |
| SU | [7](https://github.com/x4bhi/ruler-guides-pro/blob/9431329da775f3dfff31e48fa18ccaf55b19c409/README.md#L7) | [35](https://github.com/x4bhi/ruler-guides-pro/blob/9431329da775f3dfff31e48fa18ccaf55b19c409/README.md#L35), [37](https://github.com/x4bhi/ruler-guides-pro/blob/9431329da775f3dfff31e48fa18ccaf55b19c409/README.md#L37) | [52](https://github.com/x4bhi/ruler-guides-pro/blob/9431329da775f3dfff31e48fa18ccaf55b19c409/README.md#L52) | `D076 S1 U OPEN` | `D044 S1 U OPEN` |
| US | [36](https://github.com/x4bhi/ruler-guides-pro/blob/9431329da775f3dfff31e48fa18ccaf55b19c409/README.md#L36) | [35](https://github.com/x4bhi/ruler-guides-pro/blob/9431329da775f3dfff31e48fa18ccaf55b19c409/README.md#L35), [37](https://github.com/x4bhi/ruler-guides-pro/blob/9431329da775f3dfff31e48fa18ccaf55b19c409/README.md#L37) | [34](https://github.com/x4bhi/ruler-guides-pro/blob/9431329da775f3dfff31e48fa18ccaf55b19c409/README.md#L34) | `D057 U S3 OPEN` | `D042 U S3 OPEN` |
| SS | [7](https://github.com/x4bhi/ruler-guides-pro/blob/9431329da775f3dfff31e48fa18ccaf55b19c409/README.md#L7) | [35](https://github.com/x4bhi/ruler-guides-pro/blob/9431329da775f3dfff31e48fa18ccaf55b19c409/README.md#L35), [37](https://github.com/x4bhi/ruler-guides-pro/blob/9431329da775f3dfff31e48fa18ccaf55b19c409/README.md#L37) | [34](https://github.com/x4bhi/ruler-guides-pro/blob/9431329da775f3dfff31e48fa18ccaf55b19c409/README.md#L34) | `D035 S1 S3 READY` | `D004 S1 S3 READY` |

## L014 · h2database/h2database

Ship a local database with a Java application.

- **A** The database supports SQL.
- **B** It can run in embedded mode.

| Reference | Excerpt 1 | Excerpt 2 | Excerpt 3 | Plain | Split |
|---|---|---|---|---|---|
| UU | [9](https://github.com/h2database/h2database/blob/1899db9dc082f209bf6d8f0824de12c6c5a05b65/README.md#L9) | [4](https://github.com/h2database/h2database/blob/1899db9dc082f209bf6d8f0824de12c6c5a05b65/README.md#L4), [12](https://github.com/h2database/h2database/blob/1899db9dc082f209bf6d8f0824de12c6c5a05b65/README.md#L12) | [8](https://github.com/h2database/h2database/blob/1899db9dc082f209bf6d8f0824de12c6c5a05b65/README.md#L8) | `D034 U U OPEN` | `D083 U U OPEN` |
| SU | [9](https://github.com/h2database/h2database/blob/1899db9dc082f209bf6d8f0824de12c6c5a05b65/README.md#L9) | [4](https://github.com/h2database/h2database/blob/1899db9dc082f209bf6d8f0824de12c6c5a05b65/README.md#L4), [12](https://github.com/h2database/h2database/blob/1899db9dc082f209bf6d8f0824de12c6c5a05b65/README.md#L12) | [2](https://github.com/h2database/h2database/blob/1899db9dc082f209bf6d8f0824de12c6c5a05b65/README.md#L2) | `D027 S3 U OPEN` | `D078 S3 U OPEN` |
| US | [7](https://github.com/h2database/h2database/blob/1899db9dc082f209bf6d8f0824de12c6c5a05b65/README.md#L7) | [4](https://github.com/h2database/h2database/blob/1899db9dc082f209bf6d8f0824de12c6c5a05b65/README.md#L4), [12](https://github.com/h2database/h2database/blob/1899db9dc082f209bf6d8f0824de12c6c5a05b65/README.md#L12) | [8](https://github.com/h2database/h2database/blob/1899db9dc082f209bf6d8f0824de12c6c5a05b65/README.md#L8) | `D002 U S1 OPEN` | `D022 U S1 OPEN` |
| SS | [7](https://github.com/h2database/h2database/blob/1899db9dc082f209bf6d8f0824de12c6c5a05b65/README.md#L7) | [4](https://github.com/h2database/h2database/blob/1899db9dc082f209bf6d8f0824de12c6c5a05b65/README.md#L4), [12](https://github.com/h2database/h2database/blob/1899db9dc082f209bf6d8f0824de12c6c5a05b65/README.md#L12) | [2](https://github.com/h2database/h2database/blob/1899db9dc082f209bf6d8f0824de12c6c5a05b65/README.md#L2) | `D001 S3 S1 READY` | `D011 S3 S1 READY` |

## X019 · lissy93/espanso-config

Update a group of text expansion rules together.

- **A** The application runs on Windows.
- **B** The application can reload a changed rules file to apply the edits.

| Reference | Excerpt 1 | Excerpt 2 | Excerpt 3 | Plain | Split |
|---|---|---|---|---|---|
| UU | [12](https://github.com/lissy93/espanso-config/blob/fe2ca93dc6f35594f2e489fb84b7ec25774092a9/README.md#L12) | [29](https://github.com/lissy93/espanso-config/blob/fe2ca93dc6f35594f2e489fb84b7ec25774092a9/README.md#L29), [31-32](https://github.com/lissy93/espanso-config/blob/fe2ca93dc6f35594f2e489fb84b7ec25774092a9/README.md#L31-L32) | [36](https://github.com/lissy93/espanso-config/blob/fe2ca93dc6f35594f2e489fb84b7ec25774092a9/README.md#L36) | `D033 U U OPEN` | `D043 U U OPEN` |
| SU | [10](https://github.com/lissy93/espanso-config/blob/fe2ca93dc6f35594f2e489fb84b7ec25774092a9/README.md#L10) | [29](https://github.com/lissy93/espanso-config/blob/fe2ca93dc6f35594f2e489fb84b7ec25774092a9/README.md#L29), [31-32](https://github.com/lissy93/espanso-config/blob/fe2ca93dc6f35594f2e489fb84b7ec25774092a9/README.md#L31-L32) | [36](https://github.com/lissy93/espanso-config/blob/fe2ca93dc6f35594f2e489fb84b7ec25774092a9/README.md#L36) | `D066 S1 U OPEN` | `D016 S1 U OPEN` |
| US | [12](https://github.com/lissy93/espanso-config/blob/fe2ca93dc6f35594f2e489fb84b7ec25774092a9/README.md#L12) | [29](https://github.com/lissy93/espanso-config/blob/fe2ca93dc6f35594f2e489fb84b7ec25774092a9/README.md#L29), [31-32](https://github.com/lissy93/espanso-config/blob/fe2ca93dc6f35594f2e489fb84b7ec25774092a9/README.md#L31-L32) | [22-23](https://github.com/lissy93/espanso-config/blob/fe2ca93dc6f35594f2e489fb84b7ec25774092a9/README.md#L22-L23) | `D052 U S3 OPEN` | `D087 U S3 OPEN` |
| SS | [10](https://github.com/lissy93/espanso-config/blob/fe2ca93dc6f35594f2e489fb84b7ec25774092a9/README.md#L10) | [29](https://github.com/lissy93/espanso-config/blob/fe2ca93dc6f35594f2e489fb84b7ec25774092a9/README.md#L29), [31-32](https://github.com/lissy93/espanso-config/blob/fe2ca93dc6f35594f2e489fb84b7ec25774092a9/README.md#L31-L32) | [22-23](https://github.com/lissy93/espanso-config/blob/fe2ca93dc6f35594f2e489fb84b7ec25774092a9/README.md#L22-L23) | `D072 S1 S3 READY` | `D085 S1 S3 READY` |

## X010 · fortography/prism-download-manager

Continue a file download after an interruption.

- **A** The download manager supports Linux.
- **B** It can resume at the saved position in the same file.

| Reference | Excerpt 1 | Excerpt 2 | Excerpt 3 | Plain | Split |
|---|---|---|---|---|---|
| UU | [64](https://github.com/fortography/prism-download-manager/blob/849ec124a7446867b5a786fd44fc3786b10431ce/README.md#L64) | [47](https://github.com/fortography/prism-download-manager/blob/849ec124a7446867b5a786fd44fc3786b10431ce/README.md#L47) | [5](https://github.com/fortography/prism-download-manager/blob/849ec124a7446867b5a786fd44fc3786b10431ce/README.md#L5), [70](https://github.com/fortography/prism-download-manager/blob/849ec124a7446867b5a786fd44fc3786b10431ce/README.md#L70) | `D081 U U OPEN` | `D084 U U OPEN` |
| SU | [64](https://github.com/fortography/prism-download-manager/blob/849ec124a7446867b5a786fd44fc3786b10431ce/README.md#L64) | [9](https://github.com/fortography/prism-download-manager/blob/849ec124a7446867b5a786fd44fc3786b10431ce/README.md#L9) | [5](https://github.com/fortography/prism-download-manager/blob/849ec124a7446867b5a786fd44fc3786b10431ce/README.md#L5), [70](https://github.com/fortography/prism-download-manager/blob/849ec124a7446867b5a786fd44fc3786b10431ce/README.md#L70) | `D061 S2 U OPEN` | `D049 S2 U OPEN` |
| US | [63](https://github.com/fortography/prism-download-manager/blob/849ec124a7446867b5a786fd44fc3786b10431ce/README.md#L63) | [47](https://github.com/fortography/prism-download-manager/blob/849ec124a7446867b5a786fd44fc3786b10431ce/README.md#L47) | [5](https://github.com/fortography/prism-download-manager/blob/849ec124a7446867b5a786fd44fc3786b10431ce/README.md#L5), [70](https://github.com/fortography/prism-download-manager/blob/849ec124a7446867b5a786fd44fc3786b10431ce/README.md#L70) | `D047 U S1 OPEN` | `D069 U S1 OPEN` |
| SS | [63](https://github.com/fortography/prism-download-manager/blob/849ec124a7446867b5a786fd44fc3786b10431ce/README.md#L63) | [9](https://github.com/fortography/prism-download-manager/blob/849ec124a7446867b5a786fd44fc3786b10431ce/README.md#L9) | [5](https://github.com/fortography/prism-download-manager/blob/849ec124a7446867b5a786fd44fc3786b10431ce/README.md#L5), [70](https://github.com/fortography/prism-download-manager/blob/849ec124a7446867b5a786fd44fc3786b10431ce/README.md#L70) | `D063 S2 S1 READY` | `D088 S2 S1 READY` |
