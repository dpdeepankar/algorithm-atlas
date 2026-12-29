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
