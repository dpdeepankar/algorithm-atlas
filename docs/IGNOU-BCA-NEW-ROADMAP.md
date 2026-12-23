# IGNOU BCA_NEW DSA Track Roadmap

**Tracks:** MCS-208 Data Structures and Algorithms (4 credits) and MCSL-209 Data Structures and Algorithms Lab (2 credits).
**Source baseline:** IGNOU BCA_NEW Programme Guide, Version 2.0 (July 2026), Third Semester, section 4.4.
**Delivery rule:** Every implementation milestone ships theory lessons and paired practical lab work in the same pull request. No lesson-only or lab-only PRs.
**Separation rule:** The existing 64-lesson DSA curriculum remains the shared engineering/interview track. Reuse existing lessons and labs only where their learning outcomes match the IGNOU unit; add material where the syllabus goes further.

## Academic accounting
- MCS-208 contains 12 units across four blocks.
- MCSL-209 specifies 20 practical sessions of three hours each: 10 Data Structures Programming sessions and 10 Algorithms sessions.
- One credit represents 30 study hours in the programme guide. The combined 6 credits therefore represent 180 notional study hours.
- The official guide refers learners to the lab manual for session-wise practice problems. The session groupings below are our learning sequence and traceability plan, not a claim that IGNOU prescribes this exact order.
- C is the primary implementation language for data-structure practicals. The app will not execute untrusted learner code inside the Next.js process; interactive labs model operations safely and provide C implementation tasks/reference snippets.

## Milestone plan
| Milestone | MCS-208 syllabus coverage | Paired MCSL-209 practical scope | Exit evidence |
|---|---|---|---|
| M27 — Foundations and array representation | Unit 1 analysis; Unit 2 arrays, pointers, structures, sparse matrices, polynomials, row/column-major representation | Operation-count calculator; array address calculator, dense-to-sparse triplet conversion, polynomial representation; C implementation exercises | Derive storage/runtime costs and array offsets; convert a matrix to triplets |
| M28 — Lists and skip lists | Unit 3 list ADT, array/list implementations, singly/doubly/circular lists, skip lists | **Implemented:** MCSL-209 sessions 2–4, with array/singly/doubly/circular list operations and seeded skip-list search/update traces | Pointer invariants, edge cases, expected vs worst-case skip-list behaviour; see docs/implementation/M28-IGNOU-LISTS-AND-SKIP-LISTS.md |
| M29 — Stacks and queues | Unit 4 stack ADT, array/list implementations, multiple stacks; Unit 5 queues, circular queues, multiple queues, priority queues, deque | **Implemented in branch:** MCSL-209 sessions 5–7 with array/linked stacks, two stacks in one array, linear/circular/linked queues, shared queues, deque and priority queue traces | Correct overflow/underflow and index/pointer invariants; see docs/implementation/M29-IGNOU-STACKS-AND-QUEUES.md |
| M30 — Tree fundamentals | Unit 6 tree ADT, representations, binary trees, recursive/non-recursive traversals | Build binary trees; recursive and iterative traversals; level-order traversal | Trace stack/queue state and compare recursive vs iterative space |
| M31 — Advanced search trees | Unit 7 BST operations, AVL insertion/deletion/rotations, B-tree, Splay, Red-Black properties, AA trees | Existing AVL and Red-Black insertion labs reused; BST baseline retained; B-tree/splay/AA and deletion implemented as C exercises | Explain and validate height, colour, level and occupancy invariants; distinguish implemented visualisers from exercises |
| M32 — Graph algorithms | Unit 8 graph definitions, BFS/DFS, SCC, Dijkstra, negative edges, DAG shortest paths, all-pairs shortest paths, MST, Kruskal and Prim | Reuse BFS/DFS, topological sort, Dijkstra, Bellman-Ford, Floyd-Warshall and Prim/Kruskal labs; add Kosaraju SCC visualizer | Select algorithms from graph assumptions; distinguish reachability, shortest paths, SCCs and MSTs |
| M33 — Searching and sorting | Unit 9 linear/binary search; insertion, bubble, quick, two-way merge, heap sort; sorting several keys and external sorting | Reuse linear/binary, bubble/selection/insertion, quick/merge labs; add heap-sort trace, stable multi-key sorting and bounded-memory external merge simulation | Explain search preconditions, sort stability, merge passes and I/O cost |
| M34 — Hashing | Unit 10 hash functions/index mapping, collisions, double hashing, load factor, rehashing | Reuse hash-table lab; expose home-index events and chaining, linear-probing and double-hashing strategies with tombstone and rehash controls | Derive probe sequences and explain clustering, load factor and rehashing |
| M35 — Advanced data structures | Unit 11 Scapegoat trees, tries, binary tries, X-Fast and Y-Fast tries | **Implemented in branch:** Scapegoat Tree rebuild visualizer and fixed-width Binary Trie lab; reuse M22 character-trie lab for ordinary tries. X-Fast/Y-Fast are theory plus C implementation exercises, not falsely claimed as visualizers. Supplemental practice is not counted as a new official MCSL-209 session. | Explain alpha-weight rebuild invariants, bit-prefix operations, and expected query/space trade-offs across binary, X-fast and Y-fast tries |
| M36 — File structures and completion audit | Unit 12 terminology, file organisation, sequential, direct and indexed-sequential files | File-record layout, lookup/update, index and overflow-area simulation | Compare access/update costs and select organisation for a workload |

