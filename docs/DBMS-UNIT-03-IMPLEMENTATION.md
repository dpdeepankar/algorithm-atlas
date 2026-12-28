# DBMS Unit 3 Implementation Record

**Milestone:** ER/EER modelling and relational mapping  
**Branch:** `feat/dbms-unit-03-er-eer-model`  
**Base main SHA:** `90f0329fa208c92f25185bb9f26c3a8fe5661958`

## Delivered

- Five sequential lessons: entity types/attributes/relationships; cardinality/participation/weak entities; ER notation and scenario modelling; EER specialization/generalization/inheritance; mapping ER/EER designs into relations.
- Eight original curriculum-practice questions with complete worked steps and remediation.
- Manifest publishes fifteen complete lessons across Units 1–3, with valid prerequisite links and lesson routes.
- Course overview and question-bank totals updated to twenty-four worked questions.
- Regression tests cover Unit 3 lesson depth/structure, module topic coverage, routes, prerequisites, question completeness and honest provenance.

## Conceptual correctness checks

- Maximum cardinality is kept distinct from minimum participation.
- Weak-entity full keys include owner keys and partial keys.
- Relationship attributes are mapped to associative relations.
- 1:N, 1:1, M:N and n-ary mappings are distinguished.
- EER disjointness/overlap is independent of total/partial completeness.
- Subtype mapping documents the enforcement gap for total and disjoint membership; ordinary foreign keys alone do not guarantee exactly one subtype row.

## Provenance and scope

All eight questions are explicitly labelled `curriculum-practice` with empty source references. No past-paper origin is claimed without exact question-level verification. Learner-facing content remains institution-neutral. No DSA or Statistical Techniques files are changed. No DBMS practicals or later-unit placeholders are introduced.

## Acceptance

Do not merge until exact-head lint, typecheck, unit tests, production build and Playwright pass. Also inspect route integrity, responsive/accessibility behaviour, lesson depth, ER/EER mapping correctness and prohibited learner-facing terminology.
