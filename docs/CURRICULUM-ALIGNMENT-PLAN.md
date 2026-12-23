# DSA Curriculum Alignment Plan

**Status:** All 64 DSA lessons and M26 independent algorithmic-pattern curriculum are merged on main. IGNOU BCA_NEW Semester 3 is tracked as a separate course in docs/IGNOU-BCA-NEW-ROADMAP.md; M27 is the first paired theory-and-lab implementation.  
**Scope:** DSA course lessons, prerequisites, assessments, and alignment with existing interactive labs  
**Decision rule:** A lab is not considered educationally complete until its prerequisite lessons are published and the lab is linked from those lessons.

## 1. Purpose

The IGNOU BCA_NEW MCS-208/MCSL-209 syllabus is a separate, parallel course track. Its 12 theory units and 20 practical sessions are tracked in content/courses/ignou-mcs-208/syllabus-map.json and lab-manifest.json, with delivery milestones M27–M36 in docs/IGNOU-BCA-NEW-ROADMAP.md. The existing DSA manifest remains the 64-lesson core curriculum; IGNOU-specific lessons are not mixed into its published lesson count. M27 ships Unit 1 and Unit 2 lessons with paired MCSL-209 complexity-analysis and array-memory practicals in one PR.

The repository's DSA manifest contains 64 stable lesson records across six modules. M23 published GR01–GR09 and M24 published GO01–GO09. M25 authors AD01–AD12 and changes their manifest status to published after all twelve MDX files were created. M25 is merged on main; all 64 authored MDX records are published.

This creates a content-to-interaction imbalance. This plan closes that gap by defining the teaching sequence and prerequisites before additional lab development.

This document records the approved curriculum and verified delivery state. Branch-local implementation is distinguished from merged main-branch state.

## 2. Learning outcomes

By completing the course, a learner should be able to:

1. Translate an informal requirement into a precise computational problem, including inputs, outputs, constraints, and edge cases.
2. Select an appropriate data structure and justify the choice against operation mix, memory, and scale.
3. Derive an algorithm rather than merely recognise or reproduce a known implementation.
4. Prove correctness using invariants, induction, exchange arguments, or other suitable proof techniques.
5. Derive time and space complexity, including worst-case, average-case, and amortized bounds where relevant.
6. Implement core structures and algorithms without relying on opaque library behaviour.
7. Identify failure modes, precondition violations, and adversarial inputs.
8. Compare alternative approaches and defend trade-offs in an engineering or interview setting.

## 3. Curriculum sequence

The six modules below are a learning sequence, not a rigid prerequisite chain. Individual lesson prerequisites are authoritative.

### Module 1 — Algorithmic Foundations

| ID | Lesson | Required outcome | Prerequisites |
|---|---|---|---|
| F01 | Modelling Computational Problems | Specify inputs, outputs, constraints, assumptions, and edge cases | None |
| F02 | Mathematical Foundations for DSA | Use sets, functions, relations, logarithms, summations, and basic proof language | F01 |
| F03 | Asymptotic Analysis | Explain and derive O, Ω, and Θ bounds | F02 |
| F04 | Time and Space Complexity | Analyse loops, nested loops, recursion, and auxiliary memory | F03 |
| F05 | Correctness, Preconditions, and Invariants | Formulate and prove loop invariants and postconditions | F01, F02 |
| F06 | Recursion and the Call Stack | Design recursive solutions with valid base and progress cases | F02, F05 |
| F07 | Recurrence Relations | Derive and solve recurrences using expansion, substitution, and the Master Theorem where applicable | F03, F06 |
| F08 | Searching Algorithms | Derive linear and binary search and state their preconditions | F03, F05 |
| F09 | Sorting Fundamentals | Explain comparison sorting, stability, in-place behaviour, and lower bounds | F03, F05 |
| F10 | Elementary Sorting Algorithms | Derive Bubble, Selection, and Insertion Sort | F04, F05, F09 |
| F11 | Divide and Conquer | Decompose problems and analyse recursive subproblems | F06, F07 |
| F12 | Efficient Comparison Sorting | Derive Merge Sort and Quick Sort, including partitioning and worst-case behaviour | F07, F09, F11 |

