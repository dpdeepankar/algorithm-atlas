# M9: Bellman-Ford Shortest Paths and Negative-Weight Cycles

## Objective

Extend weighted shortest paths beyond Dijkstra's non-negative-weight constraint. Show repeated edge relaxation, early convergence, and detection of reachable negative-weight cycles.

## Input contract

- Node and edge IDs are unique and non-empty.
- Every edge references existing nodes.
- Every edge has an explicit finite numeric weight. Negative and zero weights are valid.
- Directed edges follow their direction. An undirected edge contributes two directed arcs.
- The source must exist.
- The visualization trace is bounded to 20 nodes and 40 edges.

## Algorithm

Initialize the source distance to zero and all other distances to infinity. Repeat up to V−1 passes over the directed arc list. For each arc (u, v, w), if u is reachable and d[u] + w < d[v], update d[v] and predecessor[v]. Stop early when a complete pass makes no updates.

Run one additional scan. Any still-relaxable edge reachable from the source proves that a reachable negative-weight cycle exists. Seed the affected set with the destination of every such edge, then propagate forward reachability. Every node in that set has no finite shortest-path distance and is represented as −∞ in the lab. A negative cycle in a disconnected component must not be reported for a source that cannot reach it.

For undirected graphs, a negative edge forms a negative cycle because it can be traversed in both directions.

## Complexity

The algorithm performs at most V−1 full edge passes plus one detection scan: O(VE) time and O(V) auxiliary algorithm state, excluding the graph representation. The educational trace stores full snapshots and therefore has additional O(number of events × (V + E)) memory overhead. Input caps keep this visualization bounded.

## Correctness intuition

Any shortest path without a negative cycle can be chosen simple and therefore contains at most V−1 edges. Each pass propagates shortest-known paths by at least one additional edge, assuming the edge order does not already propagate farther. A further possible relaxation after V−1 passes therefore indicates a reachable negative cycle.

## UI

The lab exposes source/destination selection, edge-by-edge relaxation, pass count, distance/predecessor table, playback controls, and negative-cycle affected-node highlighting. The destination result distinguishes finite shortest paths, unreachable nodes, and nodes affected by a reachable negative cycle.

## Deliberate limits

- The sample graph is fixed; interactive graph editing is not included.
- The lab reports affected nodes but does not reconstruct and display a concrete negative-cycle witness.
- All-pairs shortest paths and Johnson's algorithm remain separate future topics.
- No new visualization dependency is introduced.

## Verification

Tests cover negative edges without cycles, reachable and unreachable negative cycles, propagation to downstream nodes, disconnected nodes, undirected negative edges, early convergence, deterministic snapshots, input immutability, and invalid graph inputs.
