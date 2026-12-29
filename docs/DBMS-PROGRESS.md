# DBMS Course Progress Ledger

**Active course:** Database Management Systems  
**Last updated:** 29 December 2026  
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
| Lessons | 77 | 30 published; 3 Unit 7 drafts | In progress |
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
- Four complete lesson drafts: multivalued dependencies; 4NF decomposition; join dependencies and 5NF; 6NF and DKNF scope. Each contains three worked examples, assumptions, common mistakes and an exam-answer structure.
- Eight original curriculum-practice questions with worked solutions and remediation; no PYQ provenance claimed.
- Dedicated Unit 6 Vitest coverage for lesson/route/prerequisite completeness, topic coverage through 6NF/DKNF, eight-question solution structure and institution-neutrality.
- Exact-head pull_request workflow run #622 (52386170288) passed lint, typecheck, unit tests, production build and Playwright E2E, including DBMS semantic-landmark, keyboard-focus and 390px responsive overflow smoke tests.
- PR #149 squash-merged on 29 December 2026. Verified merge SHA and main SHA: c70d8478902e0d68a9778757626197335e25b7e2.
- No post-merge push workflow run was returned. Responsive/accessibility tests are targeted smoke checks, not a complete WCAG audit.
- Published inventory after merge: 30 lessons and 48 worked questions.

### Unit 7 — active implementation
- Branch: feat/dbms-unit-07-sql-fundamentals, based on main SHA c70d8478902e0d68a9778757626197335e25b7e2.
- Three unpublished lesson drafts are committed:
  1. `u07-sql-environment-schemas-tables-data-types.mdx` (commit c3d9966c472f490726bbf83340ad6d4bf798b166): database/schema/table/view namespaces, SQL data types, precision and scale, NULL three-valued logic, defaults, qualified names and portability.
  2. `u07-ddl-table-definition-and-constraints.mdx` (commit 12049d344837e668307a0517ac36879c207e7dc6): CREATE/ALTER/DROP/TRUNCATE distinctions, keys, CHECK/NOT NULL/UNIQUE/foreign keys, referential actions, staged migrations and destructive-operation risks.
  3. `u07-dml-and-select.mdx` (commit ceece41968403e2e9ae829ace6b25413b652877f): INSERT/UPDATE/DELETE, SELECT projection and aliases, DISTINCT, predicates, BETWEEN/IN/LIKE, NULL three-valued logic, ordering, constraint effects and safe mutation workflow. Includes three worked examples and independent practice.
- Planned five-lesson sequence remains: SQL environment/schemas/tables/types; DDL and constraints; DML and SELECT; DCL and privileges; aggregates, GROUP BY, HAVING and WHERE.
- All three drafts remain unpublished and absent from the learner manifest. The Unit 7 eight-question bank, manifest integration and SQL-specific regression tests remain outstanding.
- Latest implementation commit: ceece41968403e2e9ae829ace6b25413b652877f.
- Live compare main...Unit7 branch: 5 commits ahead, 0 behind; changed paths are three Unit 7 lesson drafts and this progress ledger. No unrelated paths.
- Exact-head workflow lookup for commit cece41968403e2e9ae829ace6b25413b652877f returned no pull_request or push workflow runs and combined status returned no statuses. No PR exists yet. Do not claim CI validation.
- Next: finish DCL and aggregate/grouping lessons, create eight complete solved SQL questions, integrate all five lessons, add SQL regression tests, then open one coherent Unit 7 PR.

## Outstanding scope

- Units 7–16, with Unit 16 explicitly covering distributed DBMS architecture, fragmentation, replication, distributed query processing, active databases, XML, blockchain, multimedia and web-application databases.
- At least eight complete worked questions per remaining unit.
- Four block assessments and three current-format 3-hour/100-mark practice papers, with complete solutions and marking guidance.
- Formula/reference material, ER and schema practice, relational algebra/normalization/SQL tools where useful and testable, revision sheets and exam-answer strategy.
- DBMS-only practical companion after corresponding theory is complete.
- Final integration, accessibility, responsive, content, provenance, calculation and browser audit.

## Provenance policy

Every PYQ-derived item must record paper code, session, exact question number/part, source ID and official URL. MCS-023 predecessor evidence is not interchangeable with MCS-207. Original curriculum practice must remain explicitly labelled. Never invent sessions or question mappings.
