# DBMS Full Practice Paper 1 — Implementation Record

## Status
Implemented on branch `feat/dbms-full-practice-paper-01`; exact-head CI and merge are pending. This is the first of three separately reviewable full-paper milestones.

## Assessment contract
- Original curriculum-practice paper; not an authentic past paper and no PYQ provenance is claimed.
- 180 minutes, 100 marks.
- Q1 is compulsory and contains eight 5-mark parts (40 marks).
- Candidates attempt any three of Q2–Q5; each optional question contains four 5-mark parts (20 marks).
- Twenty-four sub-questions have worked answers and explicit marking points.
- Overall marking guidance covers equivalent SQL/relational algebra, method marks, diagram criteria and the optional-question selection rule.
- Responses are held in page memory only. The timer is local; no answer persistence or readiness score is implemented.

## Coverage
- Q1: three-schema architecture/data independence, relational keys/integrity, ER modelling, relational algebra, SQL grouping/NULL, FDs/normalisation, ACID/serializability, WAL/indexing.
- Q2: closures/candidate keys, 2NF decomposition/anomalies, lossless join/dependency preservation, BCNF.
- Q3: relational algebra, outer joins/aggregation, correlated subqueries, NULL/WHERE/HAVING.
- Q4: conflict serializability, strict 2PL/deadlocks, MVCC/write skew, ACID.
- Q5: WAL/recovery, page-I/O query cost and index selection, distributed fragmentation/replication trade-offs, database-model selection.

## Validation added
- Vitest asserts the 180-minute/100-mark format, compulsory/optional question weights, all 24 worked-answer/marking records, practice-only provenance and coverage domains.
- Playwright asserts catalogue-to-paper navigation, compulsory Q1, exactly three optional selections, submission/solution reveal and mobile overflow.
- Learner-facing content is institution-neutral.
- Candidate-key worked solution in Q2(a) was independently recalculated: candidate keys are A, E, BC and BD.

## Remaining full-paper work
- Papers 2 and 3 must be separately authored and reviewed with comparable depth.
- Do not describe this single-paper milestone as completion of the three-paper requirement.