**Lab alignment:** M5 — sorting and searching visualisations.

### Module 2 — Linear Data Structures

| ID | Lesson | Required outcome | Prerequisites |
|---|---|---|---|
| DS01 | Memory Representation and References | Explain addresses, contiguous storage, references, and pointer-based links | F02, F03 |
| DS02 | Arrays | Derive indexed access, traversal, insertion, and deletion costs | DS01, F03 |
| DS03 | Dynamic Arrays | Explain capacity, resizing, and amortized append complexity | DS02, F04 |
| DS04 | Strings | Explain string representation, immutability trade-offs, and common operations | DS02 |
| DS05 | Linked Lists | Implement singly and doubly linked lists and analyse operation costs | DS01, F03 |
| DS06 | Stacks | Implement a stack and apply LIFO reasoning to parsing and call execution | DS02, F05 |
| DS07 | Queues, Circular Queues, and Deques | Implement FIFO and double-ended operations without confusing capacity and occupancy | DS02, DS03 |
| DS08 | Hashing Fundamentals | Explain hash functions, key distribution, and the role of load factor | DS02, F03 |
| DS09 | Collision Resolution | Implement chaining and open addressing; compare probing strategies | DS08 |
| DS10 | Hash Table Engineering | Explain resizing, tombstones, expected versus worst-case costs, and amortized behaviour | DS03, DS09 |

**Lab alignment:** M5.3 — naive substring-search visualisation reinforces DS04; M14 (hash tables) is merged and mapped to DS08–DS10.

### Module 3 — Trees and Hierarchical Structures

| ID | Lesson | Required outcome | Prerequisites |
|---|---|---|---|
| TR01 | Tree Fundamentals | Explain tree terminology, structural properties, and representations | DS01, F03 |
| TR02 | Binary Trees | Distinguish structural forms and derive height-related properties | TR01 |
| TR03 | Tree Traversals | Derive preorder, inorder, postorder, and level-order traversal | TR02, F06, DS06, DS07 |
| TR04 | Binary Search Trees | Implement search and insertion and prove the ordering invariant | TR02, TR03, F05 |
| TR05 | BST Deletion and Complexity | Implement deletion cases and analyse balanced versus degenerate shapes | TR04 |
| TR06 | Balanced Search Tree Fundamentals | Explain why height control is necessary and compare balancing strategies | TR05 |
| TR07 | AVL Trees | Explain balance factors and derive single and double rotations | TR06 |
| TR08 | Red-Black Trees | Explain colouring invariants and how they bound tree height | TR06 |
| TR09 | Binary Heaps | Derive complete-tree array indexing and the heap-order invariant | TR02, DS02 |
| TR10 | Heap Operations and Build-Heap | Derive sift-up, sift-down, extract-root, and linear-time bottom-up heap construction | TR09, F04 |
| TR11 | Priority Queues | Distinguish the abstract data type from heap-based and alternative implementations | TR09, TR10 |
| TR12 | Tries and Prefix Structures | Implement prefix lookup and analyse space and lookup trade-offs | DS04, TR01 |

**Lab alignment:** M6 — BST; M19 — TR09 heap structure and array-index explorer; M20 — TR10 heap operations and bottom-up build-heap; M21 — TR11 priority-queue workload using the existing M13 binary-heap lab.

### Module 4 — Graph Theory and Traversal

| ID | Lesson | Required outcome | Prerequisites |
|---|---|---|---|
| GR01 | Graph Fundamentals | Explain vertices, edges, degree, paths, cycles, and graph families | F01, F02 |
| GR02 | Graph Representations | Compare adjacency lists, matrices, and edge lists by operation and space cost | GR01, DS02 |
| GR03 | Traversal State and Invariants | Explain visited, frontier, discovery, and traversal correctness | GR02, DS06, DS07, F05 |
| GR04 | Breadth-First Search | Derive BFS and prove shortest-path distances in unweighted graphs | GR03 |
| GR05 | Depth-First Search | Derive iterative and recursive DFS and explain discovery/finish states | GR03, F06 |
| GR06 | Connectivity and Components | Find reachable sets and connected components | GR04, GR05 |
| GR07 | Cycle Detection | Detect cycles in directed and undirected graphs | GR05 |
| GR08 | Directed Acyclic Graphs | Explain DAG properties and dependency ordering | GR01, GR07 |
| GR09 | Topological Sorting | Derive Kahn's algorithm and DFS finishing-order method | GR05, GR08 |

