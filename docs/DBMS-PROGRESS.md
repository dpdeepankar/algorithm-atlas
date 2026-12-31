# DBMS Course Progress Ledger

**Active course:** Database Management Systems  
**Last updated:** 31 December 2026  
**Status:** Published course inventory and route/responsive smoke audit verified; final pedagogical, solution-correctness and link-target audit remains in progress. All 16 units and 77 theory lessons, 162 worked questions (128 original plus 34 current-code-derived), 16 unit assessments, four block assessments, three original full-length practice papers, ten PostgreSQL 16 practical sessions and the 16-unit revision reference are published. All five current-code MCS-207 papers and all 16 predecessor MCS-023 papers are fully question-indexed across Q1–Q5. Current-code-derived practice is published in 10 units. The all-lesson route and mobile smoke audit passed on exact PR head; this is not a full WCAG conformance claim or a substitute for content-level correctness review.

## Frozen boundaries

- DSA: complete and permanently frozen. No edits, audits, refactors or reopenings.
- Statistical Techniques: complete and frozen. No edits, audits, refactors or reopenings.
- DBMS is the sole active course-development priority.
- BCSL-135 C++ practical content is excluded from the DBMS theory and DBMS practical companion.
- Learner-facing DBMS content must remain institution-neutral.

## Delivery inventory

