# A Java example behind the extra sentence

On [question 12018](../census/RESULTS.md#java-filtering-and-pagination),
the first two projects did not show a way to filter and page results
without writing SQL. The reader chose rank 7 for the third read.
Ranks 9, 12 and 13 had qualifying excerpts. Rank 8 was unavailable.

## Menu order

On 2026-12-27 UTC we selected this question after seeing its grades.
Starting from the earlier shuffled list of ranks 3 to 15 we used
all 13 cyclic shifts, once each in Python seed 27 order. Each
project appeared once in each position. In 13 fresh Codex contexts
the [earlier reader](../workflow/STANDARD-PLAN.md) chose rank 7
every time. Two more attempts at the original order and three in
the original three-question packet also chose rank 7.

We knew rank 12 alone listed both `filtering` and `pagination` as
topics. We added the [sentence](PLAN.md#what-the-reader-can-see)
to the earlier instruction and repeated the 13 single-question
packets in the same sequence. Shifts 0, 1, 4, 5, 7, 8 and 9 chose
rank 12. The other six chose rank 7. That changed zero hits to
seven under the frozen grades. Requiring rank 9 alone gives zero
on both sets. Uniform selection among the 13 names gives 3/13 to
4/13 expected hits depending on the missing excerpt.

The additional sentence cost 173 input bytes per choice. We issued
no more searches or document requests for the selections. Sessions
ran at different times. There was one question. The control in the
[new comparison](PLAN.md) uses a different base instruction.

## A second look at the code

We requested five trees and 23 files separately at the captured
commits. These are static observations. No third-party code ran
and the excerpt grades stayed fixed.

- Rank 7 has a [test combining a condition and a limit](https://github.com/alexfu/SQLiteQueryBuilder/blob/489cc1e215ce01e5801f0454d1e9e4e4b32b3eff/src/test/java/com/alexfu/sqlitequerybuilder/SelectTest.java#L156-L166).
  The [builder inserts the SQL condition](https://github.com/alexfu/SQLiteQueryBuilder/blob/489cc1e215ce01e5801f0454d1e9e4e4b32b3eff/src/main/java/com/alexfu/sqlitequerybuilder/builder/SelectWhereBuilder.java#L31-L34) supplied by the caller.
- Rank 3 has a [Java test with field methods and a page](https://github.com/sagframe/sagacity-sqltoy/blob/e775b60d4ca7dad89e8c5a0c390a3fdb9abfe0c8/trunk/sqltoy-orm-core/src/test/java/org/sagacity/sqltoy/lambda/LambdaFullCoverageH2Test.java#L564-L571)
  outside the excerpt. This path puts the conditions and page in
  the same call chain.
- At rank 12 the result query [uses a predicate](https://github.com/abansal755/spring-web-query/blob/436d2eec2f136fb7d83a6478ad411d6b20c75a7c/spring-web-query-core/src/main/java/in/co/akshitbansal/springwebquery/repository/WebQueryRepositoryImpl.java#L319-L331) and
  [sets both a limit and an offset](https://github.com/abansal755/spring-web-query/blob/436d2eec2f136fb7d83a6478ad411d6b20c75a7c/spring-web-query-core/src/main/java/in/co/akshitbansal/springwebquery/repository/WebQueryRepositoryImpl.java#L345-L361).