**Lab alignment:** M7 — BFS/DFS; M12 — topological sorting. M23 publishes GR01–GR09 and aligns the existing M7 traversal labs to GR03–GR06; the existing M12 topological-sort lab is aligned to GR08–GR09. M23 adds lesson-to-lab links and regression coverage without duplicating existing graph labs.

### Module 5 — Graph Optimisation

| ID | Lesson | Required outcome | Prerequisites |
|---|---|---|---|
| GO01 | Weighted Graphs and Path Costs | Model weighted paths and distinguish path cost from hop count | GR02 |
| GO02 | Shortest-Path Foundations and Relaxation | Explain relaxation, path optimality, and predecessor reconstruction | GO01, GR04, F05 |
| GO03 | Dijkstra's Algorithm | Derive the greedy invariant and explain the non-negative-weight precondition | GO02, TR11 |
| GO04 | Bellman-Ford | Derive repeated relaxation and reachable negative-cycle detection | GO02 |
| GO05 | Floyd-Warshall | Derive the all-pairs dynamic-programming recurrence and negative-cycle effects | GO01, F07 |
| GO06 | Minimum Spanning Tree Fundamentals | Define spanning trees, forests, cut and cycle properties | GR01, GO01, F05 |
| GO07 | Disjoint Set Union | Implement find/union, path compression, and union by rank/size | DS02, F04 |
| GO08 | Prim's Algorithm | Derive the cut-based greedy expansion using a priority queue | GO06, TR11 |
| GO09 | Kruskal's Algorithm | Derive edge selection using cycle avoidance and DSU | GO06, GO07 |

**Lab alignment:** M8 — Dijkstra (GO01–GO03); M9 — Bellman-Ford (GO01–GO02, GO04); M10 — Floyd-Warshall (GO01, GO05); M11 — Prim/Kruskal (GO06–GO09). M24 publishes GO01–GO09 and links the existing M8–M11 labs from the relevant theory lessons; it does not introduce duplicate graph visualizers.

### Module 6 — Algorithm Design and Advanced Problem Solving

| ID | Lesson | Required outcome | Prerequisites |
|---|---|---|---|
| AD01 | Greedy Algorithm Foundations | Identify candidate greedy choices and test whether local choices can be globally optimal | F05, F11 |
| AD02 | Greedy Correctness Proofs | Use exchange arguments, stays-ahead arguments, and cut properties | AD01, GO06 |
| AD03 | Backtracking | Model state-space search and apply safe pruning | F06, DS06 |
| AD04 | Dynamic Programming Foundations | Identify optimal substructure and overlapping subproblems | F06, F07 |
| AD05 | Memoization | Derive top-down DP states and cache dependencies | AD04 |
| AD06 | Tabulation | Derive bottom-up evaluation order and boundary conditions | AD04 |
| AD07 | DP Optimisation | Reduce state space and memory where dependency structure permits | AD05, AD06, F04 |
| AD08 | String Matching | Derive naive matching, prefix-function reasoning, and KMP | DS04, F05 |
| AD09 | Range Queries | Derive prefix sums, Fenwick trees, and segment trees for different update/query models | DS02, F04 |
| AD10 | Amortized Analysis | Apply aggregate, accounting, and potential methods | F03, F04, DS03 |
| AD11 | Computational Complexity and NP-Completeness | Explain P, NP, reductions, and what NP-completeness does and does not imply | F02, F03 |
| AD12 | Integrated Problem-Solving Strategy | Select structures and paradigms, justify trade-offs, and defend a complete solution | Modules 1–5 |

## 4. Lab-to-lesson alignment

