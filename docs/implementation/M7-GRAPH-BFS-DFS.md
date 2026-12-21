# M7: Graph Visualization, BFS and DFS

## Objective

Add graph-specific rendering and traversal traces on top of the shared visualization model introduced in M6. The algorithm engine remains framework-independent; the UI consumes immutable snapshots.

## Graph contract

Graph nodes have stable IDs, labels, and optional traversal status (unvisited, frontier, visited). Edges have stable IDs, source/target references, optional weights, and optional explored status. Graph models also expose directedness and the active frontier plus its semantics (queue or stack).

## Traversal semantics

- BFS uses a FIFO queue. It discovers neighbors in adjacency-list order and visits nodes in nondecreasing distance from the start in an unweighted graph.
- DFS uses a LIFO stack. It pushes neighbors in reverse adjacency order so the resulting visitation order follows the original adjacency order.
- Undirected edges contribute adjacency in both directions; directed edges only contribute source-to-target adjacency.
- Traversal is restricted to nodes reachable from the selected start node. Disconnected nodes remain unvisited.
- Neighbor order is deterministic and follows edge input order.
- Each semantic event contains an independent model snapshot, focus metadata, a human-readable explanation, and cumulative edge/discovery counters.

## Complexity

Both traversals are O(V + E) time and O(V) auxiliary space when adjacency lists are used. The educational trace stores snapshots per event, which is intentionally bounded to 20 nodes and 40 edges in this first UI-focused milestone. The algorithmic traversal itself is linear; snapshot materialization adds visualization overhead.

## UI

The graph renderer uses SVG with deterministic circular placement. It highlights unvisited, frontier, visited, current nodes, and explored edges. A separate panel exposes the BFS queue or DFS stack. Playback supports play, pause, previous, next, reset, replay, and speed selection. Learners can change the start node, which rebuilds the trace and resets playback.

## Deliberate limits

- The first UI uses a fixed sample graph; graph authoring and edge editing are not included.
- No weighted shortest-path algorithms, Dijkstra, topological sorting, or cycle detection.
- No React Flow or D3 dependency.
- Full snapshots are acceptable under the current graph size cap. Larger graphs should use delta events and periodic checkpoints.
- This visualizer does not execute learner-provided code.

## Verification

Unit tests cover BFS/DFS order, queue/stack semantics, directed and disconnected graphs, input immutability, independent snapshots, and invalid graph references. Playwright covers catalogue discovery, traversal playback, start-node changes, and narrow viewport behavior.
