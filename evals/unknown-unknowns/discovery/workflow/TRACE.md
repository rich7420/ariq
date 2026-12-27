# What happens after finding the project?

This post hoc check follows one example from each of the
[three questions](RESULTS.md#when-an-operation-was-already-supported)
where the first two reads showed the operation and a later read
showed a shortcut under the strict check. We inspected source at
the same revisions. We did not run the projects. These extra reads
were outside every search, choice, grade and budget comparison.

## A list of URLs

On [31208](DOCUMENTS.md#question-31208), all four choosers picked
V067 at initial rank four. Stop read V027 at rank three. This check
covers V067 only.

- The [batch option](https://github.com/ctokx/url-to-markdown/blob/8f55d3d2946bb29d7cb34db963d0e694df83b668/cli/bin/md4llm.js#L478-L480)
  [reads the supplied list](https://github.com/ctokx/url-to-markdown/blob/8f55d3d2946bb29d7cb34db963d0e694df83b668/cli/bin/md4llm.js#L227-L248)
  and keeps nonempty lines starting with `http`. The
  [fetch queue](https://github.com/ctokx/url-to-markdown/blob/8f55d3d2946bb29d7cb34db963d0e694df83b668/cli/lib/fetcher.js#L152-L185)
  processes those addresses individually. It does not require
  a search query or manually saved HTML for each one.
- The [conversion loop](https://github.com/ctokx/url-to-markdown/blob/8f55d3d2946bb29d7cb34db963d0e694df83b668/cli/bin/md4llm.js#L258-L272)
  skips errors and empty responses. The [converter](https://github.com/ctokx/url-to-markdown/blob/8f55d3d2946bb29d7cb34db963d0e694df83b668/cli/lib/converter.js#L690-L726)
  can extract article content or choose a candidate from the page,
  then renders cleaned HTML as Markdown. The command
  [formats successful conversions](https://github.com/ctokx/url-to-markdown/blob/8f55d3d2946bb29d7cb34db963d0e694df83b668/cli/bin/md4llm.js#L306-L317)
  and [writes files](https://github.com/ctokx/url-to-markdown/blob/8f55d3d2946bb29d7cb34db963d0e694df83b668/cli/bin/md4llm.js#L128-L139).
  This does not establish extraction quality or successful output
  for every address.

## A transparent PNG over a Windows application

On [35474](DOCUMENTS.md#question-35474), the first ordinary
fourth-page result V113 provided the only qualifying excerpt.
There is a setup step. Select [Transparent Work Area](https://github.com/bluescan/tacentview/blob/c9831e419ecd3f082be7c858fdcd5e73c1375ca1/Src/Preferences.cpp#L143-L149)
and restart. The viewer [saves the choice on exit](https://github.com/bluescan/tacentview/blob/c9831e419ecd3f082be7c858fdcd5e73c1375ca1/Src/TacentView.cpp#L4729-L4731)
and [reads the setting](https://github.com/bluescan/tacentview/blob/c9831e419ecd3f082be7c858fdcd5e73c1375ca1/Src/Config.cpp#L286-L291).

- The startup path [requests a transparent framebuffer](https://github.com/bluescan/tacentview/blob/c9831e419ecd3f082be7c858fdcd5e73c1375ca1/Src/TacentView.cpp#L4460-L4468)
  before [creating the window](https://github.com/bluescan/tacentview/blob/c9831e419ecd3f082be7c858fdcd5e73c1375ca1/Src/TacentView.cpp#L4485-L4497).
  The [Windows branch](https://github.com/bluescan/tacentview/blob/c9831e419ecd3f082be7c858fdcd5e73c1375ca1/Src/TacentView.cpp#L4536-L4544)
  takes the native handle of this same window.
- The [PNG loader](https://github.com/bluescan/tacentview/blob/c9831e419ecd3f082be7c858fdcd5e73c1375ca1/Src/Image.cpp#L404-L431)
  passes four-component pixels to a picture. The
  [texture binding code](https://github.com/bluescan/tacentview/blob/c9831e419ecd3f082be7c858fdcd5e73c1375ca1/Src/Image.cpp#L1753-L1766)
  uploads layers with [support for RGBA](https://github.com/bluescan/tacentview/blob/c9831e419ecd3f082be7c858fdcd5e73c1375ca1/Src/Image.cpp#L1824-L1856).
  The viewer [clears to transparent](https://github.com/bluescan/tacentview/blob/c9831e419ecd3f082be7c858fdcd5e73c1375ca1/Src/TacentView.cpp#L2952-L2957),
  [skips its usual background](https://github.com/bluescan/tacentview/blob/c9831e419ecd3f082be7c858fdcd5e73c1375ca1/Src/TacentView.cpp#L1894-L1897)
  and [draws the image](https://github.com/bluescan/tacentview/blob/c9831e419ecd3f082be7c858fdcd5e73c1375ca1/Src/TacentView.cpp#L3124-L3190)
  with [source-alpha blending](https://github.com/bluescan/tacentview/blob/c9831e419ecd3f082be7c858fdcd5e73c1375ca1/Src/TacentView.cpp#L4619-L4620).
  In normal image mode with all channels enabled, opaque texels
  get full source weight. We did not test the decoder, graphics
  driver or Windows compositor, or measure intermediate opacity.

## Java filtering and pagination

On [12018](DOCUMENTS.md#question-12018), V130 ranked 30th on the
initial pages. Its [application configuration](https://github.com/ManiNasrollahi/spring-pagination-dynamic-filter/blob/035f23025d0f967fdb061e190dafa2c6f17d8da7/src/main/java/com/springPaginationDynamicFilter/SpringPaginationDynamicFilterApplication.java#L8-L10)
selects a custom Spring Data JPA repository base class.

- [FilterablePage](https://github.com/ManiNasrollahi/spring-pagination-dynamic-filter/blob/035f23025d0f967fdb061e190dafa2c6f17d8da7/src/main/java/com/springPaginationDynamicFilter/base/model/FilterablePage.java#L25-L54)
  holds a page number, row count and filters. The predicate resolver
  [dispatches on match mode](https://github.com/ManiNasrollahi/spring-pagination-dynamic-filter/blob/035f23025d0f967fdb061e190dafa2c6f17d8da7/src/main/java/com/springPaginationDynamicFilter/base/repository/support/resolver/PredicateResolver.java#L26-L44).
  For example, the [equality branch](https://github.com/ManiNasrollahi/spring-pagination-dynamic-filter/blob/035f23025d0f967fdb061e190dafa2c6f17d8da7/src/main/java/com/springPaginationDynamicFilter/base/repository/support/resolver/PredicateResolver.java#L82-L87)
  builds a [field comparison](https://github.com/ManiNasrollahi/spring-pagination-dynamic-filter/blob/035f23025d0f967fdb061e190dafa2c6f17d8da7/src/main/java/com/springPaginationDynamicFilter/base/repository/support/resolver/PredicateResolver.java#L199-L206).
- In [findAll](https://github.com/ManiNasrollahi/spring-pagination-dynamic-filter/blob/035f23025d0f967fdb061e190dafa2c6f17d8da7/src/main/java/com/springPaginationDynamicFilter/base/repository/support/CustomSimpleJpaRepository.java#L33-L67),
  the repository applies those predicates to an entity query.
  It takes the offset and maximum rows from the
  [page request](https://github.com/ManiNasrollahi/spring-pagination-dynamic-filter/blob/035f23025d0f967fdb061e190dafa2c6f17d8da7/src/main/java/com/springPaginationDynamicFilter/base/repository/support/CustomSimpleJpaRepository.java#L116-L121)
  and sets both on the typed query before reading its results.
  A [separate count query](https://github.com/ManiNasrollahi/spring-pagination-dynamic-filter/blob/035f23025d0f967fdb061e190dafa2c6f17d8da7/src/main/java/com/springPaginationDynamicFilter/base/repository/support/CustomSimpleJpaRepository.java#L123-L139)
  supplies the total. This path starts from mapped entities.
  It does not demonstrate preserving the original hand-tuned
  JDBC queries with multiple joins.

## Scope and cost

We fixed the three examples at 07:20:06 UTC on 2026-12-27. From
07:20:21 to 07:21:11 a separate read-only GitHub connection retrieved
one recursive tree per project, then source files selected from
names and code references. The limit was eight files per tree and
256 KiB per file. No retries, missing files or truncated trees.
All eleven file lengths and Git blob IDs matched the tree entries.
We also checked the original three README texts against those trees.

| Case | Tree entries | Files inspected | Source bytes |
| --- | ---: | ---: | ---: |
| V067 | 23 | 3 | 47,060 |
| V113 | 413 | 4 | 280,843 |
| V130 | 52 | 4 | 21,102 |

The 14 additional requests returned 349,005 source bytes plus the
tree listings (118,913 bytes reserialized as compact UTF-8 JSON).
These are connector operations and content lengths. Network traffic,
tokens and real-world compatibility were not measured.