## M36 delivery note

Unit 12 is delivered as three theory lessons plus a supplemental file-organisation simulator. The simulator is not counted as an official numbered MCSL-209 session.

## Proposed 20-session practical progression

**Official manual cross-reference (verified for Section 1):** sessions 13–14 cover BST/AVL under Section 1.9 Advanced Trees; sessions 19–20 cover Splay, Red-Black and AA trees under Section 1.12 Advanced Data Structures. The July 2026 Programme Guide confirms MCSL-209 Section 1 is Data Structures Lab and Section 2 is Algorithms Lab, with 10 sessions in each track. The current official Section-2 session-wise manual was not located in eGyanKosh during this audit. The sequence below remains a proposed teaching order and is not official manual numbering.
This is a proposed sequence matching the guide's 10+10 split. Reconcile it against the exact current official lab manual before marking a session syllabus-complete.

### Data Structures Programming — 10 sessions
1. Arrays, memory layout, structures, sparse matrices and polynomial representations.
2. Singly linked lists: create, traverse, search, insert and delete.
3. Doubly and circular linked lists; boundary cases and pointer updates.
4. Skip-list search, insertion and deletion.
5. Stack ADT using arrays and linked nodes; multiple stacks in one array.
6. Queue ADT using arrays and linked nodes; circular queues.
7. Multiple queues and deque operations; overflow/underflow cases.
8. Binary trees and recursive traversals.
9. Iterative traversals, BST insertion/deletion and tree applications.
10. Hash tables, collision handling, double hashing and rehashing.

### Algorithms — 10 sessions
11. Algorithm analysis: input-size models, operation counts, storage and runtime.
12. Linear and binary search, including preconditions and edge cases.
13. Bubble, selection and insertion sort with stability/in-place analysis.
14. Quick sort and two-way merge sort.
15. Heap sort and priority-queue-based problem solving.
16. Graph representations, BFS and DFS.
17. DAG ordering and strongly connected components.
18. Dijkstra, negative-edge shortest paths and all-pairs shortest paths.
19. Prim and Kruskal minimum spanning trees.
20. Integrated algorithm selection, correctness, complexity and adversarial testing.

## Content contract
Every theory lesson includes motivation, definitions, prerequisites, derivation, worked examples, pseudocode, C implementation considerations, correctness/invariants, time and storage complexity, edge cases, trade-offs, assessment prompts and credible references.

Every lab includes learning objectives, setup/state model, editable inputs, deterministic operations, stepwise trace, reset/replay, edge-case challenges, expected outcomes, C implementation tasks, and explicit links to prerequisite theory. Lab completion is not proof of mastery.

Every syllabus bullet maps to one or more lesson IDs. Every practical session maps to theory and an implemented lab or a clearly marked future lab. A topic is not covered merely because its name appears in prose. Existing DSA content is reused by reference where outcomes match; do not create duplicate copies.

## References
- IGNOU BCA_NEW Programme Guide, Version 2.0 (July 2026), section 4.4: https://egyankosh.ac.in/bitstream/123456789/124490/1/Programme%20Guide%20%281%29.pdf
- IGNOU MCS-208 course page: https://www.ignou.ac.in/schools/programme/BCA_NEW
- eGyanKosh official learning-material repository: https://egyankosh.ac.in/
