# DBMS Full Practice Paper 3 — Implementation Record

**Milestone:** Third original full-length DBMS practice paper  
**Branch:** `feat/dbms-full-practice-paper-03`  
**Base:** Paper 2 verified merge plus progress-ledger reconciliation  
**Status:** Implemented candidate; exact-head CI and review pending.

## Assessment contract
- Generated curriculum practice only; not an authentic past paper and no PYQ provenance is claimed.
- 180 minutes and 100 marks.
- Q1 compulsory for 40 marks; attempt any three of Q2–Q5, each worth 20 marks.
- Twenty-four sub-questions have worked answers and item-level marking points.
- Attempt state is held in browser memory; no persistent readiness or mastery score is calculated.

## Coverage
- Compulsory: keys/integrity, ER cardinality, relational algebra, SQL grouping, 2NF, index access cost, lost updates and checkpoint recovery.
- Optional: referential actions, NULL-safe anti-joins, window functions, safe schema migration, attribute closure, 3NF synthesis, lossless decomposition, denormalisation, schedule recoverability, lock compatibility, replication, sagas, idempotent warehouse loads, graph modelling, XML security, and blockchain/media storage boundaries.

## Validation
- Vitest checks paper structure, mark totals, 24 unique worked parts, generated-practice labelling, institution-neutrality and topic coverage.
- Playwright covers catalogue navigation, exactly-three optional selection, submission/solution reveal and 390px overflow.
- Required exact-head CI: lint, typecheck, unit tests, production build and browser E2E. Do not merge until all pass.

## Scope boundaries
No DSA, Statistical Techniques, C++ practical or unrelated product files are in scope. This milestone does not claim authentic PYQ mapping.