| Existing milestone | Lab capability | Required lesson coverage before lab is marked instructionally complete |
|---|---|---|
| M5 | Bubble, Selection, Insertion Sort; Linear and Binary Search | F03–F05, F08–F10 |
| M5.3 | Naive substring search | DS04 (with DS02 Arrays) |
| DS05 | Singly linked-list pointer operations | DS01, F03, DS05 |
| M6 + M15 + M16 | Binary Search Tree construction, insertion, deletion, and height/balance exploration | TR01–TR06 |
| M17 | AVL insertion, balance factors, and LL/RR/LR/RL rotations | TR01–TR07 |
| M18 | Red-black insertion, recolouring, and rotation repair | TR01–TR08 |
| M19 | Binary-heap complete shape, heap order, and array representation | TR02, DS02, TR09 |
| M20 | Heap insertion, extraction, sift operations, and linear-time build-heap | TR09, TR10 |
| M21 | Priority-queue ADT, implementation selection, and workload semantics | TR09–TR11 |
| M7 | BFS and DFS | GR01–GR06 |
| M8 | Dijkstra | GO01–GO03, TR09–TR11 |
| M9 | Bellman-Ford | GO01–GO02, GO04 |
| M10 | Floyd-Warshall | GO01, GO05, F07 |
| M11 | Prim and Kruskal | GO06–GO09 |
| M12 | Topological Sort | GR01–GR03, GR05, GR08–GR09 |
| M13 | Binary Heap and Priority Queue | TR09–TR11 |
| M14 branch | Hash Table | DS01–DS03, DS08–DS10 |
| M22 | Trie and Prefix Search | DS04, TR01, TR12 |

A lab may be used as an early visual preview, but it must be labelled as such and must not be treated as a substitute for prerequisite teaching.

## 5. Lesson authoring standard

Every lesson must include the following elements where relevant:

1. **Motivation and problem:** Why the concept exists and which problem it solves.
2. **Mental model:** Intuition, analogy, and a concrete example.
3. **Formal foundation:** Definitions, notation, assumptions, and mathematical properties.
4. **Mechanics:** Step-by-step explanation of the underlying operation.
5. **Derivation:** Build the algorithm or data structure from the problem rather than starting with finished pseudocode.
6. **Worked examples:** At least one complete example, including important edge cases.
7. **Correctness:** State and justify invariants or proof obligations for algorithms.
8. **Complexity:** Derive time and space bounds; distinguish algorithm cost from visualisation overhead.
9. **Implementation:** Language-independent pseudocode plus implementation considerations.
10. **Trade-offs:** Compare alternatives and explain when not to use the technique.
11. **Failure modes:** Common misconceptions, bugs, invalid inputs, and adversarial cases.
12. **Engineering applications:** Explain realistic uses without claiming every use case is interchangeable.
13. **Assessment:** Conceptual questions, trace exercises, derivation, implementation, and design defence.
14. **Further reading:** Credible textbooks, university course material, and primary references.

Depth must be appropriate to the topic. For example, a lesson on binary search should prove its invariant and termination; it should not be padded with unrelated graduate mathematics.

## 6. Assessment and mastery model

Lesson completion must remain distinct from demonstrated proficiency.

Each lesson should have:
- Recall: explain definitions and terminology.
- Understanding: predict behaviour and explain why.
- Derivation: construct an algorithm, invariant, or complexity argument.
- Application: solve a new problem or implement the technique.
- Defence: explain trade-offs and identify cases where the approach fails.

A lab completion event is not evidence of mastery. A future assessment system may track demonstrated proficiency separately from learner self-reported completion.

## 7. Dependency rules

1. Prerequisite relationships must be explicit lesson IDs in the curriculum manifest.
2. Prerequisite references must be acyclic.
3. A lesson must not rely on an advanced concept that has not been introduced or explicitly reviewed.
4. The sequence shown in a module is a recommended order; explicit prerequisite edges define hard dependencies.
5. Labs must link to prerequisite lessons and relevant follow-on lessons.
6. When a lesson is split or renamed, stable IDs and prerequisite references must be migrated deliberately.
7. Existing published lesson IDs must remain stable unless a migration is justified.

## 8. Delivery order

Recommended paired delivery sequence:

