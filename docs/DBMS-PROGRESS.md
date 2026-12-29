# DBMS Course Progress Ledger

**Active course:** Database Management Systems  
**Last updated:** 29 December 2026  
**Status:** In progress; Units 1–6 merged. Unit 7 is a complete release candidate staged as draft content until exact-head validation and merge.

## Frozen boundaries

- DSA: complete and permanently frozen. No edits, audits, refactors or reopenings.
- Statistical Techniques: complete and frozen. No edits, audits, refactors or reopenings.
- DBMS is the sole active course-development priority.
- BCSL-135 C++ practical content is excluded from the DBMS theory and DBMS practical companion.
- Learner-facing DBMS content must remain institution-neutral.

## Delivery inventory

| Area | Planned | Published / implemented | Status |
|---|---:|---:|---|
| Official units | 16 | 6 published; Unit 7 release candidate | In progress |
| Lessons | 77 | 30 published; 5 Unit 7 draft lessons | In progress |
| Unit-wise questions | At least 128 | 48 published; 8 Unit 7 draft questions | In progress |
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
- Exact-head pull_request workflow run #612 passed.
- Five lessons and eight original curriculum-practice questions.
- Merge SHA: e95c30eda5c2f10423116c1eba516f9006313f53.
- No post-merge push workflow run was returned.

### Unit 5 — merged
- PR #148 merged on 28 December 2026.
- Six complete lessons: integrity/key design; anomalies; functional dependencies, attribute closure and candidate keys; 1NF/2NF; 3NF/BCNF; lossless join and dependency preservation.
- Eight original curriculum-practice questions with worked solutions; no unsupported PYQ provenance claimed.
- Initial exact-head run #613 failed because the Unit 5 module lacked required slug and level metadata. The metadata was corrected without weakening tests.
- Corrected exact-head commit: 2ac2c8668784cbe00313e741db612b3c2ce0a8fc.
- Exact-head pull_request workflow run #615 (52333592565) passed lint, typecheck, unit tests, production build and Playwright browser E2E.
- Squash merge SHA: 52dbe5392337f4f432dce07bce20813fc480a054.
- No post-merge push workflow run was returned.
- Published inventory after merge: 26 lessons and 40 worked questions.

### Unit 6 — merged
- Branch: feat/dbms-unit-06-higher-normal-forms.
- Base main SHA: 52dbe5392337f4f432dce07bce20813fc480a054.
- Four complete lesson drafts: multivalued dependencies; 4NF decomposition; join dependencies and 5NF; 6NF and DKNF scope. Each contains three worked examples, assumptions, common mistakes and an exam-answer structure.
- Eight original curriculum-practice questions with worked solutions and remediation; no PYQ provenance claimed.
- Dedicated Unit 6 Vitest coverage for lesson/route/prerequisite completeness, topic coverage through 6NF/DKNF, eight-question solution structure and institution-neutrality.
- Exact-head pull_request workflow run #622 (52386170288) passed lint, typecheck, unit tests, production build and Playwright E2E, including DBMS semantic-landmark, keyboard-focus and 390px responsive overflow smoke tests.
- PR #149 squash-merged on 29 December 2026. Verified merge SHA and main SHA: c70d8478902e0d68a9778757626197335e25b7e2.
- No post-merge push workflow run was returned. Responsive/accessibility tests are targeted smoke checks, not a complete WCAG audit.
- Published inventory after merge: 30 lessons and 48 worked questions.

### Unit 7 — active release candidate
- Branch: feat/dbms-unit-07-sql-fundamentals; base main SHA c70d8478902e0d68a9778757626197335e25b7e2.
- Five complete lesson drafts: SQL environment/schemas/types; DDL and constraints; DML and SELECT; DCL/users/roles/privileges; aggregates/GROUP BY/HAVING.
- DCL covers authentication versus authorization, object privileges, role inheritance, GRANT OPTION, REVOKE dependencies and least privilege. Aggregate lesson covers COUNT(*) versus COUNT(column), NULL handling, grouping, WHERE/HAVING and weighted-average pitfalls.
- Eight original curriculum-practice questions cover constraints, composite foreign keys, staged migration, DML predicates, three-valued logic, least-privilege grants, aggregate NULL semantics and grouped query calculation. Each has at least six solution steps and remediation; no PYQ provenance is claimed.
- Manifest registers five sequential Unit 7 lessons (sequences 31–35) after Unit 6 with `status: draft`; question bank contains eight Unit 7 items, but course and question-bank pages expose only units with published lessons. Branch inventory: 35 registered lessons, of which 30 are published; 56 total bank records, of which 48 are exposed as published practice.
- Dedicated Unit 7 tests cover lesson routes/prerequisites, SQL topic coverage, question completeness and learner-facing institution-neutrality.
- Course overview copy updated for the release-candidate inventory.
- Lesson commits: DCL 88b0107b42e28e80c12360c5e612375a82839ed5; aggregates d33eaf4b5a6c1771e7f755877e8bf0b964dd0a86. Question bank 419ece51bffebd8ad751fe5928ffc5f7c6adcb9b; manifest 0e397bdb78590650e85f322bab6d80f0e3828735.
- Pending: exact-head lint, typecheck, unit tests, production build, Playwright, route/link, responsive, accessibility, content and provenance validation. Do not claim CI success until it runs on the final PR head.
- Keep Unit 7 unpublished on main until one coherent PR passes all required gates and is merged.

