# Unit 11 Implementation Record: Database Recovery and Security

**Status:** Implementation candidate; exact-head CI pending.  
**Branch:** feat/dbms-unit-11-recovery-security  
**Base main SHA:** 97bed62c2df30af6aea03bbb38f25da971ed2947

## Scope
Four lessons at sequences 51–54:
1. Failure models, atomicity, durability, WAL and recovery objectives.
2. Log-based undo/redo, concurrent transaction recovery, ARIES phases and CLRs.
3. Checkpoints, buffer management, steal/no-force, backup chains and media recovery.
4. Database security layers, authentication, authorization, least privilege, audit trails and integrity.

Eight original curriculum-practice questions include worked answer summaries, at least six solution steps and remediation. They carry empty sourceRefs and do not claim past-paper provenance.

## Correctness boundaries
The content distinguishes transaction/system/media failures; log durability from data-page flushing; undo from redo; fuzzy checkpoints from backups; crash recovery from media recovery; RPO from RTO; authentication from authorization; and security controls from integrity constraints. Product-specific behaviour is identified as such rather than presented as universal SQL semantics.

## Validation
Regression tests cover publication, lesson order, prerequisites, required topics, complete question structure and learner-facing institution-neutrality. Required PR-head gates: lint, typecheck, unit tests, production build and Playwright E2E.

## Scope boundary
DBMS Unit 11 only. DSA, Statistical Techniques, C++ practical and unrelated product scope remain frozen.
