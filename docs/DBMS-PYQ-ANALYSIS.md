# MCS-207 Database Management Systems: PYQ Analysis

**Analysis cutoff:** 28 December 2026  
**Primary course:** MCS-207, BCA_NEW, Semester III  
**Corpus:** 21 official PDFs, June 2016–June 2026  
**Primary ten-year window:** December 2016–June 2026; June 2016 retained as historical context.

## 1. The code transition matters

The older BCA Revised/MCA Revised papers use **MCS-023: Introduction to Database Management Systems**. The BCA_NEW July 2024 programme guide specifies **MCS-207: Database Management Systems** as a four-credit Semester III theory course.

MCS-023 is a predecessor-code paper set, not an exact proxy for the current 16-unit MCS-207 syllabus. The current paper set includes MCS-207 from June 2024 onward. The June 2024 MCS-207 paper is a PGDCA-NEW sitting; BCA_NEW began from July 2024. December 2024 onward includes the MCS-207 code in the new course era. Programme context is preserved in the source catalogue.

A notable archive irregularity: the PDF stored under the December 2020 archive path is headed **February 2021**. The catalogue preserves both labels rather than silently changing the sitting date.

## 2. Current examination structure

The official MCS-207 papers reviewed from June 2024 through June 2026 specify:
- 3 hours;
- 100 maximum marks;
- Question 1 compulsory for 40 marks;
- attempt any three questions from Questions 2–5;
- 70% weightage in the paper header.

The BCA_NEW Programme Guide separately gives MCS-207 continuous assessment 30% and TEE 70%. Course preparation therefore needs both assignment support and TEE preparation.

Older MCS-023 papers generally use 100 marks, 3 hours, Question 1 compulsory and any three remaining questions, with 75% weightage. Do not assume the old paper weightage applies to MCS-207.

## 3. Recurring and high-value question families

The following bands are qualitative judgments based on direct inspection of the official paper corpus and mapping to the current syllabus. They are not counts or probabilities.

### Very high priority

**ER/EER modelling and conversion to relations (Unit 3, with Unit 2 support)**  
Scenario-driven questions ask learners to identify entities, attributes, relationships, cardinalities, keys and constraints; draw an ER diagram; then convert it to relations. The current MCS-207 papers in June 2024, December 2024 and June 2025 continue this pattern. Students need repeated scenario practice, not just memorized ER symbols.

**Functional dependencies, keys and normalization (Units 5–6)**  
The predecessor papers repeatedly ask for FD validation, attribute closure, candidate keys, anomalies, 2NF, 3NF, BCNF and decomposition. The current MCS-207 papers retain these topics, including 2NF decomposition, 3NF/BCNF, dependency-preserving decomposition and MVD/4NF. This cluster deserves the deepest worked-problem coverage.

**Relational model, integrity and relational algebra (Unit 2)**  
Question forms include key definitions, entity/referential/domain integrity, violation analysis, set operations, Cartesian product, selection, projection, joins and division. Teach both formal definitions and tuple-by-tuple worked outputs.

**SQL and relational queries (Units 7–9)**  
Questions repeatedly ask for SQL statements against given schemas, command explanations, aggregates and grouping, joins, views and nested queries. The learner must write queries from English requirements, not merely recognize syntax.

**Transactions and concurrency (Unit 10)**  
ACID, concurrent anomalies, serial versus serializable schedules, precedence graphs, locking, 2PL and deadlocks recur across the predecessor and current papers. The course must include schedule tracing and graph construction with intermediate reasoning.

### High priority

**File organization and indexing (Unit 4)**  
Papers ask learners to compare sequential, indexed and hashed file organizations, explain heap files and distinguish primary, clustering and secondary indexes. B-tree versus BST indexing is a recurring comparison. Use diagrams and operation/cost comparisons.

**Recovery and checkpoints (Unit 11)**  
Log-based recovery, backward/forward recovery, checkpoints and recovery with concurrent transactions recur. Every answer should show a small log and walk through undo/redo decisions.

**DBMS architecture and data independence (Unit 1)**  
Three-level architecture, physical DBMS components, database manager and logical/physical data independence recur. Diagram-based teaching is essential.

**Query processing and optimization (Unit 12)**  
Query-processing stages, query optimization and the role of relational algebra appear in the later predecessor/current papers. Cover expression transformation, cost measures, statistics and plan choice.

**Advanced models (Units 13–16)**  
The current paper era explicitly tests object-oriented models, data warehousing, ETL, star schema, data mining, NoSQL/document databases and emerging data types. This is not optional enrichment: these are prescribed current units and must be taught.

**Current-paper extension that must be covered**

**Distributed database fragmentation and replication (Unit 16 extension)**  
The December 2025 MCS-207 paper explicitly asks for a short note on data fragmentation and replication in distributed databases. These are not named as separate units in the programme guide, so teach them as an exam-evidence extension within Unit 16 while preserving the full prescribed emerging-model coverage.

### Medium priority but mandatory

**Higher normal forms (Unit 6)**  
MVD and 4NF are visible in current papers, but 5NF and join dependencies are less visible in the reviewed question examples. Cover the entire official unit even if fewer direct questions are located.

**Advanced SQL (Unit 9)**  
Cursors, triggers, stored procedures, embedded and dynamic SQL are prescribed. Teach to the level of the official unit and distinguish engine-specific syntax.

**Security and audit trails (Unit 11)**  
Security versus integrity, authorization and audit trails appear in the predecessor papers and remain explicit in the current unit. Include the security/integrity distinction and access-control examples.

## 4. Historical topics that must not distort the current course

Older MCS-023 papers frequently ask about distributed DBMS replication and fragmentation. The December 2025 MCS-207 paper also explicitly asks about data fragmentation and replication. These are not named as standalone units in the current MCS-207 syllabus, but should be taught as a Unit 16 exam-evidence extension. Do not let this extension displace prescribed coverage of object-oriented, warehousing/mining, NoSQL, multimedia, spatial, temporal and knowledge databases.

Do not assume every question in an MCS-023 paper maps to a current MCS-207 unit. Each bank item requires an explicit current-unit mapping or a legacy-extension tag.

## 5. Course design implications

1. Make Question 1 compulsory-question breadth a design constraint. A learner must have revision-ready coverage across all 16 units.
2. Give normalization, ER design, relational algebra/SQL and transaction schedules multiple complete worked examples.
3. Build answer-writing templates for short definitions, comparisons, diagrams, worked numerical/relational problems and long structured answers.
4. Provide a SQL execution environment with deterministic schemas and test data.
5. Make every PYQ-derived question paraphrased, provenance-linked and checked against the official PDF.
6. Build current-format timed papers using the MCS-207 40-mark compulsory Question 1 plus three of Questions 2–5 structure.
7. Keep assignment preparation and BCSL-135 DBMS viva/lab preparation as companion material; do not conflate these with the theory syllabus.

## 6. Source catalogue and limitations

The machine-readable source inventory is `content/courses/dbms/pyq-sources.json`. It records all 21 official PDFs, paper codes, programme context, archive sessions, printed exam dates where different, and verification notes.

The topic map is `content/courses/dbms/pyq-topic-map.json`. Its priority labels are qualitative. Before publishing exact topic-frequency charts, index every question and sub-question from all PDFs, resolve duplicate questions and mark each mapping as current-syllabus, legacy-mappable or legacy-extension. No frequency percentage should be inferred from this preliminary qualitative review.
