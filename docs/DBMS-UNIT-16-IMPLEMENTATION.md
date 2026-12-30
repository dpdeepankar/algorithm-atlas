# DBMS Unit 16 Implementation Record

## Scope and lesson map

Unit 16 completes the emerging database models block with six substantial lessons at stable sequences 72–77:

1. **Distributed Databases: Architecture, Sites and Transparency** — DDBMS purpose, client-server and peer-to-peer architectures, federated and homogeneous/heterogeneous systems, global/local schemas, transparency, autonomy, distributed transactions and network failure.
2. **Fragmentation, Replication and Distributed Query Processing** — horizontal, vertical and hybrid fragmentation; completeness, reconstruction and disjointness; full/partial and primary/multi-primary replication; synchronous/asynchronous lag; query decomposition, semijoin and communication-aware cost.
3. **Active Databases: Event-Condition-Action Rules and Triggers** — ECA rules, trigger timing/granularity, transition validation, recursion, transaction effects and transactional outbox.
4. **XML Data Representation and Database Integration** — XML tree structure, well-formedness versus validity, namespaces, XSD, XPath, XQuery, storage choices and XXE-safe parsing.
5. **Blockchain Databases: Blocks, Transactions, Integrity and Limitations** — hash-linked blocks, consensus, permissioned/permissionless governance, smart contracts, finality, privacy and limitations.
6. **Multimedia Databases and Database-Backed Web Applications** — media payload/metadata separation, object storage, metadata and similarity indexes, media integrity, browser/API/database architecture, authorisation, parameterised queries and reconciliation.

The lessons preserve the official eight-topic scope, including distributed DBMS architecture, fragmentation, replication, distributed query processing, active databases, XML, blockchain, multimedia and web-application databases.

## Practice and provenance

Eight original curriculum-practice questions cover:
- distributed architecture and transparency;
- horizontal fragmentation and reconstruction;
- vertical fragmentation and reconstruction;
- replication strategy and replica lag;
- distributed query processing and semijoin;
- ECA rules and triggers;
- XML validation, namespaces and secure parsing;
- blockchain, multimedia and web application architecture.

Each question has a worked answer, at least six explicit solution steps and remediation. Every item uses origin `curriculum-practice` and an empty `sourceRefs` array. No PYQ provenance is claimed.

## Validation design

The dedicated Unit 16 Vitest suite checks:
- six published lesson records at sequences 72–77;
- unique stable lesson IDs and sequential prerequisite chaining from Unit 15;
- 16 registered modules and 77 published lessons;
- all required Unit 16 topic families;
- eight unique complete worked questions;
- learner-facing institution-neutrality.

Historical DBMS inventory assertions in Unit 1 and Units 6–15 are updated to 16 modules and 77 published lessons. Exact-head CI must pass lint, typecheck, unit tests, production build and Playwright browser E2E before merge.

## Design cautions

- Distributed transaction examples distinguish atomic coordination from availability; two-phase commit may block.
- Fragmentation properties are stated with their assumptions; vertical reconstruction retains a common key.
- Replication guarantees are product/configuration-specific; asynchronous replicas may be stale.
- Semijoin is presented as a cost-based optimisation, not a universal win.
- Trigger examples avoid unreliable external side effects inside database transactions.
- XML security covers external-entity and resource-exhaustion risks.
- Blockchain is not presented as a general-purpose replacement for transactional databases.
- Media metadata and payload storage require explicit cross-system lifecycle and reconciliation.
- Web applications treat browsers as untrusted and enforce server-side authentication and object-level authorisation.

## Boundaries

Only DBMS Unit 16 is in scope. DSA and Statistical Techniques remain frozen. No C++ practical material or unrelated product areas are changed.


## Current-code practice batch

Four paraphrased, independently solved exercises are added from current-code MCS-207 papers. The source paper programme context is preserved as PGDCA-NEW; none is represented as a BCA_NEW examination sitting. Printed source marks are provenance only.

- December 2024 Q5(c): geographic information systems, spatial predicates, coordinate reference systems and spatial indexing.
- June 2025 Q5(a): multimedia database design, payload/metadata separation, retrieval, integrity and lifecycle.
- June 2025 Q5(b): knowledge databases, semantic relationships, inference, validation and provenance.
- December 2025 Q5(d): distributed fragmentation and replication, reconstruction, consistency and failure handling.

Unit 16 now contains eight original curriculum-practice questions plus four sourced exercises (12 total). The four sourced items each include a changed scenario, worked solution, remediation and exact source ID, paper code, session, question part, source marks, programme context and official PDF URL. The course inventory becomes 128 original plus 34 current-code-derived = 162 questions.
