# Observations on ten new tasks

The [plan](PLAN.md) used three reading slots per task. Stop used
three searches. The other six policies used four. Ordinary and
Constraint had the same three initial queries and different fourth
queries on all ten tasks. A question counts if at least one excerpt
supports both requirements. Unavailable reads are unresolved if
no other read qualified. Missing pages exclude only dependent pairs.

## Reading policies

| Policy | Reads | Supported | No full read | Unresolved | Excluded | Supported IDs |
| --- | --- | --- | --- | --- | --- | --- |
| Stop | 30 | 4 | 5 | 1 | 0 | 47773, 3319, 91922, 84056 |
| Ordinary Merge | 30 | 4 | 6 | 0 | 0 | 47773, 3319, 91922, 84056 |
| Ordinary Page | 30 | 4 | 6 | 0 | 0 | 47773, 3319, 91922, 84056 |
| Ordinary Batch | 30 | 4 | 6 | 0 | 0 | 47773, 3319, 91922, 84056 |
| Constraint Merge | 30 | 4 | 6 | 0 | 0 | 47773, 3319, 91922, 84056 |
| Constraint Page | 30 | 4 | 6 | 0 | 0 | 47773, 3319, 91922, 84056 |
| Constraint Batch | 30 | 4 | 6 | 0 | 0 | 47773, 3319, 91922, 84056 |

The first comparison holds all four searches and both initial
reads fixed. Each row counts changes from the left to the right
policy. The net bounds use the same values for shared unknowns.

| Pair | Gained IDs | Lost IDs | Ties | Unresolved IDs | Excluded IDs | Net |
| --- | --- | --- | --- | --- | --- | --- |
| Constraint Merge → Constraint Page | – | – | 10 | – | – | 0 |
| Stop → Constraint Page | – | – | 9 | 52578 | – | -1 to 0 |
| Ordinary Merge → Constraint Page | – | – | 10 | – | – | 0 |
| Ordinary Page → Constraint Page | – | – | 10 | – | – | 0 |
| Ordinary Batch → Constraint Page | – | – | 10 | – | – | 0 |
| Constraint Batch → Constraint Page | – | – | 10 | – | – | 0 |
| Stop → Constraint Merge | – | – | 9 | 52578 | – | -1 to 0 |
| Ordinary Merge → Constraint Merge | – | – | 10 | – | – | 0 |
| Ordinary Page → Constraint Merge | – | – | 10 | – | – | 0 |
| Ordinary Batch → Constraint Merge | – | – | 10 | – | – | 0 |
| Constraint Batch → Constraint Merge | – | – | 10 | – | – | 0 |

## Reading order

The [document table](DOCUMENTS.md) gives the source, grade and
supporting lines for each label. Bold indicates a qualifying read.
A question mark marks an unavailable document. An asterisk marks
a fallback after a fourth page supplied no unread name. Batch
can replace both prior reads. Its cells show the full sequence.

| Question | First two | Stop | Ord. Merge | Ord. Page | Cond. Merge | Cond. Page |
| --- | --- | --- | --- | --- | --- | --- |
| 52578 | J04 J34 | J38? | J02 | J02 | J40 | J40 |
| 32563 | J20 J51 | J17 | J17 | J29 | J17 | J19 |
| 84997 | J10 J33 | J50 | J50 | J43 | J50 | J37 |
| 76766 | J25 J12 | J27 | J27 | J30 | J27 | J45 |
| 53422 | J14 J11 | J28 | J28 | J48 | J28 | J09 |
| 55671 | J21 J49 | J39 | J39 | J41 | J39 | J13 |
| 47773 | J52 **J07** | J46 | J46 | J03 | J46 | **J47** |
| 3319 | J18 **J06** | J31? | J31? | J15 | **J08** | **J08** |
| 91922 | **J24** J42 | J35 | J35 | J22 | **J32** | **J32** |
| 84056 | J44 **J36** | J26 | J26 | **J16** | J26 | J05 |

| Question | Ordinary Batch | Constraint Batch |
| --- | --- | --- |
| 52578 | J04 J34 J02 | J04 J34 J40 |
| 32563 | J20 J51 J17 | J20 J51 J17 |
| 84997 | J10 J33 J50 | J10 J33 J50 |
| 76766 | J25 J12 J27 | J25 J12 J27 |
| 53422 | J14 J11 J28 | J14 J11 J28 |
| 55671 | J21 J49 J39 | J21 J49 J39 |
| 47773 | J52 **J07** J46 | J52 **J07** J46 |
| 3319 | J18 **J06** J31? | **J06** **J08** **J01** |
| 91922 | **J24** J42 J35 | **J24** **J32** **J23** |
| 84056 | J44 **J36** J26 | J44 **J36** J26 |

Each Page choice below is compared with Merge on the same fourth
query. Prior means the project already appeared anywhere in the
initial three pages. New means absent from all three.

