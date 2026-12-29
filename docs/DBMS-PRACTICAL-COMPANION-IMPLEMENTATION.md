# DBMS Practical Companion — Implementation Record

**Milestone:** Ten-session DBMS-only practical companion  
**Branch:** `feat/dbms-practical-companion`  
**Base:** `3881315221e7dfff768cfc7677757402a9c675ec`  
**Status:** Merged and validated on 30 December 2026. Ten-session content, learner-facing route, static regression coverage, PostgreSQL 16 execution and responsive browser validation are complete.

## Scope

The companion contains only the ten DBMS practical sessions defined by the course blueprint. It does not include the separate C++ practical component. Learner-facing content is institution-neutral.

The canonical executable dialect is PostgreSQL 16. This is a declared implementation target, not a claim that the SQL runs unchanged on Oracle, MySQL, SQL Server or MS Access. A disposable local database is required; exercises must never target production data.

## Session inventory

1. Schema, table creation, data types and constraints.
2. INSERT, UPDATE, DELETE and SELECT with safe mutation practices.
3. Primary/foreign keys, many-to-many relations and referential actions.
4. Filtering, sorting, aggregation, GROUP BY, HAVING and NULL.
5. Inner, outer, self and equi joins.
6. Nested, scalar, EXISTS and correlated subqueries.
7. Views, indexes, statistics and EXPLAIN plans.
8. ER-to-relational mapping, associative relations and normalization checks.
9. PL/pgSQL functions, triggers, audit behaviour and cursor trade-offs.
10. Transactions, guarded transfers, isolation observations and recovery boundaries.

Each session record includes objectives, prerequisites, setup SQL, tasks, solution SQL, expected results, common failures, verification steps and a short assessment prompt. All ten are labelled original curriculum practice.

## Safety and correctness decisions

- Lab 2 explicitly requires previewing mutation predicates and encourages transaction rollback during practice.
- Lab 3 makes delete actions visible and tests parent/child effects.
- Lab 5 warns that filtering the nullable side of an outer join in WHERE can remove unmatched rows.
- Lab 6 highlights NOT IN and NULL's three-valued logic.
- Lab 7 explains that an index is not guaranteed to be selected and that EXPLAIN ANALYZE executes the statement.
- Lab 9 makes trigger audit writes transactional with the base update.
- Lab 10 uses a PostgreSQL function that locks both account rows in stable key order, checks both accounts and available funds before changing either balance, and raises an exception on invalid transfers. A failed call must be rolled back.

## Validation

- Added `apps/web/lib/dbms-practicals.test.ts` to validate ten unique ordered sessions, required instructional fields, topic coverage, institution-neutrality and guarded transfer logic.
- The content JSON was parsed after creation and contains ten sessions with unique IDs.
- Exact-head CI run #682 passed the static DBMS practical tests, lint, typecheck, unit tests and production build.
- Added `.github/workflows/dbms-practicals.yml` with a disposable PostgreSQL 16 service. It executes all setup/solution SQL in sequence and runs `scripts/dbms-practicals/assertions.sql` to verify row counts, trigger auditing, balance conservation and failed-transfer atomicity.
- Exact-head PostgreSQL 16 workflow run #9 passed: all ten sessions' setup and solution SQL executed in sequence, and runtime assertions passed for row counts, trigger auditing, balance conservation and failed-transfer atomicity.
- Added `/courses/dbms/practicals` with all ten sessions, preparation/solution SQL, expected results, failure modes and verification steps.
- Added a course landing-page link to the practical companion.
- Sessions run in order against one disposable database; reset before replaying the sequence.
- The full Playwright browser suite passed, including the 390px practical-route overflow assertion. The initial 427px overflow was fixed with scoped layout containment and SQL-block scrolling; the test was not weakened.

## Publication gate

Publication gates were met before merge:
1. Static content tests passed on exact PR head `7c10086a39281996e73243b1763b6e4f4458bfdf`;
2. PostgreSQL 16 execution and runtime assertions passed on the exact PR head;
3. The learner-facing route and session index are integrated;
4. Responsive and browser E2E tests passed; and
5. The progress ledger records the exact validated head and merge SHA.


## Merge record

- PR #167: merged by squash on 30 December 2026.
- Validated PR head: `7c10086a39281996e73243b1763b6e4f4458bfdf`.
- Merge SHA: `73fc0a519e0b8904ab9fd9bb1839cc005dda7243`.
- CI run #682 (`52616425615`): success.
- PostgreSQL 16 run #9 (`52616425989`): success.
- Browser validation includes the mobile overflow regression at 390px. Initial failure at 427px was corrected in page layout/CSS; the test assertion was retained.
