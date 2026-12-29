# Unit 9 Implementation Record: Advanced SQL

**Status:** Complete implementation candidate; exact-head CI pending.  
**Branch:** feat/dbms-unit-09-advanced-sql  
**Base main SHA:** ac76ec9dc36ae72cf1a9467e089c02c046411f8a

## Scope delivered
- Assertions, cross-row invariants, declarative constraints, advanced views, updatability, CHECK OPTION and materialized-view trade-offs.
- Cursor lifecycle, implicit/explicit cursors, exception-safe cleanup and set-based alternatives.
- Stored procedures, trigger timing/granularity, audit semantics, recursion and transaction boundaries.
- Embedded SQL, host variables, prepared statements, parameter binding, safe dynamic SQL, identifier allow-lists and least privilege.

Four sequential lessons (40–43) and eight original curriculum-practice questions are integrated. Questions have worked solutions/remediation and explicitly claim no PYQ provenance.

## Validation
Unit 9 regression tests cover publication, routes, prerequisites, required topic coverage, eight complete questions and institution-neutrality. Required exact-head gates: lint, typecheck, unit tests, production build and Playwright E2E.

## Scope boundary
Only DBMS Unit 9 content, registry, question bank, tests and progress documentation. No DSA, Statistical Techniques, C++ practical or unrelated product changes.
