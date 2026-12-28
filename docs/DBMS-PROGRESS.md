# DBMS Course Progress Ledger

**Active course:** Database Management Systems  
**Last updated:** 28 December 2026  
**Status:** In progress; Units 1–4 merged. Unit 5 PR #148 is open; exact-head CI failed on manifest metadata and the defect was corrected in a follow-up commit. A new exact-head workflow result is not yet available.

## Frozen boundaries

- DSA: complete and permanently frozen. No edits, audits, refactors or reopenings.
- Statistical Techniques: complete and frozen. No edits, audits, refactors or reopenings.
- DBMS is the sole active course-development priority.
- BCSL-135 C++ practical content is excluded from the DBMS theory and DBMS practical companion.
- Learner-facing DBMS content must remain institution-neutral.

## Delivery inventory

| Area | Planned | Published / implemented | Status |
|---|---:|---:|---|
| Official units | 16 | 4 published | In progress |
| Lessons | 77 | 20 published; 6 Unit 5 release candidates | In progress |
| Unit-wise questions | At least 128 | 32 published; 8 Unit 5 release-candidate questions | In progress |
| Block assessments | 4 | 0 | Not started |
| Full timed practice papers | 3 | 0 | Not started |
| DBMS practical sessions | 10 | 0 | Not started |
| Final audit | 1 | 0 | Not started |

Counts describe repository content, not learner mastery or guaranteed exam performance.

## Milestones

### Foundation — merged
- PR #143 merged; establishes the 16-unit/four-block map, 77-lesson plan, 21-paper source catalogue, provenance rules, PYQ topic map and blueprint.
- Merge SHA: 3aaef89be7f42dda7ea3debee9348b4b328d4c16.

### Unit 1 — merged
- PR #144 merged after exact-head CI run 52262406127 succeeded.
- Four lessons and eight curriculum-practice questions; DBMS registry, routes, search, dropdown, landing page and question-bank page added.
- Merge SHA: a3973cdcb7732f0b6f3e5ae2500a40788c9d4cda.
- No post-merge push workflow was returned for the merge SHA.

### Unit 2 — merged
- PR #145 merged after exact-head validation.
- Six lessons and eight original curriculum-practice questions.
- Published inventory after merge: ten lessons and sixteen worked questions.

### Unit 3 — merged
- PR #146 merged after exact-head CI run #611 passed, including Playwright E2E.
- Five lessons and eight original curriculum-practice questions.
- Merge SHA: 538d611fe312c5878efa56807b2fc1ba5fcb9670.
- Published inventory after merge: fifteen lessons and twenty-four worked questions.

### Unit 4 — merged
- PR #147 merged on 28 December 2026.
- Exact-head commit: e326a3c37820eac84d77ea8eb96e97a00b201550.
- Exact-head pull_request workflow run #612 (52298027642) completed successfully.
- Five lessons and eight original curriculum-practice questions.
- Published inventory after merge: twenty lessons and thirty-two worked questions.
- Merge SHA: e95c30eda5c2f10423116c1eba516f9006313f53.
- No post-merge push workflow run was returned.

### Unit 5 — implementation complete; PR/validation pending
- Branch: feat/dbms-unit-05-integrity-normalization.
- Base main SHA: e95c30eda5c2f10423116c1eba516f9006313f53.
- Six unpublished lesson drafts cover integrity/key design; anomalies; functional dependencies, attribute closure and candidate keys; 1NF/2NF; 3NF/BCNF; lossless join and dependency preservation.
- Latest lesson commit: d91eb05fe7e72ce2fb95065171bc65af12f1e634; implementation-record updates follow it.
- PR #148 is open: https://github.com/dpdeepankar/algorithm-atlas/pull/148.
- Exact-head workflow run #613 (52323054797) failed in Unit tests: `modules[4]` lacked required `slug` and `level` fields. Lint and typecheck passed; build and Playwright were skipped after the test failure.
- Corrected the Unit 5 module metadata (`slug: unit-05-integrity-functional-dependencies-and-normalization`, `level: Core`) in commit d8f6bbf898058c880e9fd4343b4c7bc681bcdaf2.
- The new head has not yet returned a pull_request workflow run; publication remains blocked pending a fresh exact-head green result.
- Eight complete original curriculum-practice questions added; no PYQ provenance claimed.
- Six lesson records and sequential prerequisites added to the branch manifest; course overview reflects 26 lessons and 40 questions after merge.
- Unit 5 regression coverage added for six lesson routes/prerequisites/depth and eight question records.
- Still required: fresh exact-head CI, exact branch comparison, learner-facing prohibited-term scan, responsive/accessibility evidence and review of all required gates.

## Outstanding scope

- Units 5–16, with Unit 16 explicitly covering distributed DBMS architecture, fragmentation, replication, distributed query processing, active databases, XML, blockchain, multimedia and web-application databases.
- At least eight complete worked questions per remaining unit.
- Four block assessments and three current-format 3-hour/100-mark practice papers, with complete solutions and marking guidance.
- Formula/reference material, ER and schema practice, relational algebra/normalization/SQL tools where useful and testable, revision sheets and exam-answer strategy.
- DBMS-only practical companion after corresponding theory is complete.
- Final integration, accessibility, responsive, content, provenance, calculation and browser audit.

## Provenance policy

Every PYQ-derived item must record paper code, session, exact question number/part, source ID and official URL. MCS-023 predecessor evidence is not interchangeable with MCS-207. Original curriculum practice must remain explicitly labelled. Never invent sessions or question mappings.
