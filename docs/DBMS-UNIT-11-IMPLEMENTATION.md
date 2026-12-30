# Unit 11 Implementation Record: Database Recovery and Security

**Status:** Four lessons and eight original practice questions already on main; three current-code-derived exercises added in this milestone.  
**Branch:** feat/dbms-current-pyq-unit11-recovery-security  
**Base main SHA:** b5ddb132b8598e26daa6b9ef0c5ecb3cd3f92f8f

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


## Current-code-derived practice addition

Three paraphrased, independently solved exercises were added from the June 2026 MCS-207 paper: Q4(b) (8 source marks, log-based recovery), Q5(b) (5 source marks, checkpoints), and Q5(c) (5 source marks, database security and integrity). Each item retains source ID `mcs207-2026-jun`, paper code, session, exact question part, programme context and official PDF URL. The source programme header is PGDCA-NEW / MSCDSA; this is same-code evidence mapped to current Unit 11 outcomes, not a claim that the source sitting was a BCA_NEW examination. Source marks are provenance only. Unit 11 now has 8 original plus 3 sourced questions.
