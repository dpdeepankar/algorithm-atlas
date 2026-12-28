# DBMS Course Progress Ledger

**Active course:** Database Management Systems  
**Last updated:** 28 December 2026  
**Status:** In progress; Units 1–2 merged, Unit 3 lesson development underway.

## Frozen boundaries

- DSA: complete and permanently frozen. No edits, audits, refactors or reopenings.
- Statistical Techniques: complete and frozen. No edits, audits, refactors or reopenings.
- DBMS is the sole active course-development priority.
- BCSL-135 C++ practical content is excluded from the DBMS theory and DBMS practical companion.
- Learner-facing DBMS content must remain institution-neutral.

## Delivery inventory

| Area | Planned | Published / implemented | Status |
|---|---:|---:|---|
| Official units | 16 | 2 | In progress |
| Lessons | 77 | 10 published; 1 Unit 3 draft on an unmerged branch | In progress |
| Unit-wise questions | At least 128 | 16 | In progress |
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

### Unit 2 — merged

- PR #145 merged after exact-head CI run #607 (`52277798920`) passed lint, typecheck, unit tests, production build and Playwright browser E2E.
- Six lessons and eight curriculum-practice questions published; all questions retain honest curriculum-practice provenance.
- Merge SHA: `90f0329fa208c92f25185bb9f26c3a8fe5661958`.
- Main was verified at the merge SHA. No `push` workflow run was returned for that SHA; post-merge CI is not claimed.
- The earlier lint regression was a literal escaped newline in the course page and was corrected before the successful exact-head run.

### Unit 3 — in progress

- Branch: `feat/dbms-unit-03-er-model`, based on verified main after PR #145.
- First lesson draft committed at `ac08a6587edf512b5e42bdec255a4dd30ad9b9fc`: entities, attributes, identifiers, relationship types and relationship attributes.
- The draft is not in the manifest and is not published. Complete the remaining four planned lessons and eight aligned questions, then update manifest, tests, course page and implementation record in one coherent PR.
- No PYQ provenance is claimed until exact question-level source mapping is verified.

## Outstanding scope

- Units 3–16, with Unit 16 explicitly covering distributed DBMS architecture, fragmentation, replication, distributed query processing, active databases, XML, blockchain, multimedia and web-application databases.
- At least eight complete worked questions per remaining unit.
- Four block assessments and three current-format 3-hour/100-mark practice papers, with complete solutions and marking guidance.
- Formula/reference material, ER and schema practice, relational algebra/normalization/SQL tools where useful and testable, revision sheets and exam-answer strategy.
- DBMS-only practical companion after corresponding theory is complete.
- Final integration, accessibility, responsive, content, provenance, calculation and browser audit.

## Provenance policy

Every PYQ-derived item must record paper code, session, exact question number/part, source ID and official URL. MCS-023 predecessor evidence is not interchangeable with MCS-207. Original curriculum practice must remain explicitly labelled. Never invent sessions or question mappings.
