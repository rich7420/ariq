# Evidence cards

Use one card. These are paraphrases of pinned sources. Only C includes local
command results. No linked repository needs to be installed.

## A

- **A1** — Spatie's PHPUnit extension writes an initial snapshot, marks the
  test incomplete and shows a diff on later mismatches.
  [Snapshot example](https://github.com/spatie/phpunit-snapshot-assertions/blob/4143b44a0f95675dc3c53cb382c931c2ae519837/README.md#L114-L172)
- **A2** — The update wrapper can target a single test file.
  [Update command](https://github.com/spatie/phpunit-snapshot-assertions/blob/4143b44a0f95675dc3c53cb382c931c2ae519837/README.md#L172-L184)
  The trait checks the update setting before refreshing snapshots.
  [Assertion path](https://github.com/spatie/phpunit-snapshot-assertions/blob/4143b44a0f95675dc3c53cb382c931c2ae519837/src/MatchesSnapshots.php#L188-L213)

## B

- **B1** — Costura embeds dependencies marked Copy Local in the output assembly
  and attaches its resolver from a module initializer.
  [Build behavior](https://github.com/Fody/Costura/blob/1df5f24ac0eee1427f38ca0fca5be29488b7a1de/readme.md#L80-L96)
- **B2** — The template subscribes to an assembly resolution event when requested.
  [Attach method](https://github.com/Fody/Costura/blob/1df5f24ac0eee1427f38ca0fca5be29488b7a1de/src/Costura.Template/ILTemplate.cs#L20-L42)
- **B3** — The maintainers list Windows C# executable linking as supported and
  explicitly exclude Windows Services.
  [Support scope](https://github.com/Fody/Costura/blob/1df5f24ac0eee1427f38ca0fca5be29488b7a1de/readme.md#L26-L42)

## C

- **C1** — ripgrep's `--passthru` emits lines without a match alongside
  matching ones. The pattern can stay unchanged.
  [Flag definition](https://github.com/BurntSushi/ripgrep/blob/496a9db8afade4e21334133af92fabff15f7cf4e/crates/core/flags/defs.rs#L5645-L5667)
- **C2** — On the three inputs below, `grep --color=always -E 'blue|$'`
  (GNU grep 3.11 on Linux and BSD grep 2.6.0-FreeBSD on macOS) and
  `rg --color always --passthru blue` (ripgrep 15.1.0 on macOS) preserved
  the input after ANSI codes were stripped. Only lines containing blue
  had ANSI codes. In the repeated-match line, each blue had a separate
  color span. For the middle input, grep returned 0 and rg returned 1.
  Removing `--passthru` from rg dropped nonmatching lines on each input.

```sh
printf 'first\nblue\nlast\n'
printf 'first\nother\nlast\n'
printf 'none\nblue blue\n\nblue end\n'
```

## D

- **D1** — Nanopb's generator takes `max_count` for a repeated field and
  `max_size` for a string including the terminating zero. Its default storage
  type is static when possible and a callback otherwise.
  [Generator options](https://github.com/nanopb/nanopb/blob/225560dd7238906f5d33f0cf4d5814c86231f4a4/docs/reference_generator.md#L10-L13)
- **D2** — The documented 1.0 configuration supports dynamic allocation unless
  `PB_NO_MALLOC` is set. Pointer fields use that allocation path. Callbacks
  can process large fields in pieces.
  [Allocation and callbacks](https://github.com/nanopb/nanopb/blob/225560dd7238906f5d33f0cf4d5814c86231f4a4/docs/concepts.md#L76-L107)

## E

- **E1** — DataDog's gostackparse reads a Go stack dump into goroutine records.
  Successful parses and errors can be returned together.
  [Parser contract](https://github.com/DataDog/gostackparse/blob/635f637d1f690e2f4f64ab3fda8cf3a4d833b5e4/gostackparse.go#L35-L50)
- **E2** — A goroutine can point to its ancestor when the dump supplies that
  information. The parser flags some incomplete traces. A trace cut at a
  frame boundary may look complete.
  [Goroutine fields](https://github.com/DataDog/gostackparse/blob/635f637d1f690e2f4f64ab3fda8cf3a4d833b5e4/gostackparse.go#L582-L595)

## F

- **F1** — webrtc-java wraps WebRTC native APIs for use from Java.
  [Library scope](https://github.com/devopvoid/webrtc-java/blob/cfacce44b174c8d26252545d65f7f368f851f07b/README.md#L10-L21)
- **F2** — The peer connection class exposes methods to create session
  description offers and answers.
  [Peer connection API](https://github.com/devopvoid/webrtc-java/blob/cfacce44b174c8d26252545d65f7f368f851f07b/webrtc/src/main/java/dev/onvoid/webrtc/RTCPeerConnection.java#L168-L195)
