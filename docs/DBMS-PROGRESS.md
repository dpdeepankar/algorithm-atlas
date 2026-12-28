# DBMS Course Progress Ledger

**Active course:** Database Management Systems  
**Last updated:** 28 December 2026  
**Status:** In progress; Units 1–6 merged. Unit 7 is the active development milestone.

## Frozen boundaries

- DSA: complete and permanently frozen. No edits, audits, refactors or reopenings.
- Statistical Techniques: complete and frozen. No edits, audits, refactors or reopenings.
- DBMS is the sole active course-development priority.
- BCSL-135 C++ practical content is excluded from the DBMS theory and DBMS practical companion.
- Learner-facing DBMS content must remain institution-neutral.

## Delivery inventory

| Area | Planned | Published / implemented | Status |
|---|---:|---:|---|
| Official units | 16 | 6 published | In progress |
| Lessons | 77 | 30 published; Unit 7 first lesson drafted | In progress |
| Unit-wise questions | At least 128 | 48 published | In progress |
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
- Four complete lesson drafts are committed: multivalued dependencies; 4NF decomposition; join dependencies and 5NF; 6NF and DKNF scope. Each contains three worked examples, assumptions, common mistakes and an exam-answer structure.
- Eight original curriculum-practice questions with worked solutions and remediation are added to the question bank; no PYQ provenance is claimed.
- Manifest now registers Unit 6 and four sequential lesson routes (planned sequence 27–30). The course overview on the branch reflects 30 lessons and 48 questions.
- Lesson commits: c469af1b3b420a046e67d24e6591f284903dfd8d, d62f7ca6a5ac2598fc71b27106338050c62f8439 and 6420b11522bd5d300fd30b98303e5cc3990b567c. Question-bank, manifest and overview commits are also on the branch.
- Added dedicated Unit 6 Vitest coverage for lesson/route/prerequisite completeness, topic coverage through 6NF/DKNF, eight-question solution structure and institution-neutrality. Updated the existing DBMS registry inventory assertion and course overview totals.
- Exact-head pull_request workflow run #618 (52355411786) failed at lint before later gates ran. Root cause: Next.js ESLint rule `@next/next/no-assign-module-variable` rejected a test-local variable named `module` in `apps/web/lib/dbms-unit-06.test.ts` (line 13). Renamed it to `unitModule`; no test was removed or weakened.
- Corrective commit: 410b90d5ad3fc75b36d83860e68a737c6e17c624. The follow-up exact-head pull_request workflow run #619 (52365483116), associated with branch commit `fffdc49d37894f119635ec1ca846133acc63fc74`, passed lint, typecheck, unit tests, production build and Playwright browser E2E.
- Added `.github/e2e/dbms-accessibility-responsive.spec.cjs` with semantic-main/heading and keyboard-focus smoke checks plus 390px viewport overflow checks for the DBMS course and Unit 6 lesson routes (commit `215bed485fec16fbd5014d55773237ca184111d2`).
- Exact-head pull_request workflow run #621 (52376025809) ran on the merge ref for branch commit d28e178192583dec6e47fa1a3ac56f51ee8d93cd. Lint, typecheck, unit tests and production build passed; Playwright reported 128 passed and one failure in the new DBMS smoke spec. Root cause was a heading text assertion expecting a space between adjacent inline text nodes (`DatabaseManagement Systems` was rendered without that whitespace), not an application navigation or layout failure.
- Fixed the assertion to check the two stable heading text fragments independently. Correction commit: 91a2e4f418fe557efa80296149563bed875c0263. This preserves the heading check and does not relax the semantic landmark, keyboard focus or mobile overflow assertions.
- Exact-head pull_request workflow run #622 (52386170288) passed on head `b0909f7fd762d2e6ed9f327df8f11dff03dc9448`. The job completed lint, typecheck, unit tests, production build and Playwright E2E successfully; the Playwright suite included the new DBMS semantic-landmark, keyboard-focus and 390px responsive overflow smoke tests.
- PR #149 was squash-merged on 29 December 2026. Verified merge SHA and new main SHA: `c70d8478902e0d68a9778757626197335e25b7e2`.
- No post-merge push workflow run was returned for the merge SHA. The responsive/accessibility checks are targeted smoke tests, not a complete WCAG audit.
- Published inventory after merge: 30 lessons and 48 worked questions.

### Unit 7 — active implementation
- Branch: `feat/dbms-unit-07-sql-fundamentals`, created from main at `c70d8478902e0d68a9778757626197335e25b7e2`.
- Two unpublished lesson drafts committed: `u07-sql-environment-schemas-tables-data-types.mdx` (commit `c3d9966c472f490726bbf83340ad6d4bf798b166`) and `u07-ddl-table-definition-and-constraints.mdx` (commit `12049d344837e668307a0517ac36879c207e7dc6`). Lesson 1 explains database/schema/table/view namespaces, SQL data types, precision and scale, NULL three-valued logic, defaults, qualified names, portability and a worked CREATE TABLE/INSERT example. Lesson 2 covers CREATE/ALTER/DROP/TRUNCATE distinctions, keys, CHECK/NOT NULL/UNIQUE/foreign keys, referential actions, staged migrations and destructive-operation risks.
- Unit 7's planned sequence remains five lessons: SQL environment/schemas/tables/types; DDL and constraints; DML and SELECT; DCL and privileges; aggregates, GROUP BY, HAVING and WHERE.
- Both lessons are development drafts only: not in the manifest, not published and not yet covered by CI. The second lesson includes three worked examples and six independent practice prompts. Complete the remaining lessons and the eight-question bank before opening one Unit 7 PR.


## Outstanding scope

- Units 7–16, with Unit 16 explicitly covering distributed DBMS architecture, fragmentation, replication, distributed query processing, active databases, XML, blockchain, multimedia and web-application databases.
- At least eight complete worked questions per remaining unit.
- Four block assessments and three current-format 3-hour/100-mark practice papers, with complete solutions and marking guidance.
- Formula/reference material, ER and schema practice, relational algebra/normalization/SQL tools where useful and testable, revision sheets and exam-answer strategy.
- DBMS-only practical companion after corresponding theory is complete.
- Final integration, accessibility, responsive, content, provenance, calculation and browser audit.

## Provenance policy

Every PYQ-derived item must record paper code, session, exact question number/part, source ID and official URL. MCS-023 predecessor evidence is not interchangeable with MCS-207. Original curriculum practice must remain explicitly labelled. Never invent sessions or question mappings.
