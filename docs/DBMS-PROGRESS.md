# DBMS Course Progress Ledger

**Active course:** Database Management Systems  
**Last updated:** 28 December 2026  
**Status:** In progress; Units 1–3 merged, Unit 4 implementation and validation in progress.

## Frozen boundaries

- DSA: complete and permanently frozen. No edits, audits, refactors or reopenings.
- Statistical Techniques: complete and frozen. No edits, audits, refactors or reopenings.
- DBMS is the sole active course-development priority.
- BCSL-135 C++ practical content is excluded from the DBMS theory and DBMS practical companion.
- Learner-facing DBMS content must remain institution-neutral.

## Delivery inventory

| Area | Planned | Published / implemented | Status |
|---|---:|---:|---|
| Official units | 16 | 4 | In progress |
| Lessons | 77 | 20 | In progress |
| Unit-wise questions | At least 128 | 32 | In progress |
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

- PR #145 merged on 28 December 2026 after exact-head validation.
- Six lessons and eight original curriculum-practice questions.
- Total published inventory after merge: ten lessons and sixteen worked questions.
- No PYQ-derived questions are claimed without exact question-level source verification.

### Unit 3 — merged

- PR #146 merged on 28 December 2026 after exact-head CI run #611 passed, including Playwright E2E.
- Five lessons and eight original curriculum-practice questions.
- Merge SHA: `538d611fe312c5878efa56807b2fc1ba5fcb9670`.
- Published inventory after merge: fifteen lessons and twenty-four worked questions.

### Unit 4 — implementation branch

- Branch: `feat/dbms-unit-04-file-organization`.
- Five lessons cover physical records/pages and blocking factor; heap and sequential organisation; indexed and indexed-sequential organisation; hashing and collision handling; index types, B/B+ tree structures and multi-key access paths.
- Eight original curriculum-practice questions with worked calculations and explanations.
- Manifest, course overview, question-bank totals, route/prerequisite tests and progress ledger updated for twenty lessons and thirty-two questions.
- Exact-head CI and merge are pending.

## Outstanding scope

- Units 5–16, with Unit 16 explicitly covering distributed DBMS architecture, fragmentation, replication, distributed query processing, active databases, XML, blockchain, multimedia and web-application databases.
- At least eight complete worked questions per remaining unit.
- Four block assessments and three current-format 3-hour/100-mark practice papers, with complete solutions and marking guidance.
- Formula/reference material, ER and schema practice, relational algebra/normalization/SQL tools where useful and testable, revision sheets and exam-answer strategy.
- DBMS-only practical companion after corresponding theory is complete.
- Final integration, accessibility, responsive, content, provenance, calculation and browser audit.

## Provenance policy

Every PYQ-derived item must record paper code, session, exact question number/part, source ID and official URL. MCS-023 predecessor evidence is not interchangeable with MCS-207. Original curriculum practice must remain explicitly labelled. Never invent sessions or question mappings.
