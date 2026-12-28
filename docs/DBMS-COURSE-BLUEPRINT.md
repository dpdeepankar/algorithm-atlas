# Database Systems Course Blueprint

**Status:** Foundation and curriculum design  
**Target course:** MCS-207 Database Management Systems, BCA_NEW, Semester III  
**Credits:** 4  
**Syllabus baseline:** Official BCA_NEW Programme Guide, July 2024  
**Design objective:** Prepare a learner to understand every prescribed unit, solve unseen syllabus-aligned problems, write structured examination answers and practise SQL/design tasks. An 80–90% score is an aspirational outcome target, never a guarantee.

## 1. Scope and examination contract

MCS-207 is a four-credit theory course. The official guide describes 16 units in four blocks and lists outcomes covering DBMS/data models, ER and relational design, relational algebra and static/dynamic SQL, normalization, transactions, recovery, concurrency and security.

The official MCS-207 papers from June 2024 onward use a 3-hour, 100-mark format. Question 1 is compulsory for 40 marks; candidates attempt any three questions from Questions 2–5. The paper header records 70% weightage. The BCA_NEW programme guide separately specifies 30% continuous assessment and 70% term-end examination for MCS-207. The course must prepare for both components.

The earlier MCS-023 papers use a predecessor BCA Revised/MCA Revised syllabus and a different paper pattern. They are valuable historical question-pattern evidence, but every old question must be mapped to current MCS-207 outcomes before inclusion in the core bank.

BCSL-135 is a separate two-credit lab with ten DBMS sessions and ten C++ sessions. This theory course may include SQL practice and a DBMS-only practice track, but it must not claim to replace the C++ portion of BCSL-135.

## 2. Curriculum shape

Preserve all 16 official unit titles and four blocks. Use approximately 77 focused lessons:

| Block | Units | Lessons planned | Teaching focus |
|---|---:|---:|---|
| 1. Introduction to DBMS | 1–4 | 20 | Architecture, relational model, relational algebra, ER/EER, storage and indexes |
| 2. Normalisation and Database Queries | 5–9 | 23 | FDs, keys, normalization, SQL, complex queries and procedural SQL |
| 3. Transactions, Recovery and Security | 10–12 | 15 | ACID, concurrency, recovery, security, query evaluation and optimization |
| 4. Advanced Database Models | 13–16 | 19 | Object-oriented, warehousing/mining, NoSQL and emerging models |

The unit-level lesson names and prescribed topic coverage are maintained in `content/courses/dbms/syllabus-map.json`. Lesson counts are planning estimates; split or combine lessons only when this improves learning without weakening syllabus coverage.

## 3. Lesson contract

Every published lesson must include:

1. A concrete motivation and a beginner-friendly mental model.
2. Formal definitions and notation matching the course material.
3. A diagram, schema, table, schedule or trace when the concept is visual or procedural.
4. At least two complete worked examples, including intermediate reasoning.
5. A step-by-step method that can be reused on unseen questions.
6. Assumptions, limitations and common misconceptions.
7. Exam answer framing for 2/5/8/10-mark variants where appropriate.
8. Independent practice with fully worked answers.
9. Links to mapped PYQ-derived practice, preserving paper/session/question provenance.
10. A concise revision summary.

SQL lessons must execute examples against deterministic test fixtures. FD/normalization examples must verify candidate keys, normal forms and decomposition properties. Transaction lessons must show schedules and precedence-graph reasoning. Query-cost lessons must state the cost model and assumptions.

## 4. PYQ corpus and provenance

The official paper catalogue contains 21 verified official PDFs from June 2016 through June 2026. The primary rolling analysis window begins December 2016; June 2016 is retained as historical context. The catalogue preserves:
- paper code (MCS-023 or MCS-207),
- exam session and, where different, the printed exam date,
- programme context,
- syllabus era,
- official PDF URL,
- verification notes.

MCS-023 and MCS-207 must never be treated as interchangeable syllabi. The current core bank should prioritise MCS-207 papers and use MCS-023 questions only where a current-unit mapping is explicit. Unit 16 includes distributed databases, fragmentation, replication, distributed query processing, active databases, XML, blockchain, multimedia and web applications, as detailed in the official 2024 eGyanKosh unit material.