| Terms | Different read | New | Prior | Fallbacks | Prior IDs without fallback |
| --- | --- | --- | --- | --- | --- |
| Ordinary | 9 | 10 | 0 | 0 | – |
| Constraint | 7 | 8 | 2 | 0 | 3319, 91922 |

The following origins cover every document that received full
credit under any policy. Ranks beyond 15 refer to the order
before the display cutoff. A dash means absent from all three
initial pages.

| Question | Read | Initial rank | Policies that read it |
| --- | --- | --- | --- |
| 3319 | J01 | 8 | Constraint Batch |
| 3319 | J06 | 2 | Stop, Ordinary Merge, Ordinary Page, Ordinary Batch, Constraint Merge, Constraint Page, Constraint Batch |
| 47773 | J07 | 2 | Stop, Ordinary Merge, Ordinary Page, Ordinary Batch, Constraint Merge, Constraint Page, Constraint Batch |
| 3319 | J08 | 5 | Constraint Merge, Constraint Page, Constraint Batch |
| 84056 | J16 | – | Ordinary Page |
| 91922 | J23 | 12 | Constraint Batch |
| 91922 | J24 | 1 | Stop, Ordinary Merge, Ordinary Page, Ordinary Batch, Constraint Merge, Constraint Page, Constraint Batch |
| 91922 | J32 | 18 | Constraint Merge, Constraint Page, Constraint Batch |
| 84056 | J36 | 2 | Stop, Ordinary Merge, Ordinary Page, Ordinary Batch, Constraint Merge, Constraint Page, Constraint Batch |
| 47773 | J47 | – | Constraint Page |

## Spending three extra searches

The order below was recorded before either fourth page was sent.
The reader named an initial slot or zero for no supporting slot.
The grade column uses only those first two reads. The last column
gives the change in task support from Stop to Constraint Page.

| Priority | Question | Slot | Initial support | Cited grade | Change |
| --- | --- | --- | --- | --- | --- |
| 1 | 52578 | 0 | no | – | -1 to 0 |
| 2 | 32563 | 0 | no | – | 0 |
| 3 | 84997 | 0 | no | – | 0 |
| 4 | 76766 | 0 | no | – | 0 |
| 5 | 53422 | 0 | no | – | 0 |
| 6 | 55671 | 1 | no | partial | 0 |
| 7 | 47773 | 2 | yes | full | 0 |
| 8 | 3319 | 2 | yes | full | 0 |
| 9 | 91922 | 1 | yes | full | 0 |
| 10 | 84056 | 2 | yes | full | 0 |

In the ranked replay the first three questions received the extra
search. Other questions used Stop. Both allocations used 33 searches and 30
reading slots. Stop on every question used 30 of each. Uniform
averages over all 120 sets of three. Lift uses the joint difference
between the ranked and uniform outcomes on the same task.

| Allocation vs Stop | Definite gains | Definite losses | Unresolved changes | Net |
| --- | --- | --- | --- | --- |
| Ranked | 0 | 0 | 1 | -1 to 0 |
| Uniform | 0.0 | 0.0 | 0.3 | -0.3 to 0 |

Ranked minus uniform was -0.7 to 0 tasks.

All four tasks with confirmed support had a qualifying read in the
initial pair. J31 was missing on an already supported task. J38 was
missing on 52578, the only unresolved Stop outcome. If J38 does not
qualify, all 120 allocations tie Stop. If it qualifies, 36 lose that
task and 84 tie Stop. None gains a task. The reader's initial support
judgment agreed with the primary grades on 9/10 questions, with four
of five cited slots receiving full credit.

## Other qualifying projects

This is a post hoc count of the same reads. The last column identifies
**qualifying documents read** whose project was absent from all
three initial pages. The bounds in the middle column assign missing
reads no credit and then full credit. Project counts do not measure
differences in approach.

| Policy | Confirmed full reads | Tasks with at least two full reads | Full reads absent from the initial pages |
| --- | ---: | ---: | --- |
| Stop | 4 | 0–1 | – |
| Ordinary Merge | 4 | 0–1 | – |
| Ordinary Page | 5 | 1 | J16 |
| Ordinary Batch | 4 | 0–1 | – |
| Constraint Merge | 6 | 2 | – |
| Constraint Page | 7 | 3 | J47 |
| Constraint Batch | 8 | 2 | – |

Among the 52 project and question pairs, just two confirmed full
reads were absent from all three initial pages. Each ranked **first
on its fourth page and fourth after merging**. Neither occurred on
the other fourth page for its task. Both tasks fell outside the first
three priorities. The [snapshot test](../../../../test/evals/discovery-third.test.ts)
checks these ranks and membership using the saved pages.

The following source checks took place after scoring at the same
commits as the README excerpts. They cover only the two reads above.
They used two separate public Git tree requests and six file lookups
from 19:48:27 to 19:49:26 UTC. All six files matched the blob IDs in
the trees. These lookups did not enter the search or reading budgets.

