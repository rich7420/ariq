# Is the pagination example using the requested database?

**One reader spotted a missing connection between two positive examples.**
We asked about adopting a library for [a Java developer's MySQL
project](https://softwarerecs.stackexchange.com/q/12018). The reader
noticed that the [pagination test](https://github.com/mybatis/mybatis-dynamic-sql/blob/5d69f004aa5c7d6feafdfa06453a8e0b1793a095/src/test/java/examples/animal/data/LimitAndOffsetTest.java#L44-L90)
uses HSQLDB. The [MySQL test](https://github.com/mybatis/mybatis-dynamic-sql/blob/5d69f004aa5c7d6feafdfa06453a8e0b1793a095/src/test/java/examples/mysql/MySQLTest.java#L45-L79)
uses a JDBC connection but shows no pagination.

The [answer](answer.json) proposed comparing a representative query
to handwritten SQL on MySQL. The prompt requested one next check and
did not suggest a database mismatch. We had already selected this
case and planned the comparison before asking the reader.

**The requested combination worked in a small executable check.**
On 65 synthetic IDs in ascending order, asking for three rows after
skipping 22 returned [23, 24 and 25 on MySQL](rows.tsv#L92-L93).
Both the MyBatis mapper and direct JDBC returned the expected IDs
on all 18 combinations with a limit and an offset.

**Omitting the limit changed the result.** The same pinned library
renders a [different clause](https://github.com/mybatis/mybatis-dynamic-sql/blob/5d69f004aa5c7d6feafdfa06453a8e0b1793a095/src/main/java/org/mybatis/dynamic/sql/select/render/FetchFirstPagingModelRenderer.java#L62-L67)
for offset alone. HSQLDB accepted `offset ? rows` at all six
positions. MySQL returned syntax error 1064 at all six, including
zero. Direct JDBC got the same errors with that SQL. This agrees
with the [MySQL SELECT grammar](https://dev.mysql.com/doc/refman/8.4/en/select.html)
and the library's [note about dialects](https://github.com/mybatis/mybatis-dynamic-sql/blob/5d69f004aa5c7d6feafdfa06453a8e0b1793a095/src/site/markdown/docs/select.md#L243-L254).
The developer did not specifically ask for offset without a limit.

[Plan](PLAN.md) · [Recorded results](RESULTS.md) · [Reproduce](REPLAY.md)
· [All executed queries](rows.tsv) · [Caller](PageProbe.java)

## What this adds to the evidence question

The [original source study](../TRIALS.md#t13) asked separately about
MySQL, JDBC and offset. Its individual grades still stand. To decide
whether those examples show the combination, a simple check suffices
here. Look for the requested database setup and both paging calls
in the same test file. Neither file has all three. Separate examples
leave the combination open. A co-occurrence alone would still need
inspection to show that the operations belong to the same query.

For [issue 42](https://github.com/handsomepidian9527/ariq/issues/42)
this is one real request and one prompted review with both files
supplied. It shows a reader can name a missing check across sources.
The file names themselves give strong clues. We did not measure
finding the files, a gain over the simple check or an effect on a
developer's decision. Keep the current defaults.

The probe tests a narrow part of the suggested check. It uses one
table, fixed versions and ordered rows. Multiple left joins, filtering
across date columns, existing SQL and the developer's workload remain
open. We have no evidence of how often this happens on other requests.
