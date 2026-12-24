# M10: Floyd-Warshall All-Pairs Shortest Paths

## Objective

Teach all-pairs shortest paths through dynamic programming. The algorithm progressively expands the set of vertices permitted as intermediate points on a route.

## Input contract

- Node and edge IDs are unique and non-empty.
- Every edge references existing nodes.
- Every edge has an explicit finite numeric weight. Negative and zero weights are valid.
- Directed edges follow their direction. Undirected edges contribute both directions.
- The visualization is bounded to 8 vertices and 24 edges to keep full matrix snapshots practical.

## Recurrence

Let Dᵏ[i,j] be the shortest known route from i to j whose internal vertices are selected from the first k vertices.

Dᵏ[i,j] = min(Dᵏ⁻¹[i,j], Dᵏ⁻¹[i,k] + Dᵏ⁻¹[k,j]).

Initialize the diagonal to zero, direct edges to their minimum weight, and missing routes to infinity. For each intermediate vertex k, evaluate every ordered pair (i,j). Maintain a next-hop matrix to reconstruct a route after the final stage.

## Negative cycles

A negative value on the final diagonal indicates a negative cycle. A pair (i,j) has no finite shortest distance if some negative-cycle vertex k is reachable from i and can reach j. Such pairs are represented as −∞. Unreachable pairs remain ∞.

## Complexity

The algorithm takes O(V³) time and O(V²) space for the distance and next-hop matrices. The visual trace stores matrix snapshots for each transition, adding O(number of events × V²) memory. The 8-node visualization cap bounds this teaching overhead.

## UI

The lab displays the distance matrix, current intermediate vertex, dependency cells, source/destination selection, route reconstruction, negative-cycle-affected pairs, and step playback.

## Deliberate limits

- The sample graph is fixed; graph authoring is not part of this milestone.
- This is a pedagogical trace with complete snapshots, not an optimized dense-matrix production service.
- It does not compute minimum-cost paths through a negative cycle; those pairs are explicitly marked −∞.

## Verification

Tests cover canonical all-pairs distances and next hops, negative cycles and affected-pair propagation, unreachable pairs, undirected negative edges, immutability, snapshots, and invalid inputs.
