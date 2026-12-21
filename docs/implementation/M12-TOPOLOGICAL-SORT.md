# M12: Topological Sorting with Kahn's Algorithm and DFS

## Objective

Order vertices in a directed acyclic graph (DAG) so every edge u → v places u before v. Compare Kahn's indegree-based queue algorithm with DFS reverse finishing order.

## Input contract

- Graph must be directed.
- Node and edge IDs are unique and non-empty.
- Every edge references existing nodes.
- Weights are not required or used.
- The visualization is bounded to 20 nodes and 40 edges.

## Kahn's algorithm

Compute each vertex's indegree. Enqueue all zero-indegree vertices. Repeatedly dequeue one, append it to the ordering, and decrement the indegree of each outgoing neighbor. Enqueue a neighbor when its indegree reaches zero.

If fewer than V vertices are emitted, the graph contains a directed cycle. The remaining positive-indegree vertices are blocked; this set can include vertices downstream from a cycle, not only vertices that lie on the cycle itself.

## DFS algorithm

Run depth-first search over every unvisited component. A vertex is appended to finishing order only after all outgoing neighbors have been explored. Reverse the finishing order to obtain a topological order.

An edge to a gray (currently active) vertex is a back edge and proves a directed cycle. The trace records the active stack segment that participates in the cycle.

## Complexity

Both algorithms run in O(V + E) time and O(V + E) space including adjacency representation and traversal state. The trace stores full graph snapshots for teaching playback and adds memory overhead proportional to event count times graph size.

## UI

The lab switches between Kahn and DFS, shows the ready queue or active DFS stack, highlights explored edges, displays indegrees for Kahn, and reveals the partial/final order and cycle state.

## Verification

Tests cover valid DAG order constraints, deterministic traversal, disconnected DAG components, cycles and self-loops, blocked nodes, immutability, snapshots, and invalid graph inputs.
