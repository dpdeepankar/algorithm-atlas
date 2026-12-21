# M8: Weighted Graphs and Dijkstra's Shortest Path

## Objective

Extend the M7 graph visualization foundation with weighted shortest paths. Teach the distinction between graph traversal and cost optimization, and expose Dijkstra's greedy invariant through deterministic execution events.

## Input contract

- Nodes and edge IDs are unique and non-empty.
- Every edge references existing nodes.
- Every edge must have an explicit finite, non-negative weight. Zero is valid.
- Directed graphs follow edge direction; undirected graphs add adjacency in both directions.
- The source node must exist.
- The visual trace is bounded to 20 nodes and 40 edges.

## Algorithm

Use a binary min-heap. Each heap entry stores node ID, tentative distance, and insertion order for deterministic tie-breaking. Decrease-key is implemented with lazy duplicate entries: when a better distance is found, push a new entry; when an obsolete entry is popped, skip it. A node is settled only when its current minimum entry is extracted.

For adjacency-list graphs, the algorithm runs in O((V + E) log V) time and O(V + E) space including the graph and heap. The trace stores model snapshots for visualization and adds memory overhead proportional to the number of emitted events times the bounded model size.

## Correctness invariant

When a node is settled, its tentative distance is the shortest possible distance from the source, provided all edge weights are non-negative. Relaxation updates a neighbor only when the candidate route is strictly shorter. Equal-cost alternatives preserve the first deterministic predecessor. Unreachable nodes retain infinity and no predecessor.

## UI

The lab shows weighted edges, source and destination selection, priority-queue contents, settled nodes, tentative distance/predecessor table, step playback, and the final reconstructed route and cost.

## Deliberate limits

- The sample graph is fixed; graph editing is not part of this milestone.
- Negative weights are rejected. Bellman-Ford is a separate future lab.
- This milestone does not include all-pairs shortest paths, A*, or production routing.
- No new visualization dependency is introduced.

## Verification

Tests cover canonical shortest-path results, directed and undirected behavior, disconnected nodes, zero-weight edges, equal-cost determinism, input immutability, stale heap entries, invalid references, and rejection of negative/non-finite/missing weights.
