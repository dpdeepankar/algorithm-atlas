# DBMS Course Progress Ledger

**Active course:** Database Management Systems  
**Last updated:** 28 December 2026  
**Status:** In progress; Units 1–3 implemented, Unit 3 exact-head validation pending.

## Frozen boundaries

- DSA: complete and permanently frozen. No edits, audits, refactors or reopenings.
- Statistical Techniques: complete and frozen. No edits, audits, refactors or reopenings.
- DBMS is the sole active course-development priority.
- BCSL-135 C++ practical content is excluded from the DBMS theory and DBMS practical companion.
- Learner-facing DBMS content must remain institution-neutral.

## Delivery inventory

| Area | Planned | Published / implemented | Status |
|---|---:|---:|---|
| Official units | 16 | 3 | In progress |
| Lessons | 77 | 15 | In progress |
| Unit-wise questions | At least 128 | 24 | In progress |
| Block assessments | 4 | 0 | Not started |
| Full timed practice papers | 3 | 0 | Not started |
| DBMS practical sessions | 10 | 0 | Not started |
| Final audit | 1 | 0 | Not started |

Counts describe repository content, not learner mastery or guaranteed exam performance.

## Milestones

### Foundation — merged

- PR #143 merged.
- Establishes the 16-unit/four-block map, 77-lesson plan, 21-paper source catalogue, provenance rules, PYQ topic map and blueprint.
- Merge SHA: `3aaef89be7f42dda7ea3debee9348b4b328d4c16`.

### Unit 1 — merged

- PR #144 merged after exact-head CI run `52262406127` succeeded.
- Four lessons and eight curriculum-practice questions.
- DBMS course registry, routes, search, dropdown, landing page and question-bank page added.
- Merge SHA: `a3973cdcb7732f0b6f3e5ae2500a40788c9d4cda`.
- No post-merge push workflow run was returned for the merge SHA; do not claim post-merge CI green.

### Unit 2 — merged\n\n- PR #145 merged on 28 December 2026 after exact-head validation.\n- Six lessons and eight original curriculum-practice questions.\n- Total published inventory after merge: ten lessons and sixteen worked questions.\n- No PYQ-derived questions are claimed without exact question-level source verification.\n\n### Unit 3 — implementation branch\n\n- Branch: `feat/dbms-unit-03-er-eer-model`.\n- Five lessons cover entity/attribute/relationship modelling, cardinality and participation, weak entities, ER notation, EER inheritance and mapping into relations.\n- Eight original curriculum-practice questions with worked solutions and remediation.\n- Manifest, course overview, route/prerequisite tests and progress ledger updated for fifteen lessons and twenty-four questions.\n- Exact-head CI and final merge are pending.\n\n### Historical Unit 2 implementation details (superseded)

- Branch: `feat/dbms-unit-02-relational-model`.
- Six lessons and eight curriculum-practice questions implemented.
- Manifest and landing page updated; tests extended for Unit 2.
- Initial exact-head CI run `52263496063` failed at lint: a literal `\\n` sequence was inserted into `apps/web/app/courses/dbms/page.tsx`, causing an ESLint parsing error at line 15. All later gates were skipped.
- Corrected the source newline in commit `0a8a26585d91d7c2b1030d00a00ca339e24cf053`. A fresh workflow run for that exact SHA had not yet appeared at the latest check; do not merge until all required gates pass.
- PYQ-derived questions remain zero in Units 1–2 because question-level mapping has not yet been independently verified.

## Outstanding scope

- Units 4–16, with Unit 16 explicitly covering distributed DBMS architecture, fragmentation, replication, distributed query processing, active databases, XML, blockchain, multimedia and web-application databases.
- At least eight complete worked questions per remaining unit.
- Four block assessments and three current-format 3-hour/100-mark practice papers, with complete solutions and marking guidance.
- Formula/reference material, ER and schema practice, relational algebra/normalization/SQL tools where useful and testable, revision sheets and exam-answer strategy.
- DBMS-only practical companion after corresponding theory is complete.
- Final integration, accessibility, responsive, content, provenance, calculation and browser audit.

## Provenance policy

Every PYQ-derived item must record paper code, session, exact question number/part, source ID and official URL. MCS-023 predecessor evidence is not interchangeable with MCS-207. Original curriculum practice must remain explicitly labelled. Never invent sessions or question mappings.
