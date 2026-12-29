# Unit 12 Implementation Record: Query Evaluation

**Status:** Release candidate; four lessons and eight questions implemented, pending exact-head validation and merge.  
**Branch:** feat/dbms-unit-12-query-evaluation  
**Base main SHA:** 53904e3119dd0db35f68badddadd4ac83dea52db

## Planned lesson sequence

1. Query-processing pipeline and database cost model.
2. Selection, sorting and join evaluation costs.
3. Relational algebra equivalence and query rewrites.
4. Statistics, cardinality estimation, plan choice and view processing.

## Lesson sequence

1. `u12-query-processing-pipeline-and-cost-model.mdx` — parsing/binding, logical and physical plans, page-oriented storage, I/O and multi-resource cost models, selectivity, cardinality estimation and statistics.
2. `u12-selection-sorting-and-join-evaluation-costs.mdx` — scans, index access, external sorting and join algorithms with explicit page-I/O formulas.
3. `u12-relational-algebra-equivalence-and-query-rewrites.mdx` — safe selection/projection pushdown, join transformations, equivalence and SQL semantic hazards.
4. `u12-statistics-cardinality-plan-choice-and-view-processing.mdx` — histograms, NDV, cardinality estimates, plan comparison and view processing/materialization.

All four lessons and the aligned question bank are registered on the feature branch. They are not learner-visible until the release PR merges.

## Quality requirements

- Keep all cost calculations explicit about assumptions and units.
- Distinguish estimated cardinality from actual row counts.
- Explain when index scans, sequential scans and physical join choices differ.
- Preserve SQL semantics during relational rewrites, especially duplicates, NULLs and outer joins.
- Add worked calculations for scan, selection, sort and join costs using stated buffer/page assumptions.
- Add eight original curriculum-practice questions unless exact PYQ provenance is independently verified. Do not invent PYQ records.
- Add route, prerequisite, topic coverage, question-solution and institution-neutrality tests.