1. Foundations F02–F12 are now published and mapped to the M5 sorting/searching labs; keep them maintained as the baseline.
2. DS04 Strings and DS05 Linked Lists are published with paired interactive labs. DS08 Hashing Fundamentals, DS09 Collision Resolution, and DS10 Hash Table Engineering are published; integrate the M14 hash-table lab only after its PR passes CI; its trace engine exposes live/used load, tombstone cleanup, geometric growth and shrink hysteresis. DS02 is represented by the published Arrays lesson.
3. Complete prerequisite closure DS01, DS03, DS06, DS07 and F06, then publish TR01–TR04 before marking the insertion-focused M6 lab instructionally complete. M19 publishes TR09 with a structure-focused preset, M20 publishes TR10 with a bottom-up build-heap preset, and M21 publishes TR11 with a priority-queue workload preset. The M13 binary-heap and priority-queue lab is now aligned to TR09–TR11. TR05 BST Deletion and Complexity is published with the M15 deletion extension. TR06 Balanced Search Tree Fundamentals is published with M16 height-bound exploration. TR07 AVL Trees is published with M17 insertion and rotation exploration. TR08 Red-Black Trees is published with M18 recolouring and rotation exploration. TR12 is published with M22 trie insertion, exact-search, prefix-search, and deletion exploration.
4. Complete graph fundamentals and traversal lessons GR01–GR09, then review M7 and M12.
5. Complete graph optimisation lessons GO01–GO09, then review M8–M11.
6. Complete Module 6 and plan additional labs only where interaction adds real learning value.

The order above is a delivery proposal. It may be adjusted to avoid unnecessary duplication, but prerequisites must remain intact.

## 9. Definition of done

The curriculum alignment work is complete when:
- Every planned lesson has a stable ID, learning outcome, and prerequisite list.
- Every existing lab milestone is mapped to prerequisite lessons.
- Existing authored lessons are reconciled with this plan rather than duplicated.
- Manifest validation enforces prerequisite references and acyclicity.
- Published lesson records point to authored content that exists.
- Each authored lesson meets the lesson standard and contains an assessment.
- CI verifies curriculum consistency and content integrity.
- No milestone is described as instructionally complete solely because its interactive lab exists.

## 10. Known boundaries

- This plan does not claim that all listed topics need their own interactive lab.
- It does not prescribe a specific programming language for every implementation example.
- It does not require advanced material to be taught before the foundations are secure.
- It does not make interview patterns the organising principle of the course.
- It does not replace the need for review of mathematical accuracy, algorithm correctness, accessibility, and implementation quality.

## 11. Review checklist

- [ ] Approve module boundaries and lesson sequence.
- [ ] Review prerequisite graph for missing or unnecessary edges.
- [ ] Confirm the intended mathematical depth.
- [ ] Confirm assessment expectations.
- [ ] Reconcile current manifest records with the approved plan.
- [x] Curriculum sequence and lesson standard approved; foundations F02–F12 published and mapped to the M5/M5.2 sorting/searching labs.
- [x] Publish DS04 Strings with its naive substring-search lab.
- [x] DS05 is published with its pointer-level lab.
- [x] DS08 Hashing Fundamentals is published.
- [x] Publish DS09 Collision Resolution, covering chaining, open addressing, probe strategies, clustering, deletion markers, and correctness invariants.
- [x] Publish DS10 Hash Table Engineering, covering growth/shrink policies, rehashing, tombstone cleanup, amortized analysis, and adversarial-performance considerations.\n- [x] Integrate M14 hash-table lab with DS08–DS10 after CI passed.\n- [x] Publish TR05 BST Deletion and Complexity with the M15 paired deletion visualisation.
- [x] Audit and align the paused M14 hash-table lab against DS08–DS10; merged after CI passed.\n- [x] Publish TR06 Balanced Search Tree Fundamentals with M16 BST height and insertion-order exploration.
- [x] Publish TR07 AVL Trees with M17 balance-factor and four-rotation insertion exploration.
- [x] Publish TR08 Red-Black Trees with M18 colour-invariant and insertion-fix-up exploration.
- [x] Publish TR09 Binary Heaps with M19 complete-shape and array-representation exploration.
- [x] Publish TR10 Heap Operations and Build-Heap with M20 sift and bottom-up construction exploration.
- [x] Publish TR11 Priority Queues with M21 ADT and workload-selection exploration.


