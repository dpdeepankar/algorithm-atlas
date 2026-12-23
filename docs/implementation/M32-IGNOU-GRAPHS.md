# M32 — IGNOU MCS-208 Unit 8: Graphs

**Delivery:** Four IGNOU-specific theory lessons, existing graph algorithm practicals reused, and one new Kosaraju SCC visualizer.
**Official syllabus source:** IGNOU BCA_NEW Programme Guide, Version 2.0 (July 2026), Section 4.4, MCS-208 Unit 8.
**Practical traceability:** Proposed learning-sequence sessions 16–19 map to the Algorithms track. They are not represented as official manual session numbers.

## Official Unit 8 outcomes

The July 2026 programme guide lists:
- Graph definitions.
- Shortest paths: Dijkstra, graphs with negative edge costs, acyclic graphs and all-pairs shortest paths.
- Minimum-cost spanning trees: Kruskal, Prim and applications.
- Breadth-first search and depth-first search.
- Finding strongly connected components.

The guide confirms MCSL-209 has 20 practical sessions, split into 10 Data Structures Programming and 10 Algorithms sessions. It labels Section 1 as Data Structures Lab and Section 2 as Algorithms Lab. The current official Section-2 session-wise lab manual was not located in eGyanKosh during this milestone; therefore sessions 16–19 in the repository remain a proposed learning sequence, not official numbering.

Source:
- [IGNOU BCA_NEW Programme Guide, Version 2.0 (July 2026)](https://egyankosh.ac.in/bitstream/123456789/124490/1/Programme%20Guide%20%281%29.pdf)

## Theory delivered

| Outcome | IGNOU lesson | Reused DSA theory |
|---|---|---|
| Graph definitions, representations, BFS and DFS | Graph Models, Traversal and Connectivity | GR01–GR06 and GR08–GR09 |
| Dijkstra, negative edges, DAG shortest paths and all-pairs shortest paths | Shortest-Path Algorithms | GO01–GO05 and GR08–GR09 |
| Minimum-cost spanning trees, Prim and Kruskal | Minimum-Cost Spanning Trees | GO06, GO08 and GO09 |
| Strongly connected components | Strongly Connected Components | New SCC-specific derivation; GR06 provides connectivity vocabulary |

The IGNOU lessons align the outcomes and explain the algorithm-selection contract. They do not duplicate the existing DSA core lessons. The 64-lesson DSA curriculum and its independent 20-pattern index remain unchanged.

## Paired practicals

Existing deterministic labs are reused:
- BFS: \`/labs/breadth-first-search\`
- DFS: \`/labs/depth-first-search\`
- DAG ordering: \`/labs/topological-sort\`
- Dijkstra: \`/labs/dijkstra\`
- Bellman-Ford: \`/labs/bellman-ford\`
- Floyd-Warshall: \`/labs/floyd-warshall\`
- Prim and Kruskal: \`/labs/minimum-spanning-tree\`

New implementation:
- \`/labs/strongly-connected-components\` uses a deterministic Kosaraju trace.
- Pass 1 records DFS finishing order on the original graph.
- Pass 2 traverses the transpose in decreasing finishing order and assigns component IDs.
- The lab exposes the current phase, edge/node events, finishing order and component groups.
- Engine limits are 20 vertices and 40 edges to keep trace snapshots bounded.

No duplicate BFS/DFS, shortest-path, topological-sort or MST engines were created.

## Prerequisites and correctness boundaries

1. Graph models and representations precede traversal.
2. BFS requires equal edge costs for shortest-hop guarantees.
3. Dijkstra requires non-negative edge weights.
4. Bellman-Ford supports negative weights and detects reachable negative cycles.
5. DAG shortest paths may use negative edges because topological order prevents cycles.
6. Floyd-Warshall is all-pairs and costs \(O(V^3)\) time and \(O(V^2)\) space.
7. MST algorithms require an undirected weighted graph; disconnected input yields a minimum spanning forest.
8. SCC algorithms require directed reachability semantics. Kosaraju uses two DFS passes and the transpose graph.

## Practical session mapping

The lab manifest's sessions 16–19 are proposed mappings:
- 16: graph representations, BFS and DFS.
- 17: DAG ordering and SCC.
- 18: shortest paths.
- 19: Prim and Kruskal.

The official guide confirms the Algorithms track, but these exact session labels are not claimed to be official manual assignments. The manual's current Section-2 exercise list must be reconciled before MCSL-209 can be marked complete.

## Validation

- Engine tests cover maximal SCC groups, disconnected regions, isolated vertices, self-loops, deterministic event snapshots, immutability and invalid graph rejection.
- Curriculum tests cover the Unit 8 module, lesson routes, reused DSA lesson IDs and proposed practical mapping.
- Playwright tests cover Unit 8 publication, related lab links, SCC two-pass playback and the course-level graph lab index.
- Full CI must pass lint, typecheck, unit tests, production build and Playwright on the exact PR head and again on main after merge.

## Boundaries

M32 does not claim to implement dynamic graph editing, graph mutation operations, max-flow/min-cut, articulation points, bridges, biconnected components or dynamic connectivity. It does not claim that the proposed MCSL-209 session mapping is official manual numbering.
