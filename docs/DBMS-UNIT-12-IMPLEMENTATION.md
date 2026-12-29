# Unit 12 Implementation Record: Query Evaluation

**Status:** In development; first lesson draft committed, not published.  
**Branch:** feat/dbms-unit-12-query-evaluation  
**Base main SHA:** 53904e3119dd0db35f68badddadd4ac83dea52db

## Planned lesson sequence

1. Query-processing pipeline and database cost model.
2. Selection, sorting and join evaluation costs.
3. Relational algebra equivalence and query rewrites.
4. Statistics, cardinality estimation, plan choice and view processing.

## First lesson

`content/courses/dbms/lessons/u12-query-processing-pipeline-and-cost-model.mdx` explains parsing/binding, logical and physical plans, page-oriented storage, I/O and multi-resource cost models, selectivity, cardinality estimation, statistics, and limitations such as skew, stale statistics, caching and memory spills.

The lesson is an unregistered draft. It must not appear in learner navigation until all four lessons, the aligned eight-question bank, manifest entries and regression tests are complete.

## Quality requirements

- Keep all cost calculations explicit about assumptions and units.
- Distinguish estimated cardinality from actual row counts.
- Explain when index scans, sequential scans and physical join choices differ.
- Preserve SQL semantics during relational rewrites, especially duplicates, NULLs and outer joins.
- Add worked calculations for scan, selection, sort and join costs using stated buffer/page assumptions.
- Add eight original curriculum-practice questions unless exact PYQ provenance is independently verified. Do not invent PYQ records.
- Add route, prerequisite, topic coverage, question-solution and institution-neutrality tests.
