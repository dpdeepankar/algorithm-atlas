# DBMS Unit 15 Implementation Record

## Scope and coverage

Unit 15 covers NoSQL database models through four lessons (sequences 68–71):

1. Meaning, history, principal families, schema flexibility, partition tolerance and product-specific consistency.
2. Relational versus NoSQL trade-offs, aggregate boundaries, partitioning, replication and workload-led selection.
3. Wide-column partition/clustering design and graph nodes, edges, traversal, path semantics and operational failure modes.
4. Key-value and document access patterns, conditional updates, embedding/referencing, indexes, TTL, schema evolution and idempotent retries.

## Practice and provenance

Eight original curriculum-practice questions remain distinct. Two paraphrased, independently solved current-code MCS-207-derived exercises are added from December 2025 Q1(h) (document database features) and Q5(c) (graph databases). Each records source ID, paper code, session, exact question part, printed source marks, programme context and official PDF URL. The paper header identifies PGDCA-NEW; this is not represented as a BCA_NEW examination sitting. Source marks are provenance only. Unit 15 now has ten questions: eight original and two sourced.

## Validation

Dedicated Vitest coverage checks the four lesson records, sequence/prerequisite chain, published inventory, required NoSQL concepts, worked examples, question completeness and learner-facing neutrality. Course-wide Playwright inventory assertions are updated to 16 modules, 77 published lessons, 158 questions and 30 current-code-derived exercises. Exact-head CI must pass lint, typecheck, unit tests, production build and Playwright E2E before merge.

## Boundaries

Only DBMS Unit 15 is in scope. DSA, Statistical Techniques, C++ practical work and unrelated product areas remain frozen.