- [x] Publish GR01–GR09 with graph model, representation, traversal-state, BFS/DFS, connectivity, cycle, DAG, and topological-order theory; align existing M7 and M12 labs.

- [x] M24 GO01–GO09 merged; existing M8–M11 labs aligned without duplicate visualizers.
- [x] M25 AD01–AD12 authored, published and merged on main; PR #45 CI run `51213794040` succeeded; squash SHA `de3e7a17ebd23139d744302b329b5d92454c2827`.


## 12. Verified M25 checkpoint (2026-12-23)

- M24 squash merge: `82b9893123227dace9c9e6c072cf30814c447bb3`; merged_at `2026-12-23T00:55:28Z`; CI run `51202606947` succeeded including Playwright.
- M25 PR #45 merged at `2026-12-23T01:55:17Z`; exact head `bd1e324e592dbcaea6677ea1c8221d5d33496fe5`; CI run `51213794040` succeeded; squash merge SHA `de3e7a17ebd23139d744302b329b5d92454c2827`.
- M25 changes: AD01–AD12 MDX authored; manifest statuses updated to published; curriculum and content-pipeline count assertions updated; browser progress expectation updated to 64.
- Main manifest verified: 64 lessons, 64 published, 0 draft; module counts `[12,10,12,9,9,12]`; all AD01–AD12 MDX files resolve.
- Remaining after M25: independent pattern curriculum and full repository audit.

## 13. Independent algorithmic-pattern curriculum (M26)

- [x] Create independent index `content/algorithmic-patterns/index.json` with 20 stable AP-* IDs.
- [x] Each pattern records recognition signals, formal model, prerequisites, applicability, counterexamples, invariant/state, complexity, two worked examples, progressive practice and DSA theory lesson IDs.
- [x] Add `/patterns` route, primary navigation, client-side search and browser-local progress tracking.
- [x] Add pattern registry validation and end-to-end coverage; no duplicate visualizers introduced.
- [x] Complete CI, merge and post-merge audit for M26 (PR #46; final PR and main CI both green).

### M26 verified merge and repository audit (2026-12-23)

- PR #46 merged at `2026-12-23T05:15:08Z`; exact head `db7d37b30267b772bd5ea1911b65333113fee1e0`; squash SHA `5765ba7abe1e7c7b15b76e6c08380a034a13748e`.
- Exact PR CI run `51251332051` passed all steps, including browser E2E. Main push CI run `51254413188` also passed all steps, including browser E2E.
- Main manifest audit: 64 authored/published lesson records, zero drafts; module counts `[12,10,12,9,9,12]`; no missing prerequisite IDs or cycles; all 64 published content paths exist in the main Git tree.
- Independent pattern index: 20 unique stable AP-* records; complete required teaching contract; two worked examples each; at least three progressive practice steps each; all theory references resolve to published DSA lessons.
- `/patterns`, primary navigation, search, browser-local progress, unit tests and Playwright coverage are merged. Existing labs are reused after theory; no duplicate visualizers.
- Earlier CI failures and locator defects were corrected on the M26 branch. The final exact-head PR run and main push CI are green.
- Scope note: browser-local progress is not account-synchronised. The automated audit verifies structural and link integrity; it does not claim a substitute for human review of every lesson's mathematical exposition.


## 14. M26 semantic mapping audit follow-up (2026-12-23)

The independent pattern index must validate semantic theory relevance, not only that referenced IDs exist. AP-BS-06, AP-MQ-08, AP-TK-09, AP-GT-10, AP-TO-11 and AP-TR-18 have been remapped to their relevant published searching, stack/queue, heap/priority-queue, BFS/DFS, DAG/topological-sort, and string/trie lessons. A regression test now asserts these exact mappings and rejects duplicate theory IDs.

AP-BM-17 links to F02 and AD07 as context only. The current 64-lesson core does not teach bitwise operators and bit tricks as a dedicated topic; the pattern record displays this limitation rather than implying full coverage. The main tree has 66 MDX files: 64 unique manifest-backed lesson paths and two unreferenced legacy candidates (`f03-asymptotic-analysis.mdx`, `f05-correctness-and-invariants.mdx`). No legacy file was deleted.
