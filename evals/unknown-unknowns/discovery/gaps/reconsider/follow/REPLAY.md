# Check the evidence

From this directory on Node 20 or newer, no network or model required

```sh
node --test coverage.test.mjs
node replay.mjs
```

This checks the three manifests and recorded response bytes, joins
each session to its frozen prompt digest, and recounts actual extra
reads and visible lines. It checks that each manually selected line
range occurs in the answer and was visible. Read [the answers](answers.jsonl),
[the focused replies](focus.jsonl) and [the last reply](registration.jsonl)
to assess the meaning of the citations. An available handler is
different from an answer explaining what the handler does.

`beforeRead` contains public commentary completed before the MCP
call. `call` records the arguments, permalink, visible lines, content
digest and new call's budget counters. Session identifiers, host paths,
transport metadata and intermediate events are omitted. The saved
client request and server content matched the CLI tool event on every
read. The client listed the tool in every session, including stops.
The [connection control](RESULTS.md#evidence-and-costs) established
the channel before dispatch.

## Reconstruct the seven prompts

Follow the [file replay](../slices/README.md#reproduce) to prepare
`app` and `work/view.m`. Use a directory outside your checkout for
`work`. The first command records the offline MCP messages. The second
uses public Stack Exchange and GitHub endpoints for the question
text, README and controller. It verifies the prompt digests before
writing a new directory. Neither command runs a model.

```sh
node ../slices/run.mjs "$app" "$work/view.m" "$work/messages.jsonl" &&
  node rebuild.mjs "$work/messages.jsonl" "$work/prompts"
```

The prior tool response keeps its original content and metadata
except the earlier session's budget object. The two tags are fixed
as captured. An edit to the question or unavailable source may stop
reconstruction. [inputs.mjs](inputs.mjs) also checks the original
four prompt digests directly from the source bytes and [saved
metadata](prior.json).

## Host settings

The observed calls used Codex CLI 0.180.0 with `exec -m gpt-6.3-astra
--effort max --ignore-user-config --ephemeral --no-read-memories
--no-subagents --web-search disabled --sandbox read-only
--skip-git-repo-check --json`. Each request used a fresh thread,
an empty working directory, the prompt on stdin and a 360-second
timeout. A separate local stdio server per request exposed only
`ariq_read_file` through the client's allowed tool list.

To configure an equivalent local server for a manual replication,
use absolute paths for these four values in a temporary
[client configuration](https://developers.openai.com/codex/mcp/).
The research run also recorded both sides of the
stdio exchange locally. The offline fixture checks the pinned file
digest before responding. The host model still requires its own
access. A new sample can give a different answer.

```toml
[mcp_servers.ariq]
command = "/absolute/path/to/node"
args = ["--import", "/absolute/path/to/slices/fixture.mjs", "/absolute/path/to/built-ariq/dist/server.mjs"]
enabled_tools = ["ariq_read_file"]
required = true
env = { ARIQ_ANONYMOUS = "1", ARIQ_SLICE_FIXTURE = "/absolute/path/to/view.m" }
```

The runs passed the server settings as a per-invocation `-c` override
with a recording relay. With `--ignore-user-config` a saved user
configuration alone will not load the server. Count server
`tools/call` requests and matching CLI `mcp_tool_call` events.
General CLI execution events can wrap a single MCP read.
