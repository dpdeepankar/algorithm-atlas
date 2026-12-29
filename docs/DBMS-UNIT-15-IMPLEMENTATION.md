# DBMS Unit 15 Implementation Record

## Scope and coverage

Unit 15 covers NoSQL database models through four lessons (sequences 68–71):

1. Meaning, history, principal families, schema flexibility, partition tolerance and product-specific consistency.
2. Relational versus NoSQL trade-offs, aggregate boundaries, partitioning, replication and workload-led selection.
3. Wide-column partition/clustering design and graph nodes, edges, traversal, path semantics and operational failure modes.
4. Key-value and document access patterns, conditional updates, embedding/referencing, indexes, TTL, schema evolution and idempotent retries.

## Practice and provenance

Eight original curriculum-practice questions cover family selection, compare-and-set/lost updates, embedding versus referencing, partition-size calculation, compound-index design, schema migration, TTL/security and workload-led hybrid selection. Every question has worked steps and remediation, uses origin `curriculum-practice`, and has an empty `sourceRefs` array. No unsupported PYQ provenance is claimed.

## Validation

Dedicated Vitest coverage checks the four lesson records, sequence/prerequisite chain, published inventory, required NoSQL concepts, worked examples, eight-question solution structure and learner-facing neutrality. Historical course-wide inventory assertions are updated to 15 modules and 71 published lessons. Exact-head CI must pass lint, typecheck, unit tests, production build and Playwright E2E before merge.

## Boundaries

Only DBMS Unit 15 is in scope. DSA, Statistical Techniques, C++ practical work and unrelated product areas remain frozen.