- Exact-head pull_request workflow run #623 (52423034579) failed in Unit 7 validation after lint and typecheck passed. Four suites failed during curriculum registry initialization because lessons[30]–[32] used unsupported difficulty `Core`; supported lesson difficulty values are Introductory, Intermediate and Advanced. No lesson content or assertions were implicated. Corrected those three manifest entries to Intermediate in commit 5f3e06016940850b1db70380d6b581df852b44dd. Await a fresh exact-head run; build and Playwright were skipped after unit-test failure.

- Exact-head pull_request workflow run #626 (52438798841) ran on the PR merge ref. Lint and typecheck passed; unit tests exposed the actual issue: Unit 1 and Unit 6 tests expected `dbmsRegistry.lessons` to contain only 30 records, but the registry intentionally includes all 35 manifest records, including five Unit 7 candidates. The prior correction changed module-count assertions but did not update the published-lesson count assertions. Corrected the release boundary instead of weakening counts: Unit 7 manifest entries are now `draft`, Unit 1/6 tests count only published lessons, Unit 7 tests assert draft status and exactly 30 published lessons, and course/question-bank pages derive visible modules and question counts only from published lessons. This also fixes a genuine pre-release exposure: the prior branch had labelled Unit 7 lessons published and exposed all 56 questions despite the PR body saying not to publish before merge. Full validation must run on the new exact head; build and Playwright were skipped in run #626.

## Publication-boundary correction (Unit 7 release candidate)\n\n- Unit 7 content is complete but is not learner-published before merge. The five manifest lessons are staged as `draft`; the lesson route already rejects draft records. Course overview hides modules without published lessons, and the question-bank page filters to modules with published lessons so Unit 7 questions remain inaccessible until release. Published counts remain 30 lessons and 48 questions.\n- This correction is intentionally included in the Unit 7 PR because the earlier candidate had inconsistent status and visibility despite the PR release boundary.\n\n## Outstanding scope

- Units 8–16, with Unit 16 explicitly covering distributed DBMS architecture, fragmentation, replication, distributed query processing, active databases, XML, blockchain, multimedia and web-application databases.
- At least eight complete worked questions per remaining unit.
- Four block assessments and three current-format 3-hour/100-mark practice papers, with complete solutions and marking guidance.
- Formula/reference material, ER and schema practice, relational algebra/normalization/SQL tools where useful and testable, revision sheets and exam-answer strategy.
- DBMS-only practical companion after corresponding theory is complete.
- Final integration, accessibility, responsive, content, provenance, calculation and browser audit.

## Provenance policy

Every PYQ-derived item must record paper code, session, exact question number/part, source ID and official URL. MCS-023 predecessor evidence is not interchangeable with MCS-207. Original curriculum practice must remain explicitly labelled. Never invent sessions or question mappings.

- Publication-gate correction commit: `abe5ab17544e68709b9b7a542aac83389583516b`. Unit 7 lessons are draft, the course overview excludes the unmerged module, and the question-bank page excludes its eight questions. Unit 1/6 regression tests now assert 30 published lessons rather than 30 total registry records. PR #150 remains open pending fresh exact-head CI.
- Exact-head pull_request workflow run #629 (52446711406) failed at typecheck after lint passed. `apps/web/lib/dbms-unit-07.test.ts` referenced `dbmsRegistry` without importing it, causing TS2304 and implicit-any TS7006 errors. Added the same explicit `dbmsRegistry` import pattern used by the Unit 6 test in commit `8a38206182a3f85fda708745cd4bc7e38643f341`. Unit tests/build/Playwright were skipped by the workflow after typecheck failure. A fresh exact-head run is required.