- [47773](DOCUMENTS.md#question-47773). J07 shows attaching controls
  to an SVG embedded in HTML. J47 appeared on `zoomable svg viewer`.
  Its [drop handler](https://github.com/ufoym/html5-svg-viewer/blob/a6f32a95bc08bb768e49e7c4a44d3979ae90eb2c/index.html#L117-L143)
  reads SVG files into the [viewer](https://github.com/ufoym/html5-svg-viewer/blob/a6f32a95bc08bb768e49e7c4a44d3979ae90eb2c/index.html#L78-L105).
  The viewer rewrites the in-memory SVG wrapper and enables both
  controls on the [pan and zoom plugin](https://github.com/ufoym/html5-svg-viewer/blob/a6f32a95bc08bb768e49e7c4a44d3979ae90eb2c/jquery-svgpan.min.js#L1).
  Live refresh during editing and preservation of the source file
  were outside the score.
- [84056](DOCUMENTS.md#question-84056). J36 shows a Dynamics client
  with methods for contacts. J16 appeared on `python declarative rest`.
  Its [example](https://github.com/bkryza/decorest/blob/19c00eab6825328b4915157ca98b3beda8dd901b/examples/swagger_petstore/petstore_client.py#L58-L60)
  declares a method and [GET path](https://github.com/bkryza/decorest/blob/19c00eab6825328b4915157ca98b3beda8dd901b/decorest/GET.py#L26-L34).
  The request [renders the path from arguments](https://github.com/bkryza/decorest/blob/19c00eab6825328b4915157ca98b3beda8dd901b/decorest/request.py#L72-L75)
  and [passes it to the client](https://github.com/bkryza/decorest/blob/19c00eab6825328b4915157ca98b3beda8dd901b/decorest/request.py#L196-L203)
  to [join it to the endpoint](https://github.com/bkryza/decorest/blob/19c00eab6825328b4915157ca98b3beda8dd901b/decorest/client.py#L155-L174).
  This example requires a declared route. Dynamic access to arbitrary
  undeclared endpoints was outside the score.

## Masked assessment check

The primary grades were 10 full, 14 partial, 25 unshown and one
contradicted, plus two unavailable. After those grades were sealed,
three fresh sessions split the 50 readable excerpts for a second
masked assessment. Both sets were recorded before revealing policies.
They agreed on 45/50 labels and 49/50 full versus other judgments.
J05, J26, J28 and J41 differed only among non-full labels. Notes for
J26, J28 and J41 were clarified without changing the primary grades.

The difference affecting full credit was [J21](DOCUMENTS.md#question-55671).
The macro uses its argument in a test and a substitution. Its example
outputs the value once. Counting that as reuse elevates the same task
under every policy. Confirmed support becomes 5/10 for each and the
initial judgment agrees on 10/10. The paired difference stays zero.

Two other post hoc checks varied the boundary separately. Requiring
an explicit REST label beyond J36's Web API resource example drops
both Constraint policies in the primary pair to three confirmed tasks.
Allowing J41's repeated loop values as text macro output raises only
Ordinary Page to five. All eight combinations of the three changes
leave the primary net at zero and the ranked minus uniform interval
at −0.7 to 0.

## Collection record

UTC on 2026-12-26. The base was `80ebb63` with local evaluation
files. The [input hashes](SEALS.sha256) cover the plan, terms
and final replay. The launch identifier is SHA-256 over the
plan bytes followed by the query file bytes.

`785f45aca7235ece3447af4300ce5fba74276684fca08f0543bcecf08f16a2db`

The screen was hashed at 18:33:58 and the ten requirements at
18:34:52. The first 16 of the 28 remaining prompts provided ten
cases. The other six were skipped for source identification only
(1), performance requirements (1) or topic screening (4).
The other twelve were not needed. No accepted link was scored.

The first three queries were sealed at 18:35:29. Both fourth
queries and the protocol were hashed before the first send.
The first 30 requests ran from 18:37:04 to 18:40:29. They returned
281 positions, including one empty page. The first two reads used
20 projects and 40 HTTP requests. The reader order was sealed at
18:42:17. The other 20 searches ran from 18:42:18 to 18:44:31,
returning 178 positions. All 50 searches completed with HTTP 200.

The seven policies shared 52 projects. The 104 document requests
ran from 18:40:30 to 19:41:31, including a quota wait. They included
52 revision lookups and 52 README requests (102 HTTP 200, 2 HTTP 404).
50 excerpts were available and 6 hit the byte limit.
The full set of primary grades was hashed at 19:44:03 before decoding.

The collector ran with Node 25.2.1 on macOS 26.1 arm64. Python
3.15.2 shuffled the packets and checked ranks from the raw
records. The writers and reader used separate Codex sessions.
Session builds, training exposure and total token costs are
unknown. No paid external API was required. No software from
the search results was executed and no developer was interviewed.