Learner-facing questions must be paraphrased and should change scenario details or values. Do not copy long passages from the question papers. Each derived item must retain one or more exact source references, including paper ID and question number. A source reference is not enough on its own: the question must be inspected and its syllabus mapping validated.

## 5. PYQ-led teaching priorities

The initial qualitative analysis identifies the following high-yield areas:
- ER/EER modelling and conversion into relations.
- Functional dependencies, candidate-key derivation, anomalies, 2NF/3NF/BCNF and decomposition.
- Relational model, integrity constraints and relational algebra.
- SQL from relational schemas, including joins, grouping, subqueries and views.
- Transactions, ACID, schedules, serializability, locks, 2PL and deadlocks.
- File organization, indexes and tree-based indexing.
- Recovery using logs, undo/redo and checkpoints.
- DBMS architecture and data independence.
- Query evaluation and optimization.
- Current advanced-model topics: object-oriented databases, warehousing, mining, NoSQL and emerging models.

Priority bands are qualitative, not statistical estimates. They must not be turned into recurrence percentages until every question in the corpus has been indexed and deduplicated.

## 6. Practice and assessment design

Planned minimums:
- Every official unit has a unit assessment.
- At least eight curated questions per unit, with worked solutions and difficulty labels.
- Every verified PYQ question is indexed, even when its concept is legacy-only or extension.
- Four block-level cumulative assessments.
- Three full-length 100-mark timed practice papers following the current MCS-207 structure.
- A revision/reference guide for SQL, ER/EER notation, relational algebra, normalization, transaction protocols and recovery.
- Assignment support and a separate viva preparation pack for the DBMS portion of BCSL-135.

The question bank should distinguish:
- `current-pyq-derived`: paraphrased from an MCS-207 paper and mapped to the current syllabus;
- `legacy-pyq-derived`: paraphrased from MCS-023 and explicitly mapped to a current unit;
- `curriculum-practice`: original question written to cover a prescribed topic;
- `legacy-extension`: historical topic not explicitly in current MCS-207 units.

Do not present curriculum-practice or legacy-extension items as PYQs.

## 7. DBMS practical companion

Keep the ten DBMS lab sessions of BCSL-135 distinct from the ten C++ sessions. Proposed DBMS-only practice:
1. Create schemas and tables; define data types and constraints.
2. Insert, update, delete and retrieve records.
3. Apply primary/foreign keys and integrity constraints.
4. Filtering, ordering, aggregates, GROUP BY and HAVING.
5. Inner, outer, self and equi joins.
6. Nested and correlated subqueries.
7. Views, indexes and query plans.
8. Translate ER diagrams into normalized schemas.
9. Stored procedures, cursors and triggers where supported by the selected engine.
10. Transactions, rollback, commit, isolation and recovery demonstrations.

Use one canonical SQL dialect for executable labs and document differences from other SQL implementations. Do not claim full compatibility with MS Access/Oracle/MySQL unless the examples have been tested there.

## 8. Quality gates before course completion

- 16/16 official units and every listed topic mapped to at least one published lesson.
- 100% of PYQ-derived questions linked to a verified source and exact question reference.
- No question marked PYQ-derived without a provenance record.
- All SQL examples run against tests; all expected outputs asserted.
- Normalization worked answers independently checked for keys, dependencies, lossless join and dependency preservation.
- ER diagrams and relational mappings checked for cardinality, key and participation consistency.
- Transaction schedule answers checked against the stated serializability model.
- Query-cost answers state the assumptions and use consistent cost calculations.
- All 16 unit assessments, four cumulative assessments and three current-format timed papers pass validation.
- Browser E2E, responsive, accessibility, route/link, math rendering and content integrity audits pass.
- No evidence-based mastery/readiness score is required; completion is demonstrated by content and assessment coverage, not a dubious precision score.

## 9. Implementation sequence

1. Foundation: official syllabus map, source catalogue, PYQ topic analysis and course blueprint.
2. Block 1: units 1–4 lessons and question bank.
3. Block 2: units 5–9 lessons, SQL execution harness and question bank.
4. Block 3: units 10–12 lessons, schedule/recovery walkthroughs and question bank.
5. Block 4: units 13–16 lessons and question bank.
6. Assessment and DBMS lab companion.
7. Final quality audit and course publication.

Do not create lesson stubs ahead of their actual content. Each implementation milestone must deliver complete lessons and aligned practice together.
