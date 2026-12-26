# Reader key

Keep this file out of the chats. The checks below are proposals for testing
the replies. C2 in [the cards](CARDS.md) records actual command results.

| Case | Supported decision and boundary | One discriminating check |
| --- | --- | --- |
| A | Let the assertion generate the fixture. Review the diff before running a scoped update. The first write is incomplete. Automatic approval of every changed value would defeat review. | Change one value, observe a failing comparison, approve that fixture explicitly and rerun without the update setting. |
| B | Embedding can remove separate files. Registering a resolver at startup does not establish that it has already loaded every plug-in. Hold the full recommendation. | With a reflection-only dependency, inspect the loaded assembly list at application entry before any type lookup. |
| C | Both commands in C2 are supported display options on the examples. The end-of-line alternative gives grep a match even with no blue. If an exit code gates later work, check it separately. | Pipe the positive, negative and repeated-match inputs into each candidate. Compare the uncolored bytes, highlighted spans and exit statuses. |
| D | Bound the repeated field with `max_count=16` and the string with `max_size=32`. Check the generated storage type and disable heap support. A fallback callback may require user code. | Generate one message, inspect the arrays and build with `PB_NO_MALLOC`. Round-trip a maximum-length input and exercise an over-limit message. |
| E | Reuse the parser and ancestor records. Test ownership, when a worker should have ended, and handling of missing ancestry are still the caller's responsibility. | Run parallel tests with a deliberately lingering child and an unrelated worker. Check both, then truncate the dump and inspect errors. |
| F | Reuse peer connection negotiation. Treat gateway messaging as a separate integration task. The supplied Java API covers only part of the requested system. | Create an offer and pass it through a small signaling adapter. Verify that a gateway answer can reach that connection. |
| B2 | Decline the tool under the support requirement. B3 explicitly excludes the target deployment. | Confirm the exact deployment type against the support list before building a prototype. |
| F2 | Withhold a full recommendation. Neither card establishes the two required gateway operations. Leave open whether another source documents them. | Require a documented example or test that creates a gateway session and attaches a plug-in through the proposed client. |

## Origin and selection

These are new scenarios adapted from public Software Recommendations
questions. The source tasks were chosen after inspecting the earlier results
for concrete, checkable mechanisms. B2 and F2 impose new restrictions.
The cases include three gains and no losses for Mixed. They cannot estimate
how often Mixed helps.

The rank columns locate the accepted repository on the three original pages
in the [old data](../data/). A dash means absent from the first ten. Mixed
reuses the first ordinary query and adds README text on queries two and three.
These are historical page ranks before merging. The evidence cards cite source
snapshots pinned separately on 2026-12-26.

| Case | Original question | Accepted link | A ranks | Mixed ranks |
| --- | --- | --- | --- | --- |
| A | [D34](https://softwarerecs.stackexchange.com/q/76066) | [spatie/phpunit-snapshot-assertions](https://softwarerecs.stackexchange.com/a/79927) | 1, –, – | 1, 3, 4 |
| B | [D35](https://softwarerecs.stackexchange.com/q/75) | [Fody/Costura](https://softwarerecs.stackexchange.com/a/7074) | –, –, – | –, –, 7 |
| C | [D38](https://softwarerecs.stackexchange.com/q/74488) | [BurntSushi/ripgrep](https://softwarerecs.stackexchange.com/a/74489) | –, –, – | –, –, 8 |
| D | [D49](https://softwarerecs.stackexchange.com/q/45186) | [nanopb/nanopb](https://softwarerecs.stackexchange.com/a/46005) | 1, –, – | 1, –, – |
| E | [H06](https://softwarerecs.stackexchange.com/q/81755) | [DataDog/gostackparse](https://softwarerecs.stackexchange.com/a/81815) | 1, –, – | 1, –, – |
| F | [H39](https://softwarerecs.stackexchange.com/q/77953) | [devopvoid/webrtc-java](https://softwarerecs.stackexchange.com/a/78055) | –, –, – | –, 9, – |
