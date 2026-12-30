# Unit 10 Implementation Record: Transaction Management

**Status:** Implementation candidate; exact-head CI pending.  
**Branch:** feat/dbms-unit-10-transactions  
**Base main SHA:** 773bf875c5f567a98fc4c6a1f93c605c02edd723

## Scope
Seven lessons at sequences 44–50:
1. Transactions, states and ACID.
2. Concurrent schedules and transaction anomalies.
3. Serializability and precedence graphs.
4. Locks and two-phase locking.
5. Deadlocks: detection, prevention and recovery.
6. Optimistic concurrency control and timestamp ordering.
7. MVCC, isolation levels and SQL transaction control.

Eight original curriculum-practice questions include worked answer summaries, at least five solution steps and remediation. They carry empty sourceRefs and do not claim past-paper provenance.

## Quality and safety
The content distinguishes database-local ACID from distributed workflows; conflict serializability from recoverability; basic/strict/rigorous/conservative 2PL; deadlock detection/prevention; OCC from timestamp ordering; snapshot isolation from serializability; and SQL-standard isolation concepts from product-specific implementations.

Regression tests validate publication, lesson order, prerequisites, topic coverage, question completeness and institution-neutrality. Required PR-head gates: lint, typecheck, unit tests, production build and Playwright E2E.

## Scope boundary
DBMS Unit 10 only. No DSA, Statistical Techniques, C++ practical or unrelated product changes.


## Current-code MCS-207 practice addendum

Four paraphrased and independently solved exercises are added from the June 2026 MCS-207 paper, whose header identifies PGDCA-NEW / MSCDSA. These are same-code evidence mapped to the current Unit 10 outcomes, not a claim that the source sitting was a BCA_NEW examination.

- Q3(c), 4 source marks: transaction properties and concurrency.
- Q4(a), 8 source marks: serial versus serializable schedules, precedence graphs and locks.
- Q4(c), 4 source marks: optimistic concurrency control.
- Q5(a), 5 source marks: wound-wait deadlock prevention.

Each item retains the exact source part, source marks, programme context and official PDF URL. The learner prompt is paraphrased and the worked solution is independently authored; source marks are provenance only.

Unit 10 now has 12 questions: eight original curriculum-practice questions plus four sourced exercises. The course-wide bank now has 148 questions: 128 original and 20 current-code MCS-207-derived. The four new items are covered by Unit 10 provenance regression tests and the course-wide browser count assertion.
