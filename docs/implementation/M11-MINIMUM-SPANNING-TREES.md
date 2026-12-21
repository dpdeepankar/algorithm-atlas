# M11: Minimum Spanning Trees with Prim and Kruskal

## Objective

Teach the minimum spanning tree problem and compare two greedy strategies on the same weighted undirected graph.

## Problem definition

Given an undirected weighted graph, select a set of edges that connects every vertex, contains no cycles, and minimizes the sum of selected edge weights. A connected graph's MST contains exactly V−1 edges. A disconnected graph has a minimum spanning forest with one tree per connected component.

## Prim's algorithm

Start from a selected vertex and grow one tree. Maintain a min-priority queue of edges crossing from visited vertices to unvisited vertices. Choose the minimum crossing edge, add its new endpoint, and insert that endpoint's eligible incident edges. If the queue empties before all vertices are visited, start another component.

With adjacency lists and a binary heap, the implementation is O(E log E) time and O(V + E) space. A Fibonacci heap can improve the theoretical bound, but is not justified for this teaching implementation.

## Kruskal's algorithm

Sort all edges by nondecreasing weight. Accept an edge only when its endpoints belong to different disjoint sets, then union those sets. Reject edges whose endpoints are already connected.

Sorting dominates at O(E log E); Union-Find with path compression and union by rank adds near-linear amortized work. Space is O(V + E).

## Determinism and ties

Equal-weight edges are ordered by stable edge ID. Both algorithms therefore produce reproducible traces. Different valid MSTs may exist when multiple edges share weights; correctness is about minimum total weight, not one unique edge set.

## Input contract

- Graph must be undirected.
- Node and edge IDs are unique and non-empty.
- Every edge references existing nodes and has a finite numeric weight. Negative weights are allowed.
- Self-loops and cycle-forming edges are rejected by the cycle check.
- The visualization is bounded to 20 nodes and 40 edges.

## UI

The lab lets learners switch between Prim and Kruskal, choose Prim's start node, step through candidate/selected/rejected edges, inspect connected components, and track the total forest weight.

## Verification

Tests cover canonical MST weight, deterministic ties, disconnected forests, negative weights, input immutability, independent snapshots, invalid directed graphs, and invalid edge data.
