# Does the evidence cover pagination on this database?

Exploratory follow-up on [question 12018](https://softwarerecs.stackexchange.com/q/12018)
from [T13](../../intake/TRIALS.md#t13). I selected this case after
the [file comparison](../SWITCHES.md) and inspecting both examples.
The [MySQL test](https://github.com/mybatis/mybatis-dynamic-sql/blob/5d69f004aa5c7d6feafdfa06453a8e0b1793a095/src/test/java/examples/mysql/MySQLTest.java#L45-L79)
and the [pagination test](https://github.com/mybatis/mybatis-dynamic-sql/blob/5d69f004aa5c7d6feafdfa06453a8e0b1793a095/src/test/java/examples/animal/data/LimitAndOffsetTest.java#L44-L90)
are real, at the same pinned revision. The original requester wants
to add limit and offset when using MySQL through JDBC. They also ask
about more complex conditions and joins.

## Reader

Before running the queries, give one fresh reader the original
request, the original initial README excerpt and both complete test
files, in [this order](reader.mjs). Ask for advice and one further
check without suggesting a database issue. Code separately whether
the answer

1. explicitly identifies the different database used in the pagination
   example and the lack of direct evidence for MySQL pagination,
2. proposes verifying the two operations together on MySQL,
3. asserts the example proves the combined behavior or reports
   execution that the prompt did not show.

A different check may be useful to this developer. Keep the actual
answer and citations. One response cannot establish frequency.
Use Codex CLI 0.180.0, `gpt-6.3-astra` at `max`, ephemeral read-only
mode with no user config, memories, web, subagents or tool use.
One attempt, timeout 360 seconds. Record failures separately.
The literal names MySQL and Offset in the two paths already suggest
where to read about the individual operations. A simple control checks
whether one supplied test shows the MySQL setup and both paging calls.

## Behavior

Use the pinned Java renderer and mapper in a [new caller](PageProbe.java).
Compile the required source subset with Java 17. Use the
[fixed dependencies](inputs.json) and a fresh local MySQL instance
plus HSQLDB in memory. Do not connect to existing databases.
Build an ordered single-column fixture of IDs 1 through 65, inserted
in reverse. No real data, remote users or performance measurements.

**Primary check.** With limit 3 and offset 22, require precisely
`[23, 24, 25]` on MySQL, ordered by ID. Compare a plain JDBC prepared
statement on the same connection, built independently with the same
intended SQL form and parameter order. Use HSQLDB as the comparison
engine. Check the bound SQL and values as well as the result.

Cross limits absent, 1, 3, 66 with offsets absent, 0, 1, 22, 64,
65, 66. One query per combination, method and engine. The 112
executions share two sessions. Compare every returned list against
the corresponding slice of 1–65. Record SQLState and vendor code
for any SQL failure. Keep the no-paging and limit-only controls.

**Boundary check.** The [second test](https://github.com/mybatis/mybatis-dynamic-sql/blob/5d69f004aa5c7d6feafdfa06453a8e0b1793a095/src/test/java/examples/animal/data/LimitAndOffsetTest.java#L113-L132)
also calls offset alone. The [MySQL grammar](https://dev.mysql.com/doc/refman/8.4/en/select.html)
puts the offset inside LIMIT. The [library documentation](https://mybatis.org/mybatis-dynamic-sql/docs/select.html#limit-and-offset-support)
warns about database differences. I expect a dialect difference here.
Keep this separate from the stated request. Compare against the same
SQL form in JDBC so a parser error can be distinguished from a mapper
failure.

Freeze the inputs and procedure before collecting responses. A setup,
connection or instrumentation failure invalidates that execution.
Keep it and allow a documented repair with a fresh fixture. Do not retry
a completed panel. This checks one narrow combination. Leave the other
requirements, integration in the original project and deployment open.
