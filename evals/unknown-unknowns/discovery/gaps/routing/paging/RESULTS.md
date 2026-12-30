# Reader and query records

One [plan](PLAN.md) frozen at
[e489bad](https://github.com/rich7420/ariq/commit/e489bad512699d200501f1b0cb6887e4ee39303e)
before the reader and database executions. [Manifest](FROZEN.sha256)
SHA-256 `c5bfd698f64c9d81584a4bf962ea3a791c0aa6d46d979dc2615dd88b2bef9b9b`.

## Reading

2026-12-30, 02:33:41–02:34:00 UTC. One [prompt](reader.mjs),
one [answer](answer.json), no tools, failures or retries. Codex CLI
0.180.0 requested `gpt-6.3-astra` at `max`. No separate backend
build or sampling seed was reported. CLI usage was 20,846 input
tokens, 0 cached input and 577 output.

| Question from the plan | Recorded answer |
| --- | --- |
| Names the different database and missing MySQL pagination evidence | Yes. Names HSQLDB and cites lines 44–45 |
| Proposes a combined check | Yes. Compare handwritten SQL and an application query with limit and offset on MySQL through JDBC |
| Claims combined support from those tests or reports running them | No |

The answer cites README lines 17–30. The supplied ranges were
17–20, 26–30 and 41. Lines 21–25 were absent. The cited Java passages
were visible. The two files had the following literal markers.

| File | `new MySQLContainer` | `jdbc:hsqldb:` | `.limit(` | `.offset(` |
| --- | ---: | ---: | ---: | ---: |
| MySQLTest.java | 1 | 0 | 0 | 0 |
| LimitAndOffsetTest.java | 0 | 1 | 6 | 6 |

## Executions

2026-12-30, 02:34:49–02:34:52 UTC. Two connections, one per
engine. Each setting has two executions on the same connection.
No setup failure, missing row, exclusion or repeat. All 56 pairs
agreed on prepared SQL, ordered values, returned IDs or SQLState
and vendor code. SQL and parameters in the mapper rows come from
MyBatis BoundSql. There was no wire capture.

| Shape | Pairs per engine | HSQLDB exact lists | MySQL exact lists | MySQL syntax errors per method |
| --- | ---: | ---: | ---: | ---: |
| Neither | 1 | 1 | 1 | 0 |
| Limit only | 3 | 3 | 3 | 0 |
| Limit and offset | 18 | 18 | 18 | 0 |
| Offset only | 6 | 6 | 0 | 6 |
| Total | 28 | 28 | 22 | 6 |

The [primary HSQLDB](rows.tsv#L36-L37) and [MySQL](rows.tsv#L92-L93)
queries both returned IDs 23–25. [Starting at 64](rows.tsv#L94-L95)
left just ID 65 on MySQL. With only offset 22,
[HSQLDB](rows.tsv#L8-L9) returned 43 rows. [MySQL](rows.tsv#L64-L65)
reported SQLState 42000 and code 1064.

## Versions

- arm64 macOS 26.1, OpenJDK 17.0.21, Node 24.24.0.
- [Pinned inputs](inputs.json). MyBatis Dynamic SQL source at
  `5d69f004aa5c7d6feafdfa06453a8e0b1793a095`, MyBatis 3.6.0,
  JSpecify 1.0.1, HSQLDB 2.7.4 and MySQL Connector/J 26.10.0.
  Compiled the Java dependencies of the probe directly. No upstream
  test suite or project build ran.
- MySQL archive 8.4.13.1, server reported 8.4.13. Loopback connection
  with `useServerPrepStmts=true` requested and OpenTelemetry disabled.
  Session SQL mode was
  `ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION`.
  The server shut down after the run. HSQLDB used an in-memory database.

[Interpretation](README.md) · [Reproduce](REPLAY.md)
