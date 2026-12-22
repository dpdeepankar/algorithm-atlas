# M23: Graph Fundamentals and Traversal

## Objective

Publish GR01–GR09 as a coherent graph-theory sequence and align the existing graph traversal and topological-sort labs. This milestone reuses M7 and M12; it does not create duplicate visualizers.

## Lesson scope

- GR01 defines graph models, directedness, weights, paths, reachability, degree, and connectivity.
- GR02 compares adjacency lists, matrices, and edge lists with operation-level complexity.
- GR03 formalises discovered, frontier, and processed states and proves reachability traversal invariants.
- GR04 derives BFS, its FIFO discipline, shortest unweighted-path guarantee, and predecessor reconstruction.
- GR05 derives recursive and iterative DFS, discovery/finish state, and stack-depth trade-offs.
- GR06 derives connected-component discovery for undirected graphs and distinguishes DSU workloads.
- GR07 distinguishes parent-aware undirected cycle detection from three-colour directed DFS.
- GR08 proves every finite non-empty DAG has a source and models dependency constraints.
- GR09 derives Kahn's algorithm and DFS finishing-order topological sorting, including cycle detection.

## Existing lab alignment

- M7 BFS and DFS visualizers are linked from GR04 and GR05. GR03 provides their state/invariant prerequisites; GR01 and GR02 establish graph modelling and representation.
- M12 topological-sort visualizer is linked from GR09. GR07 and GR08 establish cycle and DAG prerequisites.
- No new graph visualizer is introduced in M23. Reusing the existing deterministic traces avoids parallel implementations of the same algorithms.

## Validation

- Manifest validation checks stable IDs, prerequisite references, and acyclicity.
- Published-content validation ensures all nine lesson paths resolve.
- Curriculum count tests expect 43 published and 21 draft lessons, with 9 published lessons in the graph traversal module.
- Browser tests cover lesson routing, graph representation content, BFS/DFS lab links, cycle/DAG/topological lesson routes, and the M12 lab link.
- Existing graph traversal and topological-sort lab tests remain part of the full CI suite.

## Boundaries

M23 does not implement weighted shortest paths, strongly connected components, minimum spanning trees, dynamic connectivity, graph mutation APIs, or a general-purpose graph editor. These belong to later lessons and labs with their own contracts.