| Area | Planned | Published / implemented | Status |
|---|---:|---:|---|
| Official units | 16 | 16 published | Complete |
| Lessons | 77 | 77 published | Complete |
| Unit-wise questions | At least 128 | 162 published: 128 original curriculum practice plus 34 current-code MCS-207-derived exercises | Complete |
| Unit assessments | 16 | 16 integrated and merged in PR #160 | Complete |
| Block assessments | 4 | 4 implemented and merged in PR #161 | Complete |
| Full timed practice papers | 3 | 3 merged and verified (PRs #163–#165) | Complete |
| DBMS practical sessions | 10 | 10 published; PostgreSQL 16 runtime and browser checks passed in PR #167 | Complete |
| Revision and quick reference | 16 units | 16 units; 59 rule/example/caveat entries | Complete; route and content checks in final audit |
| Current-code PYQ index and derived practice | 5 papers | All five papers indexed across Q1–Q5; 34 independently solved, provenance-linked exercises | Complete |
| Legacy PYQ index | 16 papers | All 16 predecessor MCS-023 papers have complete Q1–Q5 question-level indexes in Phases 2B–2Q | Complete; June 2016 is historical context outside the primary ten-year window |
| Final integration audit | 1 | Inventory/provenance audit merged; route/link/E2E audit in progress | In progress |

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

### Unit 7 — merged
- PR #150 merged by squash on 29 December 2026 after exact-head pull_request workflow run #630 (52454219162) passed all pipeline stages.
- Exact validated PR head: fe59e322775ac7d9a9a60f4c4dce773e614502d4.
- Squash merge SHA and verified main SHA: 1a207fc26417ab5b54c9fb2511e406e4662a4c5a.
- Five complete lessons: SQL environment/schemas/types; DDL and constraints; DML and SELECT; DCL/users/roles/privileges; aggregate functions/GROUP BY/HAVING.
- Eight original curriculum-practice questions with worked solutions and remediation; no unsupported PYQ provenance claimed.
- Unit 7 lessons were staged as draft before merge. Course overview and question bank filter by published module/lesson state; the PR merge is the publication event. The pre-merge published inventory remained 30 lessons and 48 questions.
- Exact-head CI #630 passed dependency installation, lint, typecheck, unit tests, production build, Playwright runner/browser installation and browser E2E. The single validation job completed successfully.
- No post-merge push workflow run was returned for merge SHA 1a207fc26417ab5b54c9fb2511e406e4662a4c5a.

## Outstanding scope

All planned DBMS content is published. The remaining work is verification, not curriculum expansion:

- Verify that every course landing-page companion link resolves to the intended learner route.
- Reconcile learner-facing inventory and provenance labels with the 162-question source of truth.
- Re-run the complete DBMS regression and browser E2E suite, including the practical, revision, assessments and three practice-paper routes.
- Preserve the PostgreSQL 16 practical runtime gate and the existing mobile viewport checks.

No new syllabus scope is authorised by this audit. DSA and Statistical Techniques remain frozen.

## Provenance policy

Every PYQ-derived item must record paper code, session, exact question number/part, source ID and official URL. MCS-023 predecessor evidence is not interchangeable with MCS-207. Original curriculum practice must remain explicitly labelled. Never invent sessions or question mappings.

- Publication-gate correction commit: `abe5ab17544e68709b9b7a542aac83389583516b`. Unit 7 lessons are draft, the course overview excludes the unmerged module, and the question-bank page excludes its eight questions. Unit 1/6 regression tests now assert 30 published lessons rather than 30 total registry records. PR #150 remains open pending fresh exact-head CI.
- Exact-head pull_request workflow run #629 (52446711406) failed at typecheck after lint passed. `apps/web/lib/dbms-unit-07.test.ts` referenced `dbmsRegistry` without importing it, causing TS2304 and implicit-any TS7006 errors. Added the same explicit `dbmsRegistry` import pattern used by the Unit 6 test in commit `8a38206182a3f85fda708745cd4bc7e38643f341`. Unit tests/build/Playwright were skipped by the workflow after typecheck failure. A fresh exact-head run is required.


### Unit 8 — in development
- Branch: feat/dbms-unit-08-complex-queries, created from verified Unit 7 main SHA 1a207fc26417ab5b54c9fb2511e406e4662a4c5a.
- First substantial lesson draft committed: Join Fundamentals: Equi, Theta and Natural Joins. Covers relational-algebra definition, equi/theta/natural semantics, row multiplicity, NULL behaviour, worked result derivation, physical join algorithm trade-offs and exam-answer structure.
- Lesson commit: 828266a0f4155f8c7c0c88d6050ffe3c6a566118. It is not registered or learner-visible; the Unit 8 module and remaining three lessons plus eight-question bank will be integrated together when the milestone is complete.
- No Unit 8 PR opened yet; one active development branch only. No CI claimed for this draft commit.


### Unit 7 publication-state correction and Unit 8 — release candidate
- Live main inspection on 29 December 2026 found that PR #150 was merged at 1a207fc26417ab5b54c9fb2511e406e4662a4c5a, but all five Unit 7 manifest lesson records still had status draft. The course and question-bank pages derive visible units from modules with at least one published lesson, so Unit 7 was not actually visible despite the merged PR title and earlier ledger wording.
- Current main SHA before this milestone: e40efe447c500db0394438829a68052e502a2eba.
- Existing Unit 8 branch resumed: feat/dbms-unit-08-complex-queries. It was 3 commits ahead and 0 behind main; one substantial join-fundamentals lesson draft existed.
- Added three substantial lessons: self/outer joins; nested/correlated subqueries; views, updatability, sequences, indexes and synonyms.
- Added eight original Unit 8 curriculum-practice questions with worked solutions and remediation. All are labelled curriculum-practice with empty sourceRefs; no unsupported PYQ provenance is claimed.
- Registered Unit 8 module and four stable lesson routes at sequences 36–39. Added Unit 8 regression tests for lesson/prerequisite coverage, SQL topic coverage, question completeness and learner-facing institution-neutrality.
- Corrected the five already-merged Unit 7 lesson statuses to published and updated its regression test. Unit 8 lesson records are also marked published on the PR branch; neither change is learner-visible until merged to main.
- Added docs/DBMS-UNIT-08-IMPLEMENTATION.md. Expected visible inventory after merge: Units 1–8, 39 lessons and 64 worked questions.
- Exact Unit 8 branch head and CI are to be recorded after PR creation and exact-head workflow completion. No CI pass is claimed yet.
- Frozen scope preserved: no DSA, Statistical Techniques, C++ practical or unrelated product changes.


### Unit 8 — merged and verified
- PR #151 merged by squash on 29 December 2026.
- Exact validated PR head: 7fc42f78f73d35e430dfa78cad325ef2084f48b1.
- Merge commit and verified main SHA: ac76ec9dc36ae72cf1a9467e089c02c046411f8a.
- Exact-head CI run #632 passed all required stages before merge.
- Corrected Unit 7's five merged-but-draft lesson records to published in the same release.
- Main inventory verified: 8 units, 39 published lessons, 64 worked questions.
- Unit 8 includes four lessons and eight curriculum-practice questions; no unsupported PYQ provenance.

### Unit 9 — in development
- Branch: feat/dbms-unit-09-advanced-sql, based on verified main SHA ac76ec9dc36ae72cf1a9467e089c02c046411f8a.
- Four lessons integrated at sequences 40–43: assertions/advanced views; cursors; triggers/stored procedures; embedded/dynamic SQL.
- Eight original curriculum-practice questions with worked solutions and remediation; no PYQ provenance claimed.
- Exact-head validation and merge are pending.


### Unit 9 — merged and verified
- PR #152 merged by squash on 29 December 2026.
- Exact validated PR head: 1ee7ed344a2b280a75dc107d4a08a042045b0dfa.
- Merge commit and verified main SHA: 773bf875c5f567a98fc4c6a1f93c605c02edd723.
- Exact-head CI run #637 passed lint, typecheck, unit tests, production build and Playwright E2E before merge.
- Main inventory verified: 9 modules, 43 published lessons and 72 worked questions.
- Unit 9 includes seven advanced-SQL topics? No: Unit 9 includes four lessons and eight curriculum-practice questions. Questions have no PYQ provenance.

### Unit 10 — merged and verified
- PR #153 merged by squash on 29 December 2026.
- Exact validated PR head: b2ed7255aaa5194e5b7fd7e8a840046cbd2cf322.
- Exact-head pull_request workflow run #638 passed lint, typecheck, unit tests, production build and Playwright E2E before merge.
- Merge commit and verified main SHA: 97bed62c2df30af6aea03bbb38f25da971ed2947.
- Published inventory after merge: 10 modules, 50 published lessons and 80 worked questions.
- Unit 10 contains seven lessons and eight original curriculum-practice questions; no unsupported PYQ provenance.

### Unit 11 — in development
- Branch: feat/dbms-unit-11-recovery-security, based on verified main SHA 97bed62c2df30af6aea03bbb38f25da971ed2947.
- Four lessons at sequences 51–54 cover failure models/WAL; log-based undo/redo and concurrent recovery; checkpoints/buffer management/media recovery; security/access control/audit trails/integrity.
- Eight original curriculum-practice questions with worked solutions and remediation; no PYQ provenance claimed.
- Exact-head validation and merge are pending.


### Unit 11 — merged and verified
- PR #154 merged by squash on 29 December 2026.
- Exact validated PR head: c3d54a7190668c8ba75586b2c6fcda8d7d61f5d8.
- Exact-head pull_request workflow run #640 (52473281352) passed dependency installation, lint, typecheck, unit tests, production build, Playwright installation, Chromium installation and browser E2E; the single validation job completed successfully.
- Merge commit and verified main SHA: 53904e3119dd0db35f68badddadd4ac83dea52db.
- No post-merge push workflow run was returned for the merge SHA.
- Four lessons at sequences 51–54 and eight original curriculum-practice questions are published. Topics include failure models, WAL, undo/redo, ARIES concepts, checkpoints, buffer policies, media recovery, access control and auditing.
- Published inventory after merge: 11 modules, 54 lessons and 88 worked questions.

### Unit 12 — merged and verified
- PR #155 merged by squash on 29 December 2026.
- Exact validated PR head: a8af0afe5e3782ddccc7998ab80190e6d7abf45d.
- Exact-head pull_request workflow run #642 (52481433324) passed lint, typecheck, unit tests, production build and Playwright E2E.
- Merge commit and verified main SHA: 4f40e9a24a0ef152e89008e3d449e0452860e5b9.
- Published inventory after merge: 12 modules, 58 published lessons and 96 worked questions.
- Unit 12 contains four lessons and eight original curriculum-practice questions; no unsupported PYQ provenance.

### Unit 13 — merged and verified
- PR #156 merged by squash on 29 December 2026.
- Exact validated PR head: 6d549bbba5b144a875f4bbe7e68e1cc2a863f982.
- Exact-head pull_request workflow run #644 passed lint, typecheck, unit tests, production build and Playwright E2E.
- Merge commit and verified main SHA: 6c4eb8460d344925722d98cb6d920373f42df95c.
- Four lessons at sequences 59–62 and eight original curriculum-practice questions are published.
- Published inventory after merge: 13 modules, 62 lessons and 104 worked questions.

### Unit 14 — in development
- Branch: feat/dbms-unit-14-data-warehousing-data-mining, based on verified main SHA 6c4eb8460d344925722d98cb6d920373f42df95c.
- Five lessons at sequences 63–67 cover warehouse characteristics and OLTP/OLAP; architecture, metadata and ETL; dimensional modelling and OLAP; classification with KNN and decision trees; clustering and association-rule mining.
- Eight original curriculum-practice questions include worked numeric calculations and remediation; no PYQ provenance claimed.
- Exact-head validation and merge are pending.


- Branch: feat/dbms-unit-12-query-evaluation, created from verified Unit 11 main SHA 53904e3119dd0db35f68badddadd4ac83dea52db.
- First substantial lesson draft committed: Query-Processing Pipeline and the Database Cost Model. It explains parsing/binding, logical rewriting, physical planning, page-I/O cost, cardinality/selectivity estimates, statistics, assumptions and plan-comparison pitfalls.
- Lesson commit: eb25270364d432fc71df4d152f1365a380e02238. It is not registered or learner-visible.
- Planned remaining Unit 12 coverage follows the syllabus map: selection/sort/join evaluation costs; relational-expression equivalence and rewrites; statistics/cardinality estimation, plan choice, views and query processing.
- No Unit 12 PR is open. Complete the four-lesson milestone and eight worked questions before manifest publication and PR creation.


### Unit 14 — merged and verified (live reconciliation)
- PR #157 merged by squash on 29 December 2026.
- Exact validated PR head: 48b19982f2b92e4e34b4462e539a43b0374e0b8a.
- Exact-head pull_request workflow run #645 (52485973560) completed successfully. The single validation job passed dependency installation, lint, typecheck, unit tests, production build, Playwright runner/browser installation and browser E2E.
- Squash merge SHA and independently verified main SHA: 0bf7bcbedde00dde3b0517d6a6befc427f742b8f.
- Five lessons at sequences 63–67 and eight original curriculum-practice questions are published. Topics include warehouse characteristics/OLTP/OLAP, architecture/metadata/ETL, dimensional modelling/OLAP, KNN/decision trees, clustering and association rules.
- No post-merge push workflow run was returned for merge SHA 0bf7bcbedde00dde3b0517d6a6befc427f742b8f.
- Published inventory after merge: 14 units, 67 lessons and 112 worked questions.

### Unit 15 — in development
- Branch: feat/dbms-unit-15-nosql-databases, created from verified Unit 14 main SHA 0bf7bcbedde00dde3b0517d6a6befc427f742b8f.
- Three substantial unregistered lesson drafts committed: (1) NoSQL: Meaning, History, Features and the Problems It Addresses, covering the four principal data models, schema flexibility, distribution, CAP under partition and consistency; (2) Relational versus NoSQL Databases: Schema, Scale, Consistency and Trade-offs, covering modelling, aggregate boundaries, partitioning versus replication, consistency guarantees and workload-led selection; (3) Wide-Column and Graph Databases: Partitions, Clustering and Relationship Traversal, covering query-driven partition/clustering keys, partition-size estimates, skew/hot partitions, graph nodes/edges, two-hop traversal, path-versus-node semantics and model-specific failure modes.
- Lesson commits: b58868d38f388783d6dd732a77fe9b22d347a0de, cf37bde98fb604717c3436d818c79c8467eded6c and 7482c2378a3eb03eae16c4e7524e297e356b79e6. All three are unregistered and not learner-visible.
- Remaining planned lesson: key-value/document modelling and model selection, subject to the authoritative Unit 15 lesson map.
- Eight original curriculum-practice questions, manifest registration, dedicated tests and the Unit 15 implementation record remain pending. No PYQ provenance is claimed.
- No Unit 15 PR opened yet; one active development branch only. The branch is five commits ahead of main and zero behind after the third lesson and this ledger update. No CI claimed for the draft commits.

- Fourth substantial unregistered Unit 15 lesson committed: **Key-Value and Document Databases: Access Patterns, Data Shape and Safe Updates**. Covers exact-key access, document structure, conditional/CAS updates, embedding versus referencing, compound indexes, schema-version migration, TTL caveats, hot keys, idempotent retries and failure modes. Lesson commit: adde73bf3d494d8618bb935394ce4c49891903e0. It remains unregistered and unpublished pending the complete Unit 15 milestone.


### Unit 15 — release candidate, exact-head validation pending
- Four complete lessons at sequences 68–71 cover NoSQL families and CAP/consistency; relational versus NoSQL trade-offs; wide-column and graph modelling; key-value and document access, conditional writes, indexes, schema evolution and TTL.
- Eight original curriculum-practice questions include worked solutions and remediation. Topics cover family selection, compare-and-set/lost updates, embedding/referencing, partition sizing, compound indexes, schema migration, TTL/security and workload-led hybrid design. All use origin `curriculum-practice` and empty sourceRefs; no PYQ provenance is claimed.
- Dedicated `apps/web/lib/dbms-unit-15.test.ts` validates lesson sequencing/prerequisites, topic coverage, question completeness and institution-neutrality.
- Historical DBMS regression tests were updated to expect 15 registered modules and 71 published lessons; Unit 14 test also updated. This avoids stale fixed-count assertions after adding Unit 15.
- Implementation record: `docs/DBMS-UNIT-15-IMPLEMENTATION.md`.
- Latest observed branch comparison: branch is ahead of main and zero commits behind; changed files are DBMS Unit 15 lessons, manifest, question bank, tests and progress/implementation docs only.
- PR #158 opened against main. Exact current PR head before this validation note: `4581133278d38909588df21edc114018ca17ae7d`. Pull-request workflow run #648 (52508197667) was returned for that exact commit but ended `cancelled`; its sole validation job also reports `cancelled`, with no step-level logs returned. This is not a pass or a code failure. A fresh exact-head workflow is required before merge. No push workflow run was returned.
- Automation checkpoint: corrected this ledger's top-level inventory to 14 published units, 67 published lessons and 112 published questions, with Unit 15's four lessons/eight questions identified as release-candidate only. The cancelled #648 run is recorded explicitly.


### Unit 15 — merged and verified
- PR #158 merged on 29 December 2026 after exact-head CI run #650 (52517484168) completed successfully.
- Exact validated PR head: 93d6834a0bee84c8857f79bc842b4d66df5184bd.
- Exact-head job passed dependency installation, lint, typecheck, unit tests, production build, Playwright runner/browser installation and browser E2E.
- Merge commit and independently verified latest main SHA: 5800f21163979208cf939b472f33dbc3c7d20695.
- Four lessons at sequences 68–71 and eight original curriculum-practice questions are published. No PYQ provenance is claimed.
- No post-merge push workflow run was returned for the merge SHA.
- Published inventory after merge: 15 units, 71 lessons and 120 worked questions.

### Unit 16 — in development
- Branch: feat/dbms-unit-16-emerging-models, created from verified main SHA 5800f21163979208cf939b472f33dbc3c7d20695.
- Six substantial lessons drafted at sequences 72–77: distributed database architecture and transparency; fragmentation, replication and distributed query processing; active databases and ECA triggers; XML representation and secure integration; blockchain integrity and limitations; multimedia databases and database-backed web applications.
- All eight required topic families are covered, including distributed DBMS architecture, horizontal/vertical/hybrid fragmentation, replication, semijoin/query cost, active databases, XML/XSD/XPath/XQuery, blockchain, multimedia and web application security.
- Eight original curriculum-practice questions include worked solutions and remediation. All are labelled curriculum-practice with empty sourceRefs; no PYQ provenance is claimed.
- Manifest registers the six lessons and Unit 16; question bank contains eight Unit 16 items. Historical Unit 1 and Unit 6–15 regression inventory assertions have been updated to 16 modules and 77 published lessons.
- Dedicated Unit 16 regression test added for sequence/prerequisite integrity, required topic coverage, question completeness and learner-facing institution-neutrality.
- Exact-head validation, content review, final ledger reconciliation and PR creation remain pending. No CI pass is claimed.


### Unit 16 — merged
- PR #159 merged on 29 December 2026 after exact-head pull_request CI run #651 (52519191993) passed all stages, including lint, typecheck, unit tests, production build and Playwright browser E2E.
- Exact validated PR head: caec9a37fddc52956398189a2a664468728ed337.
- Merge commit and verified main SHA: 3b5645f22cb50329e0cb86a7638c7a17eebc06ac.
- Six lessons at sequences 72–77 and eight original curriculum-practice questions published.
- Final theory inventory: 16/16 units, 77/77 published lessons and 128/128 worked questions (eight per unit). All question records remain explicitly curriculum-practice; no unsupported PYQ provenance is claimed.

### Assessment phase — Unit assessments in development
- Branch: feat/dbms-unit-assessment-engine, based on verified main SHA 3b5645f22cb50329e0cb86a7638c7a17eebc06ac.
- One timed assessment per official unit; four representative questions selected from that unit's existing question bank. The assessment references existing question IDs rather than duplicating content.
- Assessment interaction is local-only: 75-minute countdown, typed responses held in tab memory, solutions unlocked on submit or timeout, no persistence and no readiness/mastery score.
- Dedicated tests validate 16 assessments, unique question references, mark totals and official unit mapping. Browser E2E covers route navigation, solution unlock and mobile overflow.
- No authentic PYQ-derived questions have been published yet. Existing 128 questions are original curriculum practice. PYQ-derived content remains blocked on exact source question and paper/session/question provenance review.
- PR #160 merged by squash after exact-head CI run #655 (52527536184) passed lint, typecheck, unit tests, production build and Playwright E2E. Exact validated head: `12d929a7b5ab4bccb2ced1e5fd65b251ba131cd1`. Merge SHA and verified main SHA: `e039ff7368550e0923417c41068999181b914300`. The earlier run #654 failed because a generic text locator counted five page occurrences instead of the four solution headings; the assertion was scoped to `.dbms-assessment-solution h4` and the full browser suite then passed. No post-merge push workflow was returned.
- Next sequence: four block assessments; then three current-format 3-hour/100-mark practice papers; then the ten-session DBMS-only practical companion; then final audit. C++ practical remains excluded.


### Block assessments — implementation in progress
- Branch: `feat/dbms-block-assessments`, created from verified main SHA `e039ff7368550e0923417c41068999181b914300`.
- Four timed block assessments are being built with eight questions each, selected by stable IDs from the existing unit-wise question bank. Block boundaries follow the official syllabus map and collectively cover Units 1–16.
- Duration is 150 minutes per block assessment. Mark totals are derived from the referenced question records, not hard-coded independently.
- All selected items remain labelled original curriculum practice; no PYQ provenance is claimed. Responses remain in browser memory only.
- Implementation includes a block catalogue, dynamic block routes, shared assessment runner, course landing-page integration, dedicated data/mark/block-boundary tests and Playwright navigation/submission/mobile checks.
- PR #161 merged by squash after exact-head CI run #658 (52528779213) passed lint, typecheck, unit tests, production build and Playwright E2E. Exact validated head: `09411123c0ac0c828df57855a988784c532bf9b5`. Merge SHA and verified main SHA: `c218308f3d1cfddd1d97188d2ecf5ed591f10e1f`. No post-merge push workflow was returned.


### Block assessments — merged and verified
- PR #161 merged by squash on 29 December 2026.
- Exact validated PR head: `09411123c0ac0c828df57855a988784c532bf9b5`.
- Exact-head CI run #658 (52528779213) passed lint, typecheck, unit tests, production build and Playwright E2E.
- Merge SHA and independently verified main SHA: `c218308f3d1cfddd1d97188d2ecf5ed591f10e1f`.
- Four block assessments, eight questions each, 150 minutes each. All 16 units are represented and every selected question resolves to the corresponding official block. Mark totals are derived from source questions.
- All 32 selected items are original curriculum practice; no PYQ provenance is claimed. Responses remain local to the browser tab.
- No post-merge push workflow run was returned.


### Full practice paper 1 — implementation in progress
- Branch: `feat/dbms-full-practice-paper-01`, based on verified main SHA `b2da653a0a5618b37f3eb14811680e12a43f1f6f`.
- Added an original 180-minute, 100-mark practice paper. Q1 is compulsory for 40 marks; candidates select any three of Q2–Q5, each worth 20 marks.
- Twenty-four sub-questions have worked answers and item-level marking points. Overall marking guidance addresses equivalent SQL/algebra, method marks, diagrams and optional-question selection.
- Topics span architecture/data independence, relational and ER design, relational algebra, SQL/NULL/grouping, FDs/normalisation, serializability/ACID, WAL/recovery/indexes, query cost, distributed DBMS and model selection.
- Added timed local-only attempt UI, optional-question selection enforcement, answer reveal after submission/timeout, catalogue route and course landing-page link.
- Added Vitest paper-format/content/provenance checks and Playwright navigation/selection/submission/mobile checks.
- All content is labelled original curriculum practice; no authentic PYQ provenance is claimed.
- Implementation record: `docs/DBMS-PRACTICE-PAPER-01-IMPLEMENTATION.md`.
- Exact-head CI, review and merge remain pending. Papers 2 and 3 remain outstanding; this milestone does not satisfy the three-paper requirement.


### Full practice paper 1 — merged and verified
- PR #163 merged by squash on 29 December 2026.
- Exact validated PR head: `5e5017e6b8249d20478d716bc9596d297cf46cf5`.
- Exact-head pull_request CI run #661 (52539197315) passed dependency installation, lint, typecheck, unit tests, production build, Playwright runner/browser installation and browser E2E.
- The first run #660 failed only in the new Playwright assertion because `toBeDisabled` was called on a locator rather than through Playwright's `expect`. Corrected the assertion without weakening the test; run #661 passed.
- Squash merge SHA and independently verified main SHA: `196f63104c4ffda8f2fd394c76829fea6c9dfcc3`.
- Paper has 24 sub-questions: Q1 compulsory 40 marks; any three of Q2–Q5, 20 marks each; total 100 marks and 180 minutes. Every sub-question has a worked answer and marking points.
- Content is original curriculum practice, not an authentic past paper; no PYQ provenance is claimed.
- No post-merge push workflow run was returned for the merge SHA.
- Papers 2 and 3 remain outstanding. DBMS practical companion and final audit remain outstanding.


### Full practice paper 2 — implementation in progress
- Branch: `feat/dbms-full-practice-paper-02`, based on verified main SHA `9b58966ef0f30b47a316e0c4bef8c4298f8172a6`.
- Adds an original 180-minute, 100-mark paper: Q1 compulsory (40 marks), any three of Q2–Q5 (20 marks each).
- Twenty-four worked sub-questions cover database architecture, data models, ER, relational algebra, SQL/window functions, FDs, query optimisation, NULL semantics, BCNF/4NF, dependency preservation, serializability, locking, MVCC, 2PC, distributed fragmentation, NoSQL consistency and dimensional modelling.
- Every part has item-level marking points and the paper has overall marking guidance.
- Timed attempt stores answers only in browser memory; no readiness/mastery score.
- All questions are generated curriculum practice, not authentic past-paper questions. No PYQ provenance is claimed.
- Exact-head CI and merge pending. Paper 3, ten DBMS practical sessions, authentic PYQ mapping and final integrated audit remain outstanding.


### Paper 2 — mathematical review correction (29 December 2026)
- Red-team review found the Q1(f) candidate-key answer omitted valid keys. For R(A,B,C,D,E), F={A→BC, C→D, D→E, E→A}, closure calculations show A+, C+, D+ and E+ each contain all attributes; therefore the complete candidate-key set is {A, C, D, E}. B+={B}.
- Corrected the worked answer in `content/courses/dbms/practice-papers/paper-02.json` on the active Paper 2 branch in commit `d977baf4a0016d697225394664a8622b9cd9eb64`.
- This is a content-correctness fix, not a test adjustment. Exact-head CI must validate the corrected commit before merge.


### Paper 2 — exact-head CI diagnosis and corrective changes (29 December 2026)
- Initial corrected-paper head `a8e70f74b1f36c206a45ac0ed20fc7fdff5582bb` ran CI #665 (`52549082033`); lint, typecheck, unit tests and production build passed, while Playwright reported two failures.
- Failure 1: Paper 1's navigation test used a non-exact accessible-name locator which matched both Paper 1 and Paper 2 links after catalogue expansion. Corrected the locator to `exact: true`; retained the coverage.
- Failure 2: Paper 2's mobile route had document scroll width 455px at a 390px viewport. Added scoped DBMS assessment width/min-width/box-sizing and long-content wrapping constraints; the 390px overflow assertion remains unchanged.
- Fix commits: `fca263d25e3a64961fd81a61021a9a4b728b23b9` (responsive containment), `6cd4f8d0e146be1b55137d369d5b1cde64ed8193` (unambiguous Paper 1 route test). Re-run exact-head CI required; no merge until all gates pass.


### Full practice paper 2 — merged and verified
- PR #164 merged by squash on 29 December 2026.
- Exact validated PR head: ef42f68e5a518a63ecbb56be1c4bed7739f176fd.
- Exact-head pull_request workflow run #667 (52560395542) completed successfully. The validation job passed dependency installation, lint, typecheck, unit tests, production build, Playwright runner/browser installation and browser E2E.
- Squash merge SHA and independently verified latest main SHA: 374772cb56cd35d8f888c11a988f073530463b3d.
- Paper contains 24 worked sub-questions in the 180-minute/100-mark format: compulsory Q1 (40 marks), any three of Q2–Q5 (20 marks each).
- Red-team review corrected the candidate-key set in Q1(f) to {A, C, D, E}; the corrected answer was included in the exact-head CI run.
- Initial Playwright failures were fixed without weakening coverage: the Paper 1 catalogue locator now uses an exact accessible name, and scoped DBMS assessment CSS contains long content at a 390px viewport. Run #667 passed the full browser suite.
- All items are original curriculum practice, not authentic past-paper questions. No PYQ provenance is claimed.
- No post-merge push workflow run was returned for the merge SHA.
- Paper 3, ten DBMS practical sessions, authentic PYQ mapping and final integrated audit remain outstanding.


### Full practice paper 3 — merged and verified
- PR #165 merged by squash on 29 December 2026.
- Exact validated PR head: `b10a85c350d591edf1edda655b6a5be3901a9454`.
- Exact-head pull_request workflow run #669 (52582557545) completed successfully. The validation job passed dependency installation, lint, typecheck, unit tests, production build, Playwright runner/browser installation and browser E2E.
- Squash merge SHA and independently verified main SHA: `75c2f0017c6e698a114ebe9a10ed4989fa83d310`.
- Paper contains 24 worked sub-questions in the 180-minute/100-mark format: compulsory Q1 (40 marks), any three of Q2–Q5 (20 marks each).
- Content is generated curriculum practice, not an authentic past paper; no PYQ provenance is claimed.
- Exact-head CI passed after a substantive content correction added database architecture/checkpoint and serializability coverage. No tests were removed or weakened.
- No post-merge push workflow run was returned for the merge SHA.
- Three full practice papers are now merged. The DBMS practical companion, authentic PYQ mapping and final integrated audit remain outstanding.



### Live reconciliation — three papers and practical companion (30 December 2026)
- PR #166 merged by squash after exact-head pull_request workflow run #670 (52593333865) passed the single validation job, including dependency installation, lint, typecheck, unit tests, production build and Playwright E2E.
- PR #166 merge SHA: `3881315221e7dfff768cfc7677757402a9c675ec`. It corrects the course landing-page count to three original full-length practice papers and records PR #165's verified completion.
- Started the DBMS practical companion from that main SHA on branch `feat/dbms-practical-companion`.
- Added ten original practical session specifications in `content/courses/dbms/practicals/sessions.json`, targeting PostgreSQL 16. Sessions cover schema/constraints, DML, referential integrity, grouping, joins, subqueries, views/indexes/plans, ER mapping/normalization, procedural SQL/triggers and transactions/isolation.
- Added `apps/web/lib/dbms-practicals.test.ts` for session count/order, required instructional fields, topic coverage, scope safeguards and guarded transfer logic.
- Added the learner-facing route `/courses/dbms/practicals` and linked it from the DBMS landing page. The route exposes setup SQL, tasks, worked SQL, expected results, common failures, verification and reflection prompts.
- Lab 10's transfer example was strengthened to lock both accounts in stable key order and validate account existence/funds before updates; failure raises an exception and requires rollback.
- The JSON parsed successfully and contains ten unique session IDs. Added a dedicated PostgreSQL 16 GitHub Actions service workflow that executes the sessions in sequence and asserts row counts, trigger auditing, balance conservation and failed-transfer atomicity. The workflow has not yet run on the current PR head; static tests, SQL runtime, responsive/accessibility browser checks and exact-head CI remain pending. The ten sessions are drafted, not yet quality-certified or marked complete.
- Frozen boundaries remain unchanged: no DSA, Statistical Techniques, C++ practical or unrelated course edits.

### DBMS practical companion — exact-head CI diagnosis and corrections (30 December 2026)
- PR #167 remains open on branch `feat/dbms-practical-companion`. Verified main base SHA: `3881315221e7dfff768cfc7677757402a9c675ec`. The branch was 18 commits ahead and zero behind after two corrective commits; latest exact head: `2503ecadb6fd54a4f63bf31aee1a457bfa96a163`.
- Exact-head workflow run #677 (52604363410) failed at TypeScript typecheck. The practical route imported the shared JSON catalogue from repository-level `content/`, but the web TypeScript project include glob excluded that directory. Added `../../content/**/*.json` to `apps/web/tsconfig.json` so the canonical catalogue is typechecked and JSON types are inferred; no duplicate content copy or implicit-any workaround was introduced.
- Dedicated PostgreSQL 16 workflow run #4 (52604363581) successfully installed the schema and executed all ten sessions' SQL, then failed in the assertion script because it expected four retained students. The lab sequence intentionally inserts a fourth test student and deletes that same test row, so the correct stable fixture count is three. Corrected the assertion and its message; the trigger, enrolment, successful-transfer conservation and failed-transfer atomicity checks remain intact.
- Corrective commits: `5038100d7d62b4888ddbf55cb37b257d59b318e5` (include canonical shared JSON in web typecheck) and `2503ecadb6fd54a4f63bf31aee1a457bfa96a163` (correct retained fixture count).
- Fresh `pull_request` and `push` workflow lookups for exact head `2503ecadb6fd54a4f63bf31aee1a457bfa96a163` returned no runs at this checkpoint. The fixes are pushed but unvalidated. PR #167 must not be merged until fresh exact-head CI and PostgreSQL 16 runtime assertions pass.
- Remaining: responsive/accessibility and route checks in the full browser suite, verify all practical SQL outcomes, then complete authentic PYQ provenance audit, formula/revision resources and final integrated quality audit. No DSA or Statistical Techniques changes.


### DBMS practical companion — merged and validated (30 December 2026)
- PR #167 merged by squash. Exact validated PR head: `7c10086a39281996e73243b1763b6e4f4458bfdf`; squash merge SHA and independently verified main SHA: `73fc0a519e0b8904ab9fd9bb1839cc005dda7243`.
- Exact-head CI run #682 (`52616425615`) passed lint, typecheck, unit tests, production build and the full Playwright browser suite. This includes the DBMS practical route's 390px viewport overflow regression test.
- Exact-head PostgreSQL 16 validation run #9 (`52616425989`) passed. All ten sessions' setup and solution SQL executed in sequence; runtime assertions passed for fixture counts, trigger audit behaviour, successful transfer balance conservation and failed-transfer atomicity.
- A mobile overflow defect was found in the first CI attempt (427px document width at a 390px viewport). Scoped layout containment and SQL-block overflow handling fixed the actual page; the viewport assertion was retained unchanged.
- Ten-session DBMS practical companion is now published at `/courses/dbms/practicals`, with PostgreSQL 16 as the declared executable dialect. This does not claim untested MySQL, SQL Server, Oracle or Access compatibility.
- Remaining DBMS completion work: question-level indexing and provenance audit of the 21 official paper PDFs; add or explicitly classify PYQ-derived versus original curriculum-practice items; audit paper/assessment correctness and full course integration; complete revision/reference resources and final accessibility, responsive, route/link and content audit.
- The existing 128 unit-bank questions are original curriculum practice (eight per unit) with worked solutions; they are not represented as PYQ-derived. The three full practice papers are also explicitly original curriculum practice. The 21-paper catalogue and qualitative topic map are source research, not a completed question-by-question index.
- Scope remains DBMS only. DSA remains paused; Statistical Techniques remains untouched.


### Revision and quick-reference guide — merged and verified
- Branch: `feat/dbms-revision-reference-guide`, based on main after PR #168 merge SHA `392c649fbeadd2e70571bcc838fdead075ac0c51`.
- Added `content/courses/dbms/revision-guide.json` with all 16 units, 59 concise rule/example/caveat entries and eight exam-answer method steps.
- Coverage includes relational algebra, key closure, ER mapping, file/index trade-offs, 1NF–5NF, SQL NULL/grouping semantics, transactions and precedence graphs, WAL/undo/redo, query-cost estimation, mining metrics, NoSQL trade-offs and distributed fragmentation/replication/query processing.
- Added the learner route `/courses/dbms/revision`, unit coverage tests and Playwright desktop/mobile checks. Linked the guide from the DBMS landing page.
- The guide is explicitly a revision aid, not a replacement for the 77 full lessons. Learner-facing content is institution-neutral.
- PR #169 merged by squash after exact-head CI passed lint, typecheck, unit tests, production build and Playwright browser E2E. Exact validated head: `947180f2889b3fd99b5354d828ae2b4b0c23e468`. Merge SHA and verified main SHA: `8fa3417b27208fde25d910d562a0c9226e56165d`.
- The content does not add PYQ-derived questions or invent provenance.


### Current-code PYQ question index — merged and verified
- PR #170 merged by squash after exact-head pull_request workflow run #686 (52634092145) passed dependency installation, lint, typecheck, unit tests, production build, Playwright setup and browser E2E.
- Exact validated PR head: `e574e49cb700c0619f68719f508aa2f1f200ea0f`.
- Merge SHA and verified main SHA: `6921e61b4ba5dfc8e8f3d4b5f98e0e14b2d9f81e`.
- Added `docs/DBMS-PYQ-QUESTION-INDEX.md`: question/part topic index for the five current-code MCS-207 papers from June 2024 through June 2026, with source IDs, sessions, unit mappings and official URLs.
- This index is traceability evidence only; it does not claim that learner-facing PYQ-derived questions or worked solutions have been added. No post-merge push workflow run was returned for the merge SHA.

### Legacy predecessor PYQ audit — Phase 2A in progress
- Branch: `feat/dbms-legacy-pyq-q1-index`, based on verified main SHA `6921e61b4ba5dfc8e8f3d4b5f98e0e14b2d9f81e`.
- Added `docs/DBMS-LEGACY-PYQ-QUESTION-INDEX-PHASE-2A.md` with the Q1-only first pass across all 16 MCS-023 predecessor papers (June 2016–December 2023).
- All 16 official PDF URLs were opened during this pass. Each visible Q1 part is mapped provisionally to current units; unreadable or not-yet-extracted parts are explicitly marked rather than guessed.
- December 2020 remains labelled as the archive session, with February 2021 preserved as the PDF-printed examination date.
- This is deliberately not a full question-level audit: Q2–Q5 for all 16 papers remain pending, as do incomplete Q1 extractions, detailed unit-outcome mapping and any paraphrased solved learner questions.
- Next: complete the remaining Q1 extraction and Q2–Q5 indexing in bounded phases, then build only provenance-complete legacy-PYQ-derived practice items. Keep MCS-023 visibly separate from MCS-207.


### Legacy predecessor PYQ audit — June 2023 complete-paper index merged / next paper indexed
- PR #172 merged by squash after exact-head pull_request CI run #690 (52652118678) succeeded. Exact validated head: `4b8b2bb4486389feeb92bc7533ae08c62d1b50bd`. Merge SHA and independently verified main SHA: `0a778ab9e5f6ef0abb6fde1e85631fb32461a798`. No post-merge push workflow run was returned.
- PR #172 indexed all Q1–Q5 parts of the December 2023 predecessor paper, retaining source ID `mcs023-2023-dec`, exact subpart labels, marks, provisional current-unit mappings and official URL.
- The next bounded milestone indexes all Q1–Q5 parts of the June 2023 predecessor paper from official source ID `mcs023-2023-jun`. The official four-page PDF was opened and all pages inspected. Its structure and marks are retained; topics are paraphrased.
- New PR #173 branch: `feat/dbms-legacy-pyq-2023-jun-full-index`. First commit: `5d39ab30bc34307d5f8111b95bfd874ff86d4efa`. It updates only the legacy PYQ index and this progress ledger. Exact-head CI and merge remain pending.
- June 2023 adds 20 indexed parts: Q1(a–h), Q2(a–c), Q3(a–b), Q4(a–c), and Q5(a–d). Q3(b)'s four dependency subcategories remain grouped under the source's ten-mark part, not inflated into separate questions.
- This remains legacy MCS-023 evidence, not current MCS-207 evidence. No learner-facing PYQ question has been created yet; provenance-backed paraphrase/solution work remains separate and pending.


### Legacy predecessor PYQ audit — June 2023 merged; June 2022 complete-paper index in progress
- PR #173 merged by squash after exact-head pull_request CI run #691 (52660560127) succeeded. Exact validated head: `6da19d66d0f0dda00021f851287f32d83a37fe77`. Merge SHA: `6cad4b30f0b6cb1167e994f1c2271d764953f54c`; the merge commit was fetched and the index/ledger were read from `main`. No post-merge push workflow run was returned.
- PR #173 added the complete Q1–Q5 index for June 2023 source `mcs023-2023-jun`, with 20 source parts and original mark allocations. This remains legacy evidence.
- The next bounded milestone indexes all Q1–Q5 parts of the June 2022 predecessor paper from official source ID `mcs023-2022-jun`. The official four-page BCA archive PDF was opened and all pages inspected: https://webservices.ignou.ac.in/Pre-Question/Question%20Paper%20June%202022/SOCIS/BCA/MCS-23.pdf
- June 2022 adds 20 indexed parts, including ER design, decomposition, SQL tasks, recovery checkpoints, distributed DBMS comparisons and 2PL-versus-2PC. Question/part labels and marks are preserved; unit mappings are provisional topic alignment.
- A separate June 2022 online paper variant was not substituted for the catalogue's exact BCA archive source. The catalogue source ID and official URL are retained.
- New milestone branch: `feat/dbms-legacy-pyq-2022-jun-full-index`. The index and progress ledger are the only intended changed files. Exact-head CI and merge remain pending.
- No learner-facing PYQ-derived questions have been created from this index; paraphrased worked-solution conversion remains a separate pending phase.


### Legacy predecessor PYQ audit — June 2022 merged; December 2022 complete-paper index in progress
- PR #174 merged by squash after exact-head pull_request CI run #692 (52668698639) passed. Exact validated head: `b31f7daddafbcc9788d5fa16a015928b7406654e`. Merge SHA and independently fetched merge commit: `6290037b1d573e719b21fd7d777c571a595c4a40`. PR state verified closed/merged. No post-merge push workflow run was returned.
- PR #174 indexed all Q1–Q5 parts for June 2022 source `mcs023-2022-jun`, retaining the exact catalogue source URL, question labels, marks and provisional topic mappings.
- The next bounded milestone indexes all Q1–Q5 parts of December 2022 source `mcs023-2022-dec`. Official 11-page PDF opened and all page text inspected: https://webservices.ignou.ac.in/Pre-Question/Question%20Paper%20December%202022/SOCIS/BCA/MCS-023.pdf
- December 2022 index records 17 grouped question/part rows, retaining nested SQL, schedule and authorization subparts and source marks. Topics include integrity, serializability, 3NF, SQL, ER mapping, file organisation, horizontal fragmentation, data independence, deadlocks/wait-die, lock analysis, access control and BCNF.
- This is legacy MCS-023 evidence, not current-code MCS-207 evidence. Unit mappings are provisional topic alignment only. No learner-facing PYQ-derived questions have yet been created from this index; paraphrased worked-solution conversion remains separate.
- New milestone branch: `feat/dbms-legacy-pyq-2022-dec-full-index`. Only the DBMS legacy PYQ index and progress ledger are intended to change. Exact-head CI and merge remain pending.


### Legacy predecessor PYQ audit — December 2022 merged; June 2021 complete-paper index in progress
- PR #175 merged by squash after exact-head pull_request workflow run #694 (52676761851) completed successfully. Exact validated PR head: `6c8fc88ab504024e2bfc6fdc8865e7600a6926a9`. Merge SHA: `afefb24d37a98628a58202b639cec21bec646803`; PR state verified closed/merged. No post-merge push workflow run or commit status was returned.
- PR #175 indexed all Q1–Q5 parts for predecessor source `mcs023-2022-dec`, retaining exact part labels, printed marks, provisional unit mappings and the catalogue's official URL. The source index and progress ledger were the only changed files.
- The next bounded milestone indexes all questions and optional short-note choices in the June 2021 predecessor paper, source ID `mcs023-2021-jun`. Official four-page PDF opened and all pages inspected: https://webservices.ignou.ac.in/Pre-Question/Question%20Paper%20June%202021/SOCIS/PGDCA%20ADCA%20MCA/MCS-023.pdf
- June 2021 index retains Q1's seven source parts, five nested SQL tasks under Q1(d), Q2 ER/security/entity parts, Q3 concurrency/2NF parts, Q4 recovery/database-manager parts and all six Q5 optional short-note choices. The paper asks candidates to answer any five Q5 options; all options are indexed without changing the 20-mark attempted total.
- New branch: `feat/dbms-legacy-pyq-2021-jun-full-index`. Intended changes remain limited to the DBMS legacy PYQ index and this progress ledger. Exact-head CI and merge are pending.
- Current-code MCS-207 and predecessor MCS-023 remain separate. This index is traceability evidence, not a learner-facing solved PYQ bank. Provenance-complete paraphrased exercises and worked solutions remain outstanding.


### Legacy predecessor PYQ audit — June 2021 merged; December 2021 complete-paper index in progress
- PR #176 merged by squash after exact-head pull_request CI run #695 (52684519301) succeeded. All steps passed: checkout, dependency installation, lint, typecheck, unit tests, production build, Playwright runner/Chromium installation and browser E2E. Exact validated head: `cc9bb67ea79800385c2f068e8ae65727bd4969aa`. Merge SHA: `1033dc501f0974a08a76233641e046e552923fe1`; the merge commit was fetched and its index diff verified. No post-merge push workflow run was returned.
- PR #176 indexes all Q1–Q5 parts for predecessor source `mcs023-2021-jun`, preserving all six optional Q5 choices and the source's attempted five-choice/20-mark rule.
- The next bounded milestone indexes all Q1–Q5 parts of December 2021 source `mcs023-2021-dec`. The official six-page PDF was opened and all six pages inspected: https://webservices.ignou.ac.in/Pre-Question/Question%20Paper%20December%202021/SOCIS/PGDCA%20ADCA%20MCA/MCS-23.pdf
- December 2021 records 19 grouped question/part entries, retaining nested SQL, relational-algebra, locking and decomposition subparts. Topics include entity integrity, conflict serializability, 2NF, SQL aggregates, ER specialization, B-tree/indexing, views, locks, replication, precedence graphs, log-based recovery and client-server architecture.
- The December 2021 work is legacy MCS-023 evidence, not current MCS-207 evidence. The index is traceability material only; paraphrased solved learner questions remain a separate pending deliverable.
- New branch: `feat/dbms-legacy-pyq-2021-dec-full-index`. Only the DBMS legacy PYQ index and progress ledger are intended to change. Exact-head CI and merge are pending.


### Legacy predecessor PYQ audit — December 2021 merged; June 2020 complete-paper index in progress
- PR #177 merged after exact-head pull_request CI run #696 (52692443673) completed successfully. Exact validated head: bddae23bf624d910c763428c9831c88eeb3ad825. The merge commit and updated main ref were independently fetched; current main SHA: a4a16a58f087dd69aca67e8ba6499af8809e4243. No post-merge push workflow run was returned.
- PR #177 indexes all Q1–Q5 parts for predecessor source mcs023-2021-dec, retaining exact question/part labels, marks, nested tasks and the official PDF URL.
- The next bounded milestone indexes all Q1–Q5 parts of June 2020 predecessor source mcs023-2020-jun. The official four-page PDF was opened and all four pages inspected: https://webservices.ignou.ac.in/pre-question/Question%20Paper%20June%202020/SOCIS/PGDCA.ADCA.MCA/MCS-023.PDF
- June 2020 contains eight five-mark Q1 parts, two 10-mark Q2 parts, two 10-mark Q3 parts, two 10-mark Q4 parts and four five-mark Q5 short notes. The index retains nested relational-algebra, functional-dependency and decomposition groupings.
- The new June 2020 index is documentation-only traceability work. It does not create learner-facing PYQ exercises or claim solved-problem coverage.
- Current-code MCS-207 remains separate from predecessor MCS-023. DSA and Statistical Techniques remain frozen and untouched.


### Legacy predecessor PYQ audit — June 2020 merged; December 2020 archive paper indexing in progress
- PR #178 merged after exact-head pull_request CI run #697 completed successfully. Exact validated head: b1997111f6c0ef49ad591c2c1370a448c5bede81. Squash merge SHA and independently verified main SHA: 00a3854ac57622eb3e01611a829665181b0efee9. No post-merge push workflow run was returned.
- PR #178 added the complete June 2020 Q1–Q5 index for source mcs023-2020-jun, with 18 grouped question/part entries, original marks, provisional unit mappings and official URL. Index and progress ledger were the only changed files.
- Next bounded milestone indexes source mcs023-2020-dec. The official five-page PDF was opened and all pages inspected, including the concurrent schedule diagram: https://webservices.ignou.ac.in/Pre-Question/Question%20Paper%20December%202020/SOCIS/PGDCA%20ADCA%20MCA/MCS-23.pdf
- Preserve the catalogue archive session December 2020 and the PDF's printed examination date February 2021. Do not call it a December 2020 examination.
- The paper includes relational algebra, entity types, FD verification, lost-update schedule analysis, distributed databases, recovery, keys, checkpoints, normalisation, deadlock protocols, 2PL/2PC, indexing, fragmentation and SQL.
- This is documentation-only predecessor evidence. Learner-facing PYQ conversion and worked solutions remain separate pending work. Current-code MCS-207 stays distinct.
- DSA and Statistical Techniques remain frozen and untouched.


### Legacy predecessor PYQ audit — December 2020 merged; June 2019 complete-paper index in progress
- PR #179 merged after exact-head pull_request CI run #698 (52700576366) completed successfully. Exact validated head: 47ba797fee6e25b1835f5c57a8764298eb17a6c1. Squash merge SHA and independently verified main SHA: 68c1180966ed24a86f3cdfbd8911f37b4ba8adcd. No post-merge push workflow run was returned.
- PR #179 indexed all Q1–Q5 parts for predecessor source mcs023-2020-dec. It preserves the December 2020 archive session and February 2021 printed examination date, including the schedule-diagram-derived lost-update classification. Index and progress ledger were the only changed files.
- Next bounded milestone indexes all Q1–Q5 parts of June 2019 predecessor source mcs023-2019-jun. The official six-page PDF was opened and all six pages inspected: https://webservices.ignou.ac.in/Pre-Question/Question%20Paper%20June%202019/SOCIS/PGDCA.ADCA.MCA/MCS-023.PDF
- June 2019 contains the employee/project normalization and FD problem, serializability, SQL, wound-wait, B-tree indexing, authorization, ER mapping, 2PL, views, dependency preservation, log recovery, replication, concurrency anomalies, BCNF/3NF, fragmentation, optimistic concurrency control and checkpoints. Exact question labels and marks are retained in the index.
- This is documentation-only predecessor evidence; it does not create learner-facing PYQ exercises or claim solved-problem coverage. Current-code MCS-207 remains separate from predecessor MCS-023.
- DSA and Statistical Techniques remain frozen and untouched.


### Legacy predecessor PYQ audit — June 2019 merged; December 2019 complete-paper index in progress
- PR #180 merged after exact-head pull_request CI run #699 succeeded. Exact validated head: 55230f431c9bdb9216ed8edea56a2ec9e4c3858a. Squash merge SHA and independently verified main SHA: ee743201642dd6bcb4e71065eb0a7b3bc5ddb853. No post-merge push CI is expected.
- PR #180 indexed all Q1–Q5 parts for predecessor source `mcs023-2019-jun`, preserving question labels, marks, grouped tasks and the official PDF URL.
- Next bounded milestone indexes all Q1–Q5 parts of December 2019 predecessor source `mcs023-2019-dec`. The official five-page PDF was opened and all pages inspected, including the printed Q1(f) and Q1(g) labels and the supplied schedule: https://webservices.ignou.ac.in/Pre-Question/Question%20Paper%20December%202019/SOCIS/PGDCA%20ADCA%20MCA/MCS-023.PDF
- December 2019 has seven Q1 parts (40 marks total), followed by four 20-mark optional questions. The index preserves nested bank ER tasks, SQL clauses, recovery subparts and the source's marks.
- This remains documentation-only legacy MCS-023 evidence, not current-code MCS-207 evidence. Learner-facing PYQ-derived practice and worked solutions remain separate pending work.
- New branch: `feat/dbms-legacy-pyq-2019-dec-full-index`. Only the DBMS legacy PYQ index and progress ledger are intended to change. Exact-head CI and merge remain pending. DSA and Statistical Techniques remain frozen and untouched.


### Legacy predecessor PYQ audit — December 2019 merged; June 2018 complete-paper index in progress
- PR #181 merged after exact-head pull_request CI run #700 succeeded. Exact validated head: f9ca3ffa57a1d80b8f7adaa66960bf9a7b0f7d9e. Squash merge SHA and independently verified main SHA: 007a254da1cf284bd5888677ea48d607b668c16c. No post-merge push CI is expected.
- PR #181 indexed all Q1–Q5 parts for predecessor source `mcs023-2019-dec`, preserving source question labels, marks, grouped tasks and official URL.
- Next bounded milestone indexes all Q1–Q5 parts of June 2018 predecessor source `mcs023-2018-jun`. The official four-page PDF was opened and all pages inspected: https://webservices.ignou.ac.in/Pre-Question/Question%20Paper%20june%202018/SOCIS/PGDCA.ADCA.MCA/MCS-023.PDF
- June 2018 includes eight five-mark compulsory Q1 parts; ANSI-SPARC architecture, supplier normalisation, ER modelling, serializability, WAL, wait-for graphs, 2PL/2PC, deadlock prevention, optimistic scheduling and five optional short notes. The index preserves nested marks and the four-of-five Q5 instruction.
- This is documentation-only legacy MCS-023 evidence, not current-code MCS-207 evidence. Learner-facing PYQ-derived practice and worked solutions remain separate pending work.
- New branch: `feat/dbms-legacy-pyq-2018-jun-full-index`. Only the DBMS legacy PYQ index and progress ledger are intended to change. Exact-head CI and merge remain pending. DSA and Statistical Techniques remain frozen and untouched.


### Legacy predecessor PYQ audit — June 2018 merged; December 2018 complete-paper index in progress
- PR #182 merged after exact-head pull_request CI run #701 (52706547540) completed successfully. Exact validated head: b7ae0365d70b4b2d616e2defffda43dea86a19ff. Squash merge SHA and independently verified main SHA: e383abb9b4ed3a23b6b2837f957cce80a2b0a239.
- PR #182 indexed all Q1–Q5 parts for predecessor source `mcs023-2018-jun`, preserving question labels, marks, nested tasks, provisional unit mappings and official PDF URL. Index and progress ledger were the only intended changed files.
- Next bounded milestone indexes all Q1–Q5 parts of December 2018 predecessor source `mcs023-2018-dec`. Official four-page PDF opened and all four pages inspected: https://webservices.ignou.ac.in/Pre-Question/Question%20Paper%20December%202018/SOCIS/PGDCA.ADCA.MCA/MCS-023.PDF
- December 2018 has eight five-mark Q1 parts, two ten-mark Q2 parts, two ten-mark Q3 parts, four grouped Q4 parts (including two four-mark subparts) and five optional five-mark Q5 short notes. The index preserves original groupings and marks.
- This remains documentation-only legacy MCS-023 evidence, not current-code MCS-207 evidence. Learner-facing PYQ-derived practice and worked solutions remain separate pending work. DSA and Statistical Techniques remain frozen and untouched.


### Legacy predecessor PYQ audit — December 2018 merged; June 2017 complete-paper index in progress
- PR #183 merged after exact-head pull_request CI run #702 (52707369436) succeeded. Exact validated head: f6889ae042efe13c2f168615cc8a6058d97dc576. Squash merge SHA and independently verified main SHA: 43c421f11c534f41de9cc160b505333584b6da64.
- PR #183 indexed all Q1–Q5 parts for predecessor source `mcs023-2018-dec`, preserving source question labels, marks, grouped tasks, provisional unit mappings and official URL.
- Next bounded milestone indexes all Q1–Q5 parts of June 2017 predecessor source `mcs023-2017-jun`. The official four-page PDF was opened and all pages inspected: https://webservices.ignou.ac.in/pre-question/Question%20Paper%20June%202017/SOCIS/PGDCA-ADCA-MCA/MCS-023.PDF
- June 2017 includes seven compulsory Q1 parts (with two nested SQL/relational-algebra tasks), two ten-mark parts in Q2 and Q3, a ten-mark Q4(a) with 3+3+4 subparts, a ten-mark Q4(b), and five optional five-mark Q5 notes. Original grouping and marks are retained.
- This remains documentation-only legacy MCS-023 evidence, not current-code MCS-207 evidence. Learner-facing PYQ-derived practice and worked solutions remain separate pending work. DSA and Statistical Techniques remain frozen and untouched.


### Legacy predecessor PYQ audit — June 2017 merged; December 2017 complete-paper index in progress
- PR #184 merged after exact-head pull_request workflow run #703 succeeded. The run completed dependency installation, lint, typecheck, unit tests, production build, Playwright runner/Chromium installation and browser E2E. Exact validated head: `b6ec21ecf4a485ee043c7354bf469d0c67380761`. Squash merge SHA and independently verified main SHA: `fb3c0f85910395e29d841a33fac439f76b406471`.
- PR #184 indexed all Q1–Q5 parts for predecessor source `mcs023-2017-jun`, preserving original question/part labels, marks, grouped tasks, provisional unit mappings and official PDF URL. Index and progress ledger were the only changed files.
- Next bounded milestone indexes all Q1–Q5 parts of December 2017 predecessor source `mcs023-2017-dec`. Official five-page PDF opened and all five pages inspected, including the printed concurrent-schedule table: https://webservices.ignou.ac.in/Pre-Question/Question%20Paper%20December%202017/SOCIS/PGDCA.ADCA.MCA/MCS-023.PDF
- December 2017 includes seven compulsory Q1 parts (40 marks), two ten-mark Q2 parts, two ten-mark Q3 parts, four five-mark comparisons in Q4 and five optional five-mark short notes in Q5. Nested SQL, decomposition and transaction-schedule tasks are retained.
- This remains documentation-only legacy MCS-023 evidence, not current-code MCS-207 evidence. Learner-facing PYQ-derived practice and worked solutions remain separate pending work. DSA and Statistical Techniques remain frozen and untouched.
- New branch: `feat/dbms-legacy-pyq-2017-dec-full-index`. Only the DBMS legacy PYQ index and progress ledger are intended to change. Exact-head CI and merge remain pending.


### Legacy predecessor PYQ audit — December 2017 merged; December 2016 complete-paper index in progress
- PR #185 merged after exact-head pull_request workflow run #704 succeeded. The validation job completed lint, typecheck, unit tests, production build and Playwright browser E2E. Exact validated head: `50a85d56eccfa71180536ab9d1ec321cfa40e86a`. Squash merge SHA and independently verified main SHA: `df1e4f98e2ea3053d3e86c10b2dbe30cbd8b3ab9`.
- PR #185 indexed all Q1–Q5 parts for predecessor source `mcs023-2017-dec`, retaining original question/part labels, marks, nested tasks, provisional unit mappings and official URL. Index and progress ledger were the only changed files.
- Next bounded milestone indexes all Q1–Q5 parts of December 2016 predecessor source `mcs023-2016-dec`. Official five-page PDF opened and all five pages inspected, including the supplied five-transaction precedence graph and relation instances: https://webservices.ignou.ac.in/Pre-Question/Question%20Paper%20December%202016/SOCIS/PGDCA-ADCA-MCA/MCS-023.PDF
- December 2016 preserves Q1's 8+8+10+10+4 marks, nested relational operations and two weak-entity/key justifications; Q4's five SQL tasks and four constraint categories; and all three optional Q5 short notes.
- This remains documentation-only legacy MCS-023 evidence, not current-code MCS-207 evidence. Learner-facing PYQ-derived practice and worked solutions remain separate pending work. DSA and Statistical Techniques remain frozen and untouched.
- New branch: `feat/dbms-legacy-pyq-2016-dec-full-index`. Only the DBMS legacy PYQ index and progress ledger are intended to change. Exact-head CI and merge remain pending.


### Legacy predecessor PYQ audit — December 2016 merged; June 2016 historical-context index in progress
- PR #186 merged after the user reported exact-head CI green; fresh GitHub inspection verified PR #186 closed/merged. Merge SHA and independently fetched `main` SHA: `b35251495382a7d4f0e58114b2e7571f98fd3e4a`.
- PR #186 completed the full Q1–Q5 index for predecessor source `mcs023-2016-dec`, retaining exact question/part labels, nested tasks, printed marks, provisional unit mappings and official PDF URL.
- Next bounded milestone indexes all Q1–Q5 parts of `mcs023-2016-jun`. The official four-page PDF was opened and all four page images inspected: https://webservices.ignou.ac.in/Pre-Question/Question%20Paper%20June%202016/SOCIS/PGDCA-ADCA-MCA/MCS-023.PDF
- June 2016 is outside the primary ten-year analysis window at the audit cutoff; it is explicitly labelled historical context only. The paper's printed date is June 2016, duration three hours, maximum 100 marks; Q1 compulsory and any three of Q2–Q5. All Q1–Q5 parts, nested tasks and printed marks are indexed. Q1(a) is 10 marks, confirmed visually from the PDF page image.
- This milestone changes only the DBMS legacy predecessor index and DBMS progress ledger. It remains documentation-only traceability work; learner-facing paraphrased PYQ exercises with worked solutions remain a separate pending deliverable. Current-code MCS-207 remains distinct from predecessor MCS-023. DSA and Statistical Techniques remain frozen and untouched.


### Legacy predecessor PYQ corpus — complete question-level index merged; provenance audit next
- PR #187 merged after exact-head pull_request CI run #706 succeeded. Exact validated PR head: `bb5cc9ca768550216958263480bb150a6bbae4ed`. Squash merge SHA and independently verified `main` SHA: `a5db814d5db430a25a209227ed1cc551ce57f5cb`.
- PR #187 completed the full Q1–Q5 index for historical-context source `mcs023-2016-jun`, preserving all question labels, nested subparts, marks and the official PDF URL. The Q1(a) mark was corrected to 10 after visual verification.
- Structural audit confirms Phases 2B–2Q now cover all 16 MCS-023 predecessor papers from June 2016 through December 2023. June 2016 is historical context outside the primary ten-year window; the remaining 15 sources fall within it. Phase 2A remains the cross-paper Q1 overview.
- Corrected the phase label for June 2016 to Phase 2Q and replaced stale limitations text that incorrectly said the predecessor Q2–Q5 coverage was incomplete.
- The complete index is provenance/traceability material only. It does not imply that learner-facing PYQ-derived exercises or worked solutions are complete. Next: audit current-code MCS-207 question sources and mappings, then add separately tagged paraphrased practice with worked solutions and exact provenance.
- Current MCS-207 and legacy MCS-023 evidence remain distinct. DSA and Statistical Techniques remain frozen and untouched.


### Current-code MCS-207-derived learner practice — ER modelling first batch
- PR milestone adds three paraphrased, independently solved Unit 3 exercises based on current-code MCS-207 source parts: June 2024 Q1(f) (10 source marks), December 2024 Q1(a)(i–vi) (12 source marks), and June 2025 Q1(a)(i–vi) (12 source marks).
- Each learner item changes the scenario and records source ID, paper code, session, exact question part, printed source marks, programme context and official PDF URL. Source mark allocation is provenance, not a claim that the new exercise has identical marking.
- Added visible learner-facing distinctions between original curriculum practice and current-code MCS-207-derived practice, with direct official-paper links. Same-code PGDCA-NEW source papers are not represented as BCA_NEW examination sittings.
- Unit 3 now has 11 questions: 8 original curriculum-practice items plus 3 current-code MCS-207-derived exercises. Existing 128 original questions remain unchanged.
- Worked solutions cover ER entities, key selection, 1:M and M:N relationships, associative entities, optionality, foreign-key placement and transaction-specific line attributes. Current MCS-207 evidence remains separate from legacy MCS-023 predecessor evidence.
- Exact-head CI and merge are pending. DSA and Statistical Techniques remain frozen and untouched.


### Current-code MCS-207-derived learner practice — Unit 5 normalization batch
- PR milestone adds five paraphrased and independently solved Unit 5 exercises sourced from current-code MCS-207 papers: June 2024 Q1(b), June 2025 Q3(a), December 2025 Q1(c), and June 2026 Q2(a) and Q2(b).
- Coverage: lossless join and dependency preservation; FD closure and transitive dependency; 2NF decomposition; 3NF versus BCNF; dependency-preserving decomposition and a separate lossless-join proof.
- Each item retains source ID, paper code, session, exact question part, printed source marks, programme context and official PDF URL. The source marks are provenance only; the authored practice is not claimed to share identical marking.
- Unit 5 retains its eight original curriculum-practice questions and now has five additional current-code-derived exercises (13 total). Unit 3 retains its three derived exercises. The question bank had 136 items at the end of the Unit 5 batch: 128 original plus eight current-code-derived. Unit 7 and Unit 8 initially raised the total to 143; the Unit 9 provenance correction below moves June 2026 Q3(a) into its indexed unit and sets the current total to 142.
- MCS-207 current-code sources remain distinct from the MCS-023 predecessor index. No legacy MCS-023 exercise is claimed as current-code practice.
- PR #189 was merged at `9c79b663fde0a9464a677ef42fd900648b91bc29`; PR #190 added five Unit 5 current-code-derived exercises and was merged at `6127108f81b062390535c056da38141810a3fb52`. Unit 5 now has 13 questions; Unit 3 has 11.
- DSA and Statistical Techniques remain frozen and untouched.


### Current-code MCS-207-derived learner practice — Unit 7 SQL batch
- Adds four paraphrased, independently solved SQL exercises from December 2024 Q1(b)(i–iv), June 2025 Q1(b)(i–iv), December 2025 Q1(d), and December 2025 Q2(a)(i–v).
- Coverage: retrieval and ordering across joins; filtering/grouping/HAVING; DDL and integrity constraints; aggregate joins and distinct-member counting.
- Each item retains exact source ID, paper code, session, question part, source marks, programme context and official PDF URL. The authored scenarios and worked solutions are independent; source marks are provenance only.
- Unit 7 retains its eight original questions and adds four current-code-derived exercises (12 total). No predecessor MCS-023 material is mixed into this batch.
- PR #191 merged at `a9c5623b825b1551602be89a69e4b9a03a03b74d`; exact-head pull_request workflow run #714 passed lint, typecheck, unit tests, production build and Playwright browser E2E. The merge SHA is independently verified as the current main SHA.
- DSA and Statistical Techniques remain frozen and untouched.


### Current-code MCS-207-derived learner practice — Unit 8 complex SQL batch
- Added three paraphrased, independently solved Unit 8 exercises from current-code MCS-207 papers: December 2024 Q3(c) (6 source marks), June 2025 Q5(f) (5 source marks), and June 2026 Q3(a) (8 source marks).
- Coverage: self joins and outer joins for optional relationships; nested and correlated subqueries using set membership and EXISTS; grouped views, updatability limits and view benefits.
- Each item retains source ID, paper code, session, exact question part, printed source marks, programme context and official PDF URL. Scenarios and worked solutions are independently authored; source marks are provenance only.
- Unit 8 preserves eight original curriculum-practice questions and, after the Unit 9 provenance correction, contains two current-code-derived exercises (10 total). Unit 8 current-code-derived practice is distinct from the original questions and from legacy MCS-023 evidence.
- The question bank now contains 142 exercises: 128 original curriculum-practice questions and 14 current-code MCS-207-derived exercises across Units 3, 5, 7, 8 and 9.
- Updated Unit 8 regression tests to require eight original plus three sourced exercises and validate source metadata. Updated the browser E2E smoke test to expect 15 official-paper links and the 128/15 provenance summary.
- Exact-head pull_request CI and merge are pending. No DSA, Statistical Techniques, C++ practical or unrelated course changes are in scope.


### Current-code MCS-207-derived learner practice — Unit 9 advanced SQL and provenance correction
- PR #192's June 2026 Q3(a) source part is indexed under Unit 9 (advanced views, updateability and GROUP BY restrictions), not Unit 8. This milestone moves the existing independently authored exercise to Unit 9 and corrects the Unit 8 attribution/count rather than double-counting it.
- Unit 9 adds June 2026 Q3(a) (8 source marks): grouped view definition, ordinary versus materialized views, updatability limits for INSERT/UPDATE/DELETE and the scope of WITH CHECK OPTION.
- Unit 9 adds June 2026 Q3(b)(i) (4 source marks): stored procedures versus triggers, invocation model, use cases and transaction/maintenance implications.
- Both exercises are paraphrased, independently solved and retain source ID, paper code, session, exact question part, printed source marks, programme context and official PDF URL. Source marks are provenance, not a claim of identical marking.
- Unit 8 retains eight original questions and two current-code-derived exercises (10 total). Unit 9 retains eight original questions and adds two current-code-derived exercises (10 total).
- The corrected bank total is 142: 128 original curriculum-practice questions and 14 current-code MCS-207-derived exercises across Units 3, 5, 7, 8 and 9. The earlier 143/15 total is superseded by this correction.
- Updated Unit 8 and Unit 9 provenance regression tests and browser E2E expectations to 14 official-paper links and the 128/14 provenance summary.
- Exact-head pull_request CI and merge are pending. DSA, Statistical Techniques, C++ practical and unrelated courses remain untouched.


### Current-code MCS-207-derived learner practice — Unit 10 transaction management
- PR #193's Unit 9 provenance correction is merged at `4b26a281b67dd0dcfc3dda4ce411b7ed65bf5d94`; the merge SHA was independently verified against `main`.
- Added four paraphrased, independently solved Unit 10 exercises from June 2026 MCS-207: Q3(c) (4 source marks, transaction properties/concurrency), Q4(a) (8, serializability/precedence/locks), Q4(c) (4, optimistic concurrency control), and Q5(a) (5, wound-wait).
- The June 2026 source header identifies PGDCA-NEW / MSCDSA. These are same-code evidence mapped to Unit 10 outcomes, not a claim that the source sitting was a BCA_NEW examination. Source marks are provenance only.
- Unit 10 now contains eight original curriculum-practice questions plus four sourced questions (12 total). Course-wide totals are 148 questions: 128 original plus 20 current-code MCS-207-derived. These totals supersede earlier 142/14 and 144/16 snapshots.
- Updated Unit 10 provenance regression tests, the course-wide Playwright official-paper-link count and total/derived summary, and this implementation record.
- Current implementation branch: `feat/dbms-current-pyq-unit10-transactions`. Exact-head pull_request CI and merge are pending. No DSA, Statistical Techniques, C++ practical or unrelated project changes are in scope.


### Unit 10 — current-code practice merged
- PR #194 (`feat(dbms-current-pyq-unit10-transactions`) passed exact-head `pull_request` CI run #722 (52749994568) across dependency installation, lint, typecheck, unit tests, production build, Playwright runner/browser installation and browser E2E.
- Squash merge SHA `b5ddb132b8598e26daa6b9ef0c5ecb3cd3f92f8f`; independently verified PR #194 is merged and `main` points to the same SHA. No post-merge push workflow was returned.
- Unit 10 retains eight original questions and adds four June 2026 sourced exercises (12 total). Course totals are now 128 original plus 23 current-code-derived = 151 questions, subject to the learner-page publication filter.

### Unit 11 — current-code recovery and security practice milestone
- Added three paraphrased, independently solved exercises from June 2026 MCS-207 Q4(b) (8 source marks), Q5(b) (5) and Q5(c) (5): log-based recovery, checkpoints, and security/integrity controls.
- Each record retains source ID, paper code, session, exact question part, source marks, programme context and official PDF URL. Source header identifies PGDCA-NEW / MSCDSA; the exercises are not represented as BCA_NEW examination sittings. Source marks are provenance only.
- Unit 11 now contains eight original curriculum-practice questions plus three current-code-derived exercises (11 total). Course inventory is 128 original plus 23 current-code-derived = 151 questions.
- Dedicated Unit 11 regression tests now validate the eight original items, three exact sourced items, provenance fields, worked-solution structure and learner-facing neutrality.
- Branch: `feat/dbms-current-pyq-unit11-recovery-security`, based on verified main SHA `b5ddb132b8598e26daa6b9ef0c5ecb3cd3f92f8f`. Exact-head CI and merge remain pending.


### Unit 11 and course-wide inventory reconciliation — 30 December 2026
- PR #194 (Unit 10) and PR #195 (Unit 11) are both merged. PR #195 exact-head run #725 passed after the browser E2E expectation was updated from 20 to 23 official-paper links and from 148/20 to 151/23 total/derived questions.
- PR #195 squash merge SHA and independently verified main SHA: e76ce81e8d9a33d2ea7a289ad930261b14e1a68a.
- The older progress table and several earlier snapshots are stale. Current main has 16 modules, 77 published lessons, 128 original curriculum-practice questions and 23 current-code MCS-207-derived questions: 151 total before the Unit 14 batch below. Unit 12 and Unit 13 were already published; their existing lessons and eight original questions remain unchanged.

### Unit 14 — current-code warehouse and mining practice batch
- Added five paraphrased, independently solved exercises from current-code MCS-207: December 2024 Q5(b) (warehouse characteristics) and Q5(d) (data mining/KDD); June 2025 Q5(c) (star/snowflake schemas) and Q5(d) (classification); June 2026 Q5(d) (warehouse lifecycle).
- Source programme contexts are preserved as PGDCA-NEW or PGDCA-NEW / MSCDSA. Each item retains source ID, paper code, session, exact question part, printed source marks and official PDF URL. Source marks are provenance only.
- Unit 14 now contains eight original plus five sourced questions (13 total). Course totals become 128 original + 28 current-code-derived = 156.
- Unit 14 regression tests and course-wide browser E2E assertions are updated to validate the five provenance records and the 156/28 inventory.
- Branch: feat/dbms-current-pyq-unit14-warehouse-mining, based on verified main SHA e76ce81e8d9a33d2ea7a289ad930261b14e1a68a. Exact-head CI and merge pending.


### PR #196 — Unit 14 sourced warehouse/mining practice verified
- PR #196 merged after exact-head CI run #726 passed lint, typecheck, unit tests, production build and Playwright browser E2E.
- Exact validated PR head: a47fb73183707ff62d7d3e3f635cd491832ade2d.
- Squash merge SHA and independently verified main SHA: 53f42524d95f4827dac69d0d8d30733885afc2da.
- Unit 14 added five sourced items. Inventory before Unit 15: 128 original plus 28 sourced = 156.

### Unit 15 — current-code NoSQL practice batch
- Added two paraphrased, independently solved exercises from December 2025 MCS-207: Q1(h) document database features and Q5(c) graph databases.
- Both retain source ID mcs207-2025-dec, exact question part, PGDCA-NEW programme context, source marks and official PDF URL. Source marks are provenance only; the paper is not represented as a BCA_NEW sitting.
- Unit 15 now contains eight original plus two sourced questions (10 total). Course totals become 128 original + 30 current-code-derived = 158.
- Updated Unit 15 provenance regression tests, course-wide Playwright inventory assertions, implementation record and progress ledger.
- Branch: feat/dbms-current-pyq-unit15-nosql, based on verified main SHA 53f42524d95f4827dac69d0d8d30733885afc2da. Exact-head CI and merge pending.


### Unit 16 — current-code emerging-models practice batch
- Added four paraphrased, independently solved exercises: December 2024 Q5(c) (GIS), June 2025 Q5(a) (multimedia database design), June 2025 Q5(b) (knowledge databases), and December 2025 Q5(d) (distributed fragmentation and replication).
- All four source papers identify PGDCA-NEW. Their programme context is preserved and they are not represented as BCA_NEW examination sittings. Printed source marks are provenance only.
- Unit 16 now contains eight original curriculum-practice questions plus four sourced questions (12 total). Course totals become 128 original + 34 current-code-derived = 162.
- Updated Unit 16 provenance regression tests, the course-wide Playwright official-paper-link and inventory assertions, implementation notes and progress ledger.
- Branch: `feat/dbms-current-pyq-unit16-emerging-models`, based on verified main SHA `c7c97739bdc588de96f25cbbdaebe93b25d9c39b`. Exact-head CI and merge pending.


### Final integration audit — inventory and provenance reconciliation
- PR #198 (Unit 16 current-code practice) passed exact-head pull_request CI run #727 across dependency installation, lint, typecheck, unit tests, production build, Playwright installation and browser E2E. Squash merge SHA and independently verified main SHA: `7ab13e5eae5511b7431b1c89992c9e6cc5eddbf0`.
- Reconciled the live main-branch manifest and question bank: 16 modules, 77 published lessons with contiguous sequences 1–77, and 162 unique questions (128 original plus 34 current-code-derived).
- Unit question counts, in order: 8, 8, 11, 8, 13, 8, 12, 10, 10, 12, 11, 8, 8, 13, 10, 12. Ten units contain sourced practice: 3, 5, 7, 8, 9, 10, 11, 14, 15 and 16.
- Audited all 34 source references against the official source catalogue: no unknown source IDs, metadata mismatches, missing provenance fields or duplicate paper-part references. All derived items retain one source reference and a worked solution/remediation. All 34 use current-code MCS-207 papers; no legacy MCS-023 paper is misrepresented as current-code learner practice.
- Unit 16 contains eight original questions and four sourced questions: December 2024 Q5(c), June 2025 Q5(a) and Q5(b), and December 2025 Q5(d). The source papers identify PGDCA-NEW; programme context is preserved and source marks are provenance only.
- Assessment inventory audit: 16 unit assessments with four existing original questions each, and four block assessments with eight existing original questions each. These assessment selections resolve to the question bank and do not silently relabel sourced questions as original.
- Added a course-wide regression test for lesson sequencing, unit counts, total and unique question IDs, sourced-question count, exact source-catalogue metadata, unique source parts and worked-solution completeness. Updated the question-bank methodology and this ledger to remove stale 158/30 inventory claims.
- Next audit focus: validate all learner routes and question-bank rendering against the live inventory, inspect the practical companion and revision reference links, and run the complete DBMS regression/E2E suite. DSA and Statistical Techniques remain frozen and untouched.


### PR #199 — final inventory and provenance reconciliation merged
- PR #199 merged after exact-head pull_request CI run #730 passed dependency installation, lint, typecheck, unit tests, production build and Playwright browser E2E.
- Exact validated PR head: `794c95b77fab89b2e9cadeae472bb040a7ca5ba2`.
- Squash merge SHA and independently verified main SHA: `054d76ed4ce02c9c44f56beb351364c80e1a356e`.
- Corrected the learner-facing landing-page count and added a regression assertion for 162 questions (128 original plus 34 current-code-derived).
- The course-wide test validates 16 modules, 77 published lessons, contiguous lesson sequences, per-unit question counts, unique question IDs, all 34 source references and solution/remediation completeness.

### Final integration audit — route and companion checks
- Confirmed the landing page, question bank, practical companion and revision guide derive their content from the current DBMS manifest and content JSON rather than hard-coded lesson/question totals.
- Confirmed the practical companion renders ten ordered PostgreSQL 16 sessions. Its dedicated Vitest test validates session uniqueness, instructional fields and coverage; the PostgreSQL 16 service workflow executes all ten sessions' setup and solution SQL with runtime assertions.
- Confirmed the revision guide renders 16 ordered units and 59 reference entries; dedicated Vitest and Playwright tests cover unit completeness, key revision content, exam method and 390px overflow.
- Existing Playwright coverage includes 16 unit assessments, four block assessments, all three full-length practice papers, question-bank provenance and mobile overflow checks. The landing-page companion-link test in `.github/e2e/dbms-accessibility-responsive.spec.cjs` verifies all six companion destinations and opens each destination to confirm HTTP 200, a visible main landmark and a visible H1.
- PR #202 exact-head CI run #736 passed the complete browser E2E suite, including all 77 published lesson routes, all seven DBMS companion routes at 390px, and the landing-page companion-link destination test. The old statement that this link assertion was still being added is stale and superseded.
- Remaining gate: finish the lesson-by-lesson technical/depth audit, independent worked-answer correctness audit, full assessment and paper marking review, and current-head PostgreSQL 16 execution. Do not call the course closed until each gate has evidence.


### PR #202 — all lesson routes and responsive smoke audit merged
- PR #202 passed exact-head pull_request CI run #736 (run ID 52788405929) on head `462d6e40559f9261bf1df8b809756207bfab0b2a`.
- The single validation job passed dependency installation, lint, typecheck, unit tests, production build, Playwright setup and the complete browser E2E suite.
- Browser checks exercised all 77 published lesson routes for HTTP 200, visible main landmark, exactly one visible H1, named visible links/buttons, images with alt attributes and no uncaught page errors.
- Mobile checks exercised one lesson from each of 16 units and all seven DBMS companion routes at 390px, requiring no horizontal overflow.
- PR #202 squash-merged; merge SHA and independently verified `main` SHA: `a57b4ecf782ad46620ccfed4572e455570d435ee`.
- No post-merge push workflow run was returned for the merge SHA. The route checks are targeted smoke coverage, not full WCAG conformance or assistive-technology certification.
- Remaining work: verify landing-page companion-link destinations and complete lesson-by-lesson teaching depth, technical accuracy, worked-solution, assessment-marking and SQL reproducibility audits. Do not close the course based on inventory or route smoke tests alone.


### Unit 2 — exam-answer guidance strengthened
- Reviewed all six Unit 2 lessons and expanded their existing exam-answer structures rather than duplicating sections.
- Guidance now explicitly covers constraint classification and SQL NULL/UNKNOWN; relational set semantics versus SQL behaviour; intermediate relational-algebra results and division; compatibility/product calculations; closure/minimality reasoning; and translation of English quantifiers into algebra.
- This is a focused teaching-quality slice. It does not certify the unit's full pedagogical, PYQ-provenance or assessment quality.
- PR #207 (`audit/dbms-unit02-exam-answer-structure`) passed exact-head pull_request CI run #741 and was squash-merged as `26aead78802bfcb92e4bbd97014f68be6f44074f`.


### PR #208 — Unit 4 exam-answer guidance merged
- All five Unit 4 physical-storage and file-organization lessons received tailored exam-answer guidance covering hashing, index types/B+ trees, indexed-sequential organization, blocking-factor calculations and workload-based file-organization choices.
- Exact-head pull_request CI run #742 passed on head `df70784a3fbbb7181fda27075f4ae0020ea8851e`.
- Squash merge SHA: `95b58c53c7f17278e30fadec51ad7efe5bee2646`.

### Units 5–6 — targeted normalization technical audit
- Reviewed the ten Unit 5–6 lesson structures and representative core worked examples covering attribute closure/candidate keys, 2NF/3NF/BCNF, binary lossless-join reasoning, dependency preservation, MVD tuple swapping, 4NF decomposition, join dependencies, 5NF, 6NF and DKNF.
- Corrected the 6NF definition: a 6NF relation has only trivial join dependencies; the previous wording incorrectly said it could not be further *non-losslessly* decomposed. The meaningful criterion is that no non-trivial lossless decomposition into proper projections remains.
- Corrected the temporal example's interval count from four rows to three: Jan–Mar, Apr–Jun and Jul onward are the three distinct intersections of the department and salary validity periods.
- Unit 5's inspected closure, key and normalization examples were internally consistent under their stated FD assumptions. Unit 6's MVD/4NF and 5NF examples were consistent under their stated independence and join-dependency assumptions.
- This was a targeted lesson-level audit, not certification of every worked answer, assessment mark scheme or the complete 162-question bank. Those remain separate validation gates.


### Unit 5 question-bank correctness finding
- A targeted worked-answer audit found an incorrect candidate-key conclusion in `dbms-u05-q02`.
- For FDs `A→B, BC→D, D→E, E→C`, only A is absent from all right-hand sides. The complete minimal key set is AC, AD and AE; the former answer incorrectly claimed AC was the only key.
- Corrected the answer, closure derivations and remediation. Added a regression test that enumerates all attribute subsets, computes closures and verifies the exact minimal candidate-key set.
- The 162-question bank contains 1,034 worked solution steps. This inventory and targeted audit do not constitute independent mathematical verification of all 162 answers; that remains a release gate.


### Units 7–16 question-bank and assessment integrity review
- Performed a targeted content review of representative worked answers across Units 7–16, including SQL NULL/aggregate semantics, joins and subqueries, trigger/procedure transaction boundaries, WAL/ARIES recovery, external merge-sort and join I/O estimates, object identity, warehouse/mining calculations, NoSQL concurrency and distributed fragmentation/replication.
- The reviewed numeric examples were internally consistent under their stated assumptions: external merge sort (10 initial runs, one merge pass, 3,600 page I/Os), page nested-loop orientation costs (20,500 versus 20,040), equality selectivity (200 expected rows), KNN distances and majority, entropy/information gain (~0.420 bits), association-rule support/confidence/lift (20%, 50%, ~1.67), and the device-day payload estimate (~65.9 MiB).
- Structural integrity checks: all 16 unit assessments resolve four unique question IDs each and their declared marks equal the referenced question marks; all four block assessments resolve eight unique question IDs and their declared marks also reconcile.
- Each of the three full practice papers has one compulsory 40-mark section plus four optional 20-mark sections, with three optional questions selected, yielding 100 attempted marks. The 120 marks of offered material are intentional choice, not a total-mark defect. Existing tests validate all 24 sub-question IDs, answer text and marking points per paper.
- All ten PostgreSQL 16 practical sessions have setup SQL, tasks, solution SQL, expected results, common failures and verification content according to the repository tests.
- This is a targeted correctness and structural audit. It does not certify every individual answer, execute every SQL practical against PostgreSQL, or replace full browser/accessibility/release validation.


### PostgreSQL practical correctness findings
- Lab 6's average-paid-total query previously averaged only students with at least one paid payment. This excluded zero-paid students and changed the denominator. Rewrote it to aggregate from all students with a LEFT JOIN and COALESCE, so zero-paid students contribute zero to the per-student average.
- Lab 10's transfer function now explicitly rejects NULL amount and account identifiers before acquiring locks or changing balances.
- Added unit regression assertions and a PostgreSQL 16 integration assertion. The integration fixture expects a zero-inclusive average of 300 after the earlier trigger changes one student's payment from paid to refunded, and exactly one student above that average.
- The PostgreSQL 16 practical workflow executed all ten sessions' setup and solution SQL successfully and passed the outcome assertions on the preceding branch head. The updated head must pass again before merge.


### Live reconciliation — final audit baseline after PRs #219–#221
- PR #219 (foundational relational and ER invariants) passed exact-head CI run #762 and was squash-merged. Verified merge SHA: `9d49321698e8b3195be02961ec096d16745e0ce6`.
- PR #220 (procedural SQL, object database and distributed-model invariants) passed corrected exact-head CI run #767 and was squash-merged. Verified merge SHA: `8e7ae88c1de65397351f98210bef73a697fed5a6`.
- PR #221 (multi-domain homepage) passed exact-head CI run #770 on head `db1dab83ed6a2fc233a1ae1ee6eb413b3d451a41` and was squash-merged. Verified merge SHA and current main SHA at this reconciliation: `2adfadacc769114b16d26570b5c81c71047f1872`. This is a platform integration change, not a DBMS curriculum milestone.
- Live structural reconciliation on main: 16 modules; 77 published lessons with unique contiguous sequences 1–77; 162 unique question IDs; 34 current-code-derived items with all required source metadata fields; 16 unit assessments with four unique resolvable question IDs each and marks reconciled; four block assessments with eight unique resolvable question IDs each and marks reconciled; ten practical sessions with all required instructional fields; and 16 revision units with 59 reference entries and eight exam-method steps.
- The above is an inventory/structural audit only. It does not certify the correctness of all 162 worked answers, the depth and accuracy of all 77 lessons, every assessment mark scheme, every practice-paper solution, or a current-head PostgreSQL execution.
- Next bounded work: conduct independent lesson and answer audits by unit, record each audited unit and each confirmed correction, and add regression coverage for every confirmed defect. Keep DSA and Statistical Techniques frozen.

### Independent audit slice — Units 1, 3, 12 and 13
- PR #223 added independent Unit 12 query-cost regression checks. Exact-head pull_request CI run #772 passed lint, typecheck, unit tests, production build and the complete browser E2E suite. PR #223 was squash-merged; verified merge SHA and main SHA at this checkpoint: `8000f144869d8aa300e874be6851906c224b76c3`.
- Reviewed all eight Unit 1 and eleven Unit 3 worked questions, including their solution steps and remediation. The review covered schema/instance distinctions, file-system anomalies, transaction atomicity, concurrency, three-schema mappings, data independence, ER identifiers, cardinality/participation, weak entities, M:N mapping and EER subtype constraints. No confirmed conceptual or numeric answer defect was found.
- Read all four Unit 1 and all five Unit 3 lessons. Their explanations, examples and exam-answer guidance were coherent with the corresponding question-bank material. Corrected a stray leading space in the “NoSQL” label and added a concise recap to the ER notation/scenario-modelling lesson.
- Reviewed all eight Unit 12 worked questions. Independently recalculated external merge sort: 10 initial runs, 89-way merge fan-in, one merge pass and 3,600 page I/Os; simple page nested-loop orientations: 20,500 and 20,040 I/Os; uniform equality estimate: 0.2% and approximately 200 rows. Also checked projection-pushdown attribute retention and normal/materialized-view trade-offs. No answer defect was found; PR #223 now protects these calculations and key rewrite/view invariants.
- Reviewed all eight Unit 13 worked questions covering object identity versus value equality, object-relational types, inheritance, ODL/OML/OQL, references and deletion policy, and OODBMS/ORDBMS selection trade-offs. No confirmed answer defect was found. PR #220 already protects representative object-identity and distributed-model invariants.
- This is a bounded audit slice, not completion of the full 77-lesson/162-question independent audit. Do not infer course-wide correctness from these reviewed units or from green structural tests.
- Next work: continue independent review across the remaining units and question answers, then complete assessment/paper marking review and verify the PostgreSQL 16 runtime workflow on a current DBMS change before final closure.


### Independent audit slice — Unit 2 lessons and worked questions
- Audited all six Unit 2 lesson files on main: relational constraints/violations; relation schemas, domains and tuples; selection/projection/joins/division; set operations and Cartesian product; superkeys/candidate/primary/foreign keys; and translating requests into relational algebra.
- Checked mathematical and SQL distinctions: schema versus instance; degree versus cardinality; classical set semantics versus SQL bag results; SQL NULL/UNKNOWN and CHECK/NOT NULL; UNIQUE NULL dialect caveat; foreign-key actions; union compatibility; product degree/cardinality; selection/projection; theta/equi/natural joins; division's universal-coverage meaning; closure and key minimality; and preservation of identifiers and join attributes during query translation. Reviewed worked examples, edge cases, assumptions and exam structures. No confirmed technical defect found in these six lessons during this pass.
- Independently checked all eight Unit 2 worked answers in `content/courses/dbms/question-bank.json`: degree/cardinality; FD closure and complete candidate-key reasoning; superkey minimality; referential-integrity operations; set-operation results; Cartesian-product degree/cardinality; relational-algebra filtering/join/projection; and relational division. Re-derived the numeric and set results. All eight answers were consistent with their stated assumptions; all are curriculum-practice items with no PYQ provenance claimed.
- Audit limitation: this is a content-level independent review, not a PostgreSQL execution, formal proof of every possible edge case, or course-wide answer certification. Unit 2's assessment and block-assessment marking remain part of the separate assessment audit.
- Repository baseline for this slice: main SHA `a8add2833dac4289a3401dc1c1cb9163a4db2ec4`. No learner content or frozen-course files changed in this audit-only slice.


### PR #225 — Unit 2 independent audit record merged
- PR #225 passed exact-head pull_request workflow run #774 (run ID 52859375922) on head `316174db6f19aa8dcc6e5f408a1c5ac888a1a316`. Dependency installation, lint, typecheck, unit tests, production build, Playwright setup and browser E2E all completed successfully.
- Squash merge SHA: `46c5a9e08c6fd53af05efc012032fd314ed0407a`. The merge commit was fetched and verified. No post-merge main push CI is claimed; post-merge CI is intentionally disabled.

### Independent answer audit slice — Unit 4
- Independently reviewed all eight Unit 4 worked answers in `content/courses/dbms/question-bank.json`: blocking-factor/page-count arithmetic; heap versus sequential organisation; dense versus sparse index entry counts and ordering assumptions; indexed-sequential overflow/reorganisation; static hashing and collision resolution; hash versus B+ tree workload fit; B+ tree point/range traversal; and composite-index leftmost-prefix behaviour.
- Re-derived the blocking factor as floor(8192/320)=25 records/page and page count as ceil(10000/25)=400 under the stated usable-page-size and unspanned-record assumptions. Recomputed 27, 38 and 49 modulo 11 as bucket 5. Confirmed the 24,000-record dense-entry and 600-page sparse-entry counts under the simplified one-entry-per-record versus one-entry-per-page model.
- Checked that the sparse-index explanation states the ordered-file prerequisite; the overflow explanation accounts for chain lookup cost and reorganisation; hash access is not presented as range preserving; B+ tree leaf links support sequential range traversal; and the composite index example follows lexicographic (Region, SignupDate) ordering. No confirmed answer defect found in this pass.
- Caveats retained: dense-index entry counts depend on the simplified key-occurrence model; duplicate search-key values and physical index layout can change exact entry counts. The B+ tree discussion is conceptual and does not assert a vendor-specific page layout or fanout. This answer-only review does not certify the five Unit 4 lesson files or its assessment marking.
- Next bounded work: independently inspect the Unit 4 lesson explanations and diagrams, then continue the remaining lesson/question batches. Assessment, practice-paper, provenance and current-head PostgreSQL gates remain open.



### PR #226 — Unit 4 worked-answer audit merged
- PR #226 exact head `4c5db935668ad09bf31d83ca889d16bfa8cad005`; exact-head pull_request CI run #775 (run ID 52868036423) passed dependency installation, lint, typecheck, unit tests, production build, Playwright setup and browser E2E.
- Squash merge SHA: `bea33196692d2a89d047465159c7ebfa04e67d07`. No post-merge push workflow was returned for this SHA; main push CI is intentionally disabled.
- The PR records the independent eight-question Unit 4 answer review. This remains distinct from the lesson-depth audit.

### Independent lesson audit — Unit 4
- Read all five published Unit 4 lesson files on main: physical records/blocks/storage; heap and sequential organisation; indexed and indexed-sequential organisation; hashing/collision handling; and index/tree/multi-key structures.
- Checked blocking-factor and page-count assumptions, unspanned versus spanned records, slotted-page purpose, page-I/O versus CPU cost, sequential/heap workload trade-offs, sparse-index ordering preconditions, index classification dimensions, indexed-sequential overflow/reorganisation, hash collision and load-factor semantics, extendible versus linear hashing, B-tree/B+ tree node roles, range traversal and composite-index leftmost-prefix behaviour.
- No confirmed technical defect found in these five lesson files during this pass. The lessons explicitly qualify page-layout simplifications, device differences, textbook index terminology and B-tree order conventions. The B+ tree explanation correctly distinguishes internal separators from leaf-level record/data references and explains linked-leaf range scans.
- Review boundary: this is a content-level review of the five Unit 4 lessons, not a vendor-by-vendor implementation proof, PostgreSQL execution, assessment marking audit or course-wide certification. Unit 4's eight worked answers were independently reviewed separately and recorded above.
- Verified baseline for the lesson review: main included PR #226 merge SHA `bea33196692d2a89d047465159c7ebfa04e67d07`. Next bounded batch is Unit 5 lesson and answer audit; do not infer Units 5–16 have been audited.



### Independent audit slice — Unit 5 lessons and complete worked-question set
- Verified baseline main SHA: `c948c5f1559fac5f30346d749f5842b4049767a1`. Live open-PR query returned no open PRs before this milestone.
- Read all six Unit 5 lesson files on main: integrity constraints/key design; insertion, update and deletion anomalies; functional dependencies/closure/candidate keys; 1NF/2NF; 3NF/BCNF; and lossless join/dependency preservation.
- Lesson review checked constraint scope and SQL NULL caveats; business-rule versus sample-derived FDs; anomaly construction; domain-relative atomicity; 2NF's non-prime/proper-subset test across candidate keys; 3NF's prime-RHS exception versus BCNF; closure/minimality proofs; the binary lossless-join criterion; multiway decomposition caveats; projected dependencies; and the trade-off between BCNF and 3NF synthesis.
- Read and independently checked all 13 Unit 5 question-bank items: eight curriculum-practice questions and five current-code-derived questions. Re-derived closures and candidate keys, checked 1NF/2NF classifications, 3NF/BCNF prime-attribute reasoning, binary and multiway lossless-join arguments, dependency projections, and decomposition trade-offs.
- Reconfirmed the previously corrected `dbms-u05-q02` candidate-key set `AC, AD, AE`. The proof is complete: A is mandatory because it is absent from every RHS; A alone is not a key; adding any one of C, D or E completes the closure; and each pair is minimal.
- Checked `dbms-u05-q07`: for F={A→B, B→C} and decomposition AB/AC, the split is lossless because A→AB, but the projected dependencies do not imply B→C. The answer correctly distinguishes the two properties.
- Checked the current-code-derived `dbms-u05-pyq-2025-jun-q3a`: Ticket+ lacks ResolutionCode; (Ticket, ResolutionCode)+ contains all attributes; the supplied final FD is trivial and does not change the key; the proposed decomposition's lossless and dependency-preservation claims are appropriately conditional on the stated FD set.
- No new confirmed lesson or answer defect found in this pass. No PYQ provenance was changed or inferred; all five current-code-derived source references remain labelled and require the separate source-paper verification batch.
- Boundary: this is an independent content review of six lessons and 13 answers, not a formal exhaustive proof over all possible domain constraints, not a source-PDF re-verification, and not an assessment/practice-paper or PostgreSQL runtime audit. Unit 5 unit/block assessment mapping remains a separate gate.
- Next bounded work: Unit 6 lesson and answer review, then continue units in order. DSA and Statistical Techniques remain frozen.


### Independent lesson and worked-answer audit — Unit 6
- Audit baseline: main SHA `c4165a48fdcbd024486bb1cdbb02bba1b798a646`. Live open-PR query returned zero open PRs before this audit. The four published Unit 6 lesson records are sequences 27–30 and all resolve to their expected source files; the Unit 6 question bank contains eight unique curriculum-practice items with no source provenance claimed.
- Independently reviewed all four lessons: multivalued dependencies and independent facts; 4NF decomposition; join dependencies and 5NF; and 6NF/DKNF scope.
- MVD review checked FD-versus-MVD semantics, tuple swapping, complementation, triviality, the FD-implies-MVD rule, and the requirement that independence be a business constraint over all legal instances rather than an inference from sample rows.
- 4NF review checked the non-trivial-MVD/superkey test, the MVD-based lossless decomposition into XY and XZ, repeated decomposition against projected dependencies, candidate keys of resulting components, and the distinction between losslessness, dependency preservation and normal-form compliance. The examples correctly reject splitting genuinely paired facts.
- 5NF review checked the join-dependency definition, exact projection/join equality, candidate-key implication, and the supplier-part-project counterexample. Recomputed the sample projections and confirmed that joining them creates the absent tuple (S1, P1, J2), so the proposed three-way decomposition is not justified by that sample.
- 6NF/DKNF review checked the trivial-join-dependency definition, temporal fact decomposition, interval-aware reconstruction, explicit gap/overlap semantics, and the distinction between domain/key constraints and cross-row constraints. The reservation example correctly identifies the maximum-three-active rule as a cross-row constraint and notes the concurrency race in a naive application-side check.
- Independently checked all eight Unit 6 worked answers in `content/courses/dbms/question-bank.json`: tuple-swapping result; three MVD triviality classifications; 4NF classification/decomposition; 5×4=20 combined rows versus nine independent memberships; spurious-tuple join counterexample; ternary join-dependency conditions; temporal interval reconstruction; and DKNF classification. Re-derived the set and arithmetic results and checked each conclusion against its stated assumptions. No confirmed conceptual, mathematical or answer-key defect was found.
- Review boundary: this is an independent content review of all four Unit 6 lessons and all eight Unit 6 worked answers. It does not certify the separate Unit 6 assessment mark scheme, official-source provenance, PostgreSQL execution or the remaining units. No learner-facing content or code was changed in this audit slice.
- Next bounded work: independently audit Unit 7 lessons and worked answers. Keep the fixed DBMS acceptance criteria unchanged; DSA and Statistical Techniques remain frozen.


### Independent lesson and worked-answer audit — Unit 7
- Audit baseline: main SHA `264f9c8e4c236b5dd24561e3fbf6624dd597cb8e`; live open-PR query returned zero before this unit slice. Unit 7 has five published lesson records (sequences 31–35) and 12 question-bank items: eight curriculum-practice questions and four current-code-derived items.
- Independently reviewed all five lessons: SQL environment/schemas/data types; DDL and constraints; DML and SELECT; DCL/roles/privileges; and aggregates/GROUP BY/HAVING.
- Environment and type review checked database/schema/object naming, qualified-name resolution, exact versus approximate numeric types, DECIMAL precision/scale, NULL/UNKNOWN filtering, defaults versus NOT NULL, and vendor portability boundaries.
- DDL review checked CREATE/ALTER/DROP distinctions, primary/composite/unique/foreign keys, CHECK and NULL semantics, referential actions, audit retention, and expand-and-contract migration sequencing. Examples distinguish data definition from row manipulation and warn that ALTER/transaction/locking behaviour is engine-specific.
- DML review checked explicit insert columns, constraint failures, UPDATE/DELETE predicates, affected-row reasoning, preview-versus-concurrency caveat, SELECT projection/aliases/DISTINCT, inclusive BETWEEN, IN with NULL, and ordering guarantees.
- DCL review checked authentication versus authorization, direct and inherited object privileges, role membership, grant option, revoke dependency caveats, view exposure, least privilege and separation of runtime/migration identities. Vendor-specific role and view security behaviour is explicitly qualified.
- Aggregate review re-derived COUNT(*) versus COUNT(expression), NULL treatment in SUM/AVG/MIN/MAX, grouped calculations, WHERE/HAVING stage separation, grouping-column rules, DISTINCT aggregate semantics, and logical versus physical processing order.
- Independently checked the eight curriculum-practice answers: table constraints and explicit NULL rejection; composite foreign-key tuple semantics; staged mandatory-column migration; 5% update target and row count; TRUE/FALSE/UNKNOWN results; least-privilege reporting view; aggregate results (4, 2, 400, 200); and WHERE/GROUP BY/HAVING result for department 20 (2 employees, average 85,000). Re-derived the arithmetic and predicate outcomes; no confirmed conceptual or numerical defect found.
- Source-paper verification found three Unit 7 current-code-derived question references whose stored prompts did not correspond to their cited official parts. Corrected the question prompts and worked answers, without changing source marks or paper-part provenance:
  - `dbms-u07-pyq-2024-dec-q1b`: aligned to the four SQL tasks in December 2024 MCS-207 Q1(b), using Account, Accountholder and Customer, including joint-account semantics. Official PDF: https://www.ignou.ac.in/viewFile/ldd/downloads/MCS-207.pdf (Q1(b), pp. 2–3).
  - `dbms-u07-pyq-2025-jun-q1b`: aligned to the four SQL tasks in June 2025 MCS-207 Q1(b), using Member, Library and Issue. Official PDF: https://www.ignou.ac.in/viewFile/ldd/qpjune2025/MCS-207.pdf (Q1(b), pp. 3–4).
  - `dbms-u07-pyq-2025-dec-q2a`: aligned to the five SQL tasks in December 2025 MCS-207 Q2(a), using Customer and Order. Official PDF: https://www.ignou.ac.in/viewFile/ldd/qpdec2025/MCS-207.pdf (Q2(a), p. 4).
- `dbms-u07-pyq-2025-dec-q1d` was checked against December 2025 MCS-207 Q1(d), which asks for the purpose of DDL and an explanation of CREATE TABLE with an example. Its prompt and worked answer were tightened to that actual source task; no unsupported offering-specific scenario remains.
- For the corrected SQL items, checked join keys, outer-join count semantics, joint account multiplicity, strict comparison boundaries, aggregate NULL handling, and ordering. The account-count answer uses LEFT JOIN and COUNT(child key) to return zero for members with no issues; the December 2025 order average explicitly notes NULL handling.
- Review boundary: all five Unit 7 lessons and all 12 worked answers were reviewed; the four current-code-derived source mappings were checked against the official PDFs and exact parts. This does not certify Unit 7 assessment marking, other units' source references, PostgreSQL execution, or the remaining global course gates. No syllabus scope was added.
- Next bounded work: independently audit Unit 8 lessons and worked answers. Keep the frozen DBMS acceptance criteria unchanged; DSA and Statistical Techniques remain frozen.



### Independent lesson and worked-answer audit — Unit 8
- Audit baseline: main SHA `aff4282acaa18c3e3f44c2b8b13240486a80ca51`, following the verified merge of PR #230. No open PRs were present at the start of this audit. Unit 8 has four published lessons (sequences 36–39) and 10 question-bank items: eight curriculum-practice questions and two current-code-derived exercises.
- Independently reviewed all four lessons: equi/theta/natural joins and physical join algorithms; self joins and outer joins; nested/correlated subqueries and quantified comparisons; views, updatability, materialized views, indexes, sequences and synonyms.
- Join review checked theta-join relational-algebra equivalence, bag multiplicity, composite-key omissions, natural-join schema fragility, NULL equality, and the distinction between logical join semantics and physical nested-loop/hash/merge algorithms. The worked row counts and matching examples were re-derived.
- Self/outer-join review checked role aliases, manager hierarchy matching, pair-order de-duplication, LEFT/RIGHT/FULL preservation, anti-join key nullability, ON-versus-WHERE three-valued logic, and COUNT(*) versus COUNT(non-null child key). The active-employee and unmatched-department examples were re-evaluated; the stated outputs are correct.
- Subquery review checked scalar cardinality (including zero-row-to-NULL behaviour), IN/NOT IN NULL poisoning, EXISTS/NOT EXISTS correlation, correlated aggregates, ANY/ALL quantification, empty-set truth values, derived tables and optimizer transformation caveats. Re-derived the department-average example (Bo and Di qualify) and the ANY/ALL example (50,000 satisfies ANY only; 70,000 satisfies both). No confirmed semantic defect found.
- Database-object review checked ordinary versus materialized views, updatability constraints and CHECK OPTION scope, view security caveats, composite B-tree leading-prefix guidance, selectivity/write-amplification trade-offs, sequence allocation gaps, and vendor-specific synonym/sequence syntax. The index recommendation is workload-dependent as the lesson states; it is not presented as a guaranteed optimizer choice.
- Independently checked all eight original Unit 8 answers: inner-join result and NULL exclusion; four-row manager self-join; active-employee LEFT JOIN and ON/WHERE distinction; COUNT(*)=1 versus COUNT(key)=0 for unmatched departments; scalar average versus set membership; correlated NOT EXISTS and NOT IN NULL behaviour; ANY/ALL truth evaluation; and index/view/sequence trade-offs. Re-derived all row-level and numeric conclusions.
- Checked both sourced exercise references against the official PDFs and exact question parts. `dbms-u08-pyq-2024-dec-q3c` maps to December 2024 Q3(c), which asks to explain self join and outer join (official PDF, printed page 5). `dbms-u08-pyq-2025-jun-q5f` maps to June 2025 Q5(f), which asks for nested queries in SQL (official PDF, printed page 8). The paraphrased scenarios and worked SQL remain within those topic boundaries; source IDs, paper parts, programme metadata and marks are retained as provenance, not claimed as identical marking.
- Learner-facing Unit 8 lesson and question text was checked for institution/source-syllabus identity leakage. No such leakage was found in the reviewed material.
- Review boundary: all four Unit 8 lessons and all 10 worked answers were reviewed, and both sourced question parts were checked against the official PDFs. This does not certify Unit 8 assessment marking, PostgreSQL runtime execution, browser/accessibility/responsive audits, or the remaining units and global course gates. No learner-facing content or application code was changed in this audit slice.
- Next bounded work: independently audit Unit 9 lessons and worked answers, including the June 2026 sourced items and their exact question-part mappings. Keep the frozen DBMS acceptance criteria unchanged; DSA and Statistical Techniques remain frozen.



### Independent lesson and worked-answer audit — Unit 9
- Audit baseline: Unit 9 was reviewed against main SHA `aff4282acaa18c3e3f44c2b8b13240486a80ca51`; the audit evidence is being batched with Unit 8 in the same documentation-only PR. Unit 9 has four published lessons (sequences 40–43) and 10 question-bank items: eight curriculum-practice questions and two current-code-derived exercises.
- Independently reviewed all four lessons: assertions/cross-row constraints and advanced views; explicit/implicit cursors and set-based alternatives; triggers and stored procedures; embedded SQL, prepared statements and safe dynamic SQL.
- Constraint/view review checked row CHECK versus cross-table invariants, CHECK/NULL three-valued logic, CREATE ASSERTION support caveats, concurrent invariant enforcement, view row-to-base-row mapping, CHECK OPTION limits, materialized-view refresh/freshness and security semantics. The course-capacity example correctly distinguishes a stored counter from a count derived from Enrollment rows.
- Cursor review checked declare/open/fetch/end-of-data/process/close lifecycle, exception cleanup, stale fetch-variable hazards, implicit versus explicit cursors, ordering, driver buffering and transaction/lock duration. The 100,000-row invoice example correctly prefers set-based UPDATE for uniform changes and an outbox for external notifications.
- Procedure/trigger review checked explicit invocation versus event execution, row- versus statement-level granularity, OLD/NEW semantics, audit transaction atomicity, recursion/order hazards, deterministic lock ordering, race conditions and transaction ownership. Product-specific syntax is labelled as conceptual or dialect-dependent.
- Embedded/dynamic SQL review checked host-variable mapping, SQLSTATE/error handling, prepared-statement value binding, the inability to bind identifiers/keywords, allow-listed identifier selection, quoting, least privilege, definer/invoker rights, autocommit, ambiguous write outcomes and idempotent retry requirements.
- Independently checked all eight original Unit 9 answers: cross-row instructor invariant and concurrency; grouped-view updatability; cursor lifecycle; set-based invoice update and outbox; salary audit trigger; transfer lock/transaction protocol; parameterized embedded SQL; and safe dynamic ORDER BY construction. The key distinctions and stated operational trade-offs are sound; no confirmed conceptual or answer-key defect found.
- Verified both sourced exercises against the official June 2026 MCS-207 PDF and exact parts. `dbms-u09-pyq-2026-jun-q3a` maps to Q3(a), which asks about views versus tables, insert/delete/modify through a GROUP BY view, justification and view advantages. `dbms-u09-pyq-2026-jun-q3bi` maps to Q3(b)(i), which asks to differentiate stored procedures and triggers. The paraphrased service-job and payroll examples stay within those source topics while adding worked application; the exact source IDs, parts, marks, programme context and official URL are retained.
- Learner-facing Unit 9 lessons and question text were checked for institution/source-syllabus identity leakage. No such leakage was found in the reviewed material.
- Review boundary: all four Unit 9 lessons and all 10 worked answers were reviewed, and both sourced question parts were checked against the official PDF. This does not certify Unit 9 assessment marking, PostgreSQL runtime execution, browser/accessibility/responsive audits, or the remaining units and global course gates. No learner-facing content or application code was changed in this audit slice.
- Next bounded work: independently audit Unit 10 lessons and worked answers, with special attention to the Unit 10 source mappings and transaction/concurrency examples. Keep the frozen DBMS acceptance criteria unchanged; DSA and Statistical Techniques remain frozen.



### Independent lesson and worked-answer audit — Unit 10
- Audit baseline: main SHA `aff4282acaa18c3e3f44c2b8b13240486a80ca51`; Units 8–10 are being grouped into one documentation-only audit batch. Unit 10 has seven published lessons (sequences 44–50) and 12 question-bank items: eight curriculum-practice questions and four current-code-derived exercises.
- Independently reviewed all seven lessons: transaction states/ACID; concurrent schedules and anomalies; conflict/view serializability and precedence graphs; shared/exclusive locks and 2PL variants; deadlock detection/prevention/recovery; optimistic concurrency and timestamp ordering; and MVCC/isolation/transaction control.
- Transaction review checked active/partially committed/committed/failed/aborted/terminated states, ACID boundaries, savepoints, autocommit, uncertain COMMIT acknowledgement and the separation between local database transactions and distributed workflows. The transfer and booking examples correctly avoid claiming that a local rollback reverses an external payment.
- Schedule/anomaly review checked operation ordering, lost update arithmetic (100−30 and 100−50 can incorrectly leave 50 instead of the serial result 20), dirty reads, non-repeatable reads, phantoms, dirty writes and cascading rollback. The distinctions are sound.
- Serializability review re-derived the precedence graph in the worked example: T1→T2 from the A conflict and T2→T1 from the B conflict, yielding a cycle and a non-conflict-serializable schedule. The lesson correctly distinguishes conflict serializability, broader view serializability and recoverability.
- Locking/deadlock review checked S/X compatibility, growing/shrinking phases, lock-point ordering, strict/rigorous/conservative 2PL, phantom/predicate protection, wait-for graph edge direction, Coffman conditions, victim recovery, timeout limitations, wait-die and wound-wait age rules. The deadlock and lock examples are internally consistent.
- OCC/timestamp review checked read/validation/write phases, buffered writes, readTS/writeTS rejection conditions, Thomas write rule scope and retry/starvation trade-offs. MVCC review checked snapshot visibility, old-version retention, writer conflicts, write skew, isolation-level caveats and serializable guarantees. No confirmed conceptual defect found in the reviewed explanations.
- Independently checked all eight original Unit 10 answers: ACID and external payment boundary; lost-update arithmetic and anomaly distinctions; cyclic precedence graph; 2PL guarantees versus deadlocks; wait-for graph and prevention; OCC versus timestamp ordering; MVCC/isolation caveats; and transaction control/savepoint/autocommit behaviour.
- Verified all four sourced exercises against the official June 2026 MCS-207 PDF and exact question parts: `dbms-u10-pyq-2026-jun-q3c` → Q3(c) on transaction properties/concurrent execution; `dbms-u10-pyq-2026-jun-q4a` → Q4(a) on serial versus serializable schedules, precedence analysis and locks; `dbms-u10-pyq-2026-jun-q4c` → Q4(c) on optimistic concurrency control; and `dbms-u10-pyq-2026-jun-q5a` → Q5(a) on wound-wait deadlock prevention. The paraphrased examples remain within the cited topics; source marks and programme metadata remain provenance, not a claim of identical marking.
- Learner-facing Unit 10 lessons and question text were checked for institution/source-syllabus identity leakage. No such leakage was found in the reviewed material.
- Review boundary: all seven Unit 10 lessons and all 12 worked answers were reviewed, and all four sourced question parts were checked against the official PDF. This does not certify Unit 10 assessment marking, PostgreSQL runtime execution, browser/accessibility/responsive audits, or the remaining units and global course gates. No learner-facing content or application code was changed in this audit slice.
- Next bounded work: independently audit Unit 11 lessons and worked answers, with special attention to recovery/logging, checkpoints, undo/redo and crash-recovery examples. Keep the frozen DBMS acceptance criteria unchanged; DSA and Statistical Techniques remain frozen.

### Independent lesson and worked-answer audit — Units 11–13
- Audit baseline: main SHA `872613e2d286783f8e2944dbc6c55017a11be328`, following the verified merge of PR #231. The live open-PR query returned zero open PRs before this audit batch. Units 11, 12 and 13 each contain four published lessons. The question bank contains 11 Unit 11 items (eight curriculum-practice plus three current-code-derived), eight Unit 12 curriculum-practice items, and eight Unit 13 curriculum-practice items.
- **Unit 11 — recovery and security:** reviewed all four lessons and all 11 worked answers. Rechecked failure classification, atomicity/durability, WAL page-flush and commit-flush ordering, pageLSN use, undo/redo decisions, ARIES analysis/redo/undo phases, compensation log record restartability, fuzzy versus quiescent checkpoints, steal/no-steal and force/no-force implications, backup/log continuity, RPO/RTO, least privilege, role-based access, audit-log separation, and security-versus-integrity distinctions. Re-derived the T1/T2 recovery example and confirmed that steal implies possible undo while no-force implies possible redo. No confirmed recovery or answer-key error was found.
- Verified the three Unit 11 sourced items against the official June 2026 MCS-207 PDF and exact parts: `dbms-u11-pyq-2026-jun-q4b` maps to Q4(b), log-based recovery; `dbms-u11-pyq-2026-jun-q5b` maps to Q5(b), checkpoints; and `dbms-u11-pyq-2026-jun-q5c` maps to Q5(c), database security and integrity. The official PDF identifies the examination programme as PGDCA-NEW/MSCDSA; that context is retained in provenance and is not represented as a BCA_NEW sitting. Source: https://www.ignou.ac.in/viewFile/ldd/qpjune2026/MCS-207.pdf (Q4(b), Q5(b), Q5(c), printed pages 4–5).
- Unit 11 coverage gap found and remediated in this PR: the syllabus map includes SQL support for recovery and security, while the lesson discussed privileges conceptually but did not show the SQL mechanisms or distinguish transaction rollback from crash/media recovery. Added a focused section with role/GRANT/REVOKE examples, transaction/savepoint controls, and an explicit boundary that backup/restore and checkpoint operations are DBMS-specific rather than one portable core-SQL command set. This closes the identified teaching gap without claiming SQL transaction control replaces WAL or tested backup recovery.
- **Unit 12 — query evaluation:** reviewed all four lessons and all eight worked answers. Re-derived full-scan cost (1,200 page reads), external merge sort (900 pages, 90 buffers: 10 initial runs, one merge pass, 3,600 I/Os), page nested-loop orientations (20,500 versus 20,040 I/Os), block nested-loop orientations (3,400 versus 3,120 I/Os), and NDV equality estimate (100,000/500 = 200 rows). Checked tuple/page/block nested-loop formulas, sort merge and hash join assumptions, selection and projection pushdown, SQL bag/NULL/outer-join caveats, skew/correlation/statistics, estimated-versus-actual plan evidence, and normal versus materialized view freshness. No confirmed conceptual, arithmetic or answer-key defect found.
- Unit 12 currently has no PYQ-derived question in its question bank. The eight published items are labelled curriculum-practice and make no unsupported source-provenance claim. This audit does not certify Unit 12 assessment marking or PostgreSQL execution.
- **Unit 13 — object-oriented and object-relational databases:** reviewed all four lessons and all eight worked answers. Checked OODBMS motivation and limitations, object identity versus value equality and relational keys, object graphs and shared references, ODL schema/extent/key semantics, OML lifecycle role, OQL navigation and result types, structured/collection types, inheritance/substitutability, references and deletion policy, and OODBMS-versus-ORDBMS selection against query, BI, integration, portability and operational requirements. No confirmed conceptual or answer-key defect found.
- Removed a duplicated OQL worked example that repeated the same query and explanation twice in the object-model lesson. This is an editorial correction; the query semantics and curriculum scope are unchanged.
- Unit 13 currently has no PYQ-derived question in its question bank. The eight published items are labelled curriculum-practice and make no unsupported source-provenance claim. The broad June 2026 Q1(b) wording about conceptual and object-based models was not automatically relabelled as an OODBMS question because that mapping is ambiguous without a precise topic interpretation. No PYQ provenance was invented.
- Learner-facing Units 11–13 lesson and question text was checked for institution/source-syllabus identity leakage; no such leakage was found in the reviewed material. No unit scope, mock-exam mode or mastery tracking was added.
- Review boundary: all 12 published lessons and all 27 worked answers across Units 11–13 were reviewed. The three Unit 11 sourced parts were checked against the official PDF. This does not certify unit/block assessment marking, PostgreSQL runtime execution, browser/accessibility/responsive audits, or the remaining units and global course gates. The PR changes only the Unit 11 security lesson, a duplicated Unit 13 lesson block, and this progress ledger.
- Next bounded work: independently audit Units 14–16, then reconcile all 16 unit reviews against the frozen acceptance criteria and run the remaining global gates. Keep DSA and Statistical Techniques frozen.



### Independent lesson and worked-answer audit — Units 14–16
- Audit baseline: verified main SHA `9dd9c48f6affa1ca0d21de95e0b29019db7c90c7`, after PR #233 merged. Units 14–16 were inspected against the live syllabus map, lesson files, manifest and unit question-bank entries. Unit 14 has five lessons; Unit 15 has four; Unit 16 has six. Each unit has eight curriculum-practice questions; sourced exercises are present in Units 14, 15 and 16.
- **Unit 14 — data warehousing and data mining:** reviewed the five lessons and the eight worked answers. Checked the four warehouse properties; OLTP/OLAP workload distinction; ODS/data mart/enterprise warehouse; ETL staging, source identity, idempotency, watermarks and reconciliation; fact grain, dimensions and measure additivity; star/snowflake/constellation schemas; OLAP roll-up/drill-down/slice/dice/pivot; KNN distance and scaling; decision-tree entropy/information gain; K-means assignment/centroid update; association-rule support, confidence and lift. Re-derived the published examples: KNN distances √5, √2, √2, √8 and Red majority for k=3; entropy gain approximately 0.420 bits; K-means centroids 1.5 and 8.5; Tea→Biscuits support 20%, confidence 50%, lift about 1.67. No confirmed conceptual or arithmetic error found in the reviewed material.
- Verified Unit 14 source metadata and exact question parts recorded in the question bank: December 2024 MCS-207 Q5(b) and Q5(d); June 2025 MCS-207 Q5(c) and Q5(d); June 2026 MCS-207 Q5(d). The entries retain official URLs, source IDs, programme context and marks as provenance. No unsupported PYQ claim was found in the eight curriculum-practice items.
- **Unit 15 — NoSQL databases:** reviewed the four lessons and eight worked-answer entries. Checked the four model families (key-value, document, wide-column/column-family and graph); CAP terminology under partition; schema-on-read/write; aggregate boundaries and embed/reference choices; CAS/versioned updates; compound-index costs; migration/versioning; partition-key design, hot keys and unbounded partitions; graph traversal/path semantics; replication versus sharding; consistency labels and workload-led relational-versus-NoSQL selection. The examples consistently avoid treating NoSQL as one product or one consistency contract. No confirmed conceptual or answer-key defect found in the reviewed content.
- **Unit 16 — emerging database models:** reviewed six lessons and eight worked-answer entries. Checked distributed architectures and transparency; horizontal/vertical fragmentation, completeness/disjointness and reconstruction; synchronous/asynchronous replication and lag; semijoin transfer reduction; ECA trigger conditions, trigger granularity, transaction side effects and outbox pattern; XML well-formedness versus XSD/business validation, namespace identity, XPath/XQuery and XXE mitigation; blockchain hash-link versus consensus/finality claims; multimedia payload/metadata separation, object-storage reconciliation and browser/API/database security boundaries. Re-derived the five-row horizontal fragmentation example and the two-second replica lag example. No confirmed conceptual or arithmetic error found in the reviewed material.
- **Scope/provenance reconciliation item:** Unit 16 includes a sourced GIS/spatial-database question (December 2024 MCS-207 Q5(c)), while the current Unit 16 syllabus map and six published lessons do not list GIS/spatial databases as a planned topic. The source mapping is recorded, but this question-to-unit alignment is not silently treated as proof of syllabus coverage. Resolve it during the final question-to-syllabus reconciliation: either document a defensible mapping to an existing approved topic or move/remove the item only with source and scope evidence. Do not expand Unit 16 curriculum by assumption.
- Learner-facing Units 14–16 were checked for institution/source-syllabus identity leakage in the reviewed lesson/question material; no such leakage was found. Unit 14 and Unit 16 include sourced questions whose provenance metadata correctly retains the source programme context. No mock-exam mode or mastery tracking was added.
- Review boundary: this is a content and worked-answer audit, not a certification of unit assessment marking, practical runtime, full accessibility conformance, responsive behaviour, route/link integrity or global course acceptance. The audit found no confirmed lesson/answer defect requiring a learner-facing content edit. No lesson or question-bank content was changed in this batch.
- Next bounded work: perform final all-course acceptance reconciliation, resolve the Unit 16 GIS mapping, then execute the remaining global regression, route/link, responsive/accessibility, mathematical and PostgreSQL practical gates. Keep DSA and Statistical Techniques frozen.
