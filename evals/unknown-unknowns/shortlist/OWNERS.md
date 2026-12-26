# Does a new owner add a new option?

**Keep the current merge.** A different owner can supply another
implementation, but an owner can publish both the library and the
command-line interface a developer needs. In the [recorded comparison](OWNER-RESULTS.md),
all changes to accepted-repository recovery were losses on that one example.
This is an exploratory comparison of ownership, with no human relevance labels.

## Replay the comparison

After installing the development dependencies, use Node 22.22 or 24 from the
repository root. [The comparison](owners.mjs) reads the [same snapshots](README.md)
as the shortlist study and makes no requests. No ranking change is enabled
in ARIQ.

```sh
node --experimental-strip-types evals/unknown-unknowns/shortlist/owners.mjs
npm test -- test/evals/shortlist-owners.test.ts
```

1. Run the production merge without a cap. Take the usual first 15
   standard or 8 quick candidates. Keep the first name for each owner,
   ignoring case.
2. Scan the rest in order for an owner still missing. Exchange the lowest
   eligible repeat with the same demotion status and number of matching
   queries. Keep every originally represented query covered after each
   exchange. No star threshold is used.
3. Return selected names in their original relative order. A repeat stays
   if no eligible replacement is available. Every exchange reports the
   two names, their original one-based ranks and `repeated_owner`.

## Check the interface before dismissing a repeat

A user looking to take screenshots from a list of URLs needs a command
they can run. The first library's README links to the command-line tool.
In this case a host already inspecting the library in standard mode could
request `readmeMode: "excerpt"` and notice the link. Treat it as a lead
until the companion's own documentation is checked. The two inspections
[used ten HTTP requests](OWNER-RESULTS.md#checking-the-companion-link).
Quick mode cannot do those inspections.

This single case gives a reason to check the interface before discarding
a result. It does not establish that following links beats inspecting the
next ranked repository or that the other promoted projects lack the feature.
