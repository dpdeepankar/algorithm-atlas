# M24: Graph Optimisation

## Objective

Publish GO01–GO09 as a theory-first sequence for weighted paths and spanning-tree optimisation. Reuse the existing M8 Dijkstra, M9 Bellman-Ford, M10 Floyd-Warshall and M11 Prim/Kruskal labs after their theory prerequisites are published.

## Lesson sequence

- GO01 formalises weighted graph and additive path-cost semantics, including negative weights and negative cycles.
- GO02 derives shortest-path relaxation, predecessor reconstruction and the shared optimality conditions.
- GO03 proves Dijkstra's greedy finalisation invariant and states the non-negative-weight precondition.
- GO04 derives Bellman-Ford's |V|-1 pass bound and reachable negative-cycle test.
- GO05 derives Floyd-Warshall's intermediate-vertex recurrence and all-pairs complexity.
- GO06 defines spanning trees and forests, distinguishes MST from shortest-path trees, and proves cut/cycle properties.
- GO07 derives DSU forests, union by size/rank and path compression, including amortised complexity and limitations.
- GO08 derives Prim from the cut property and compares heap and dense implementations.
- GO09 derives Kruskal's sorted-edge selection and DSU cycle avoidance.

## Existing lab alignment

- M8 Dijkstra is linked from GO03; GO01 and GO02 establish weights and relaxation first.
- M9 Bellman-Ford is linked from GO04; GO01 and GO02 establish path cost and relaxation.
- M10 Floyd-Warshall is linked from GO05; GO01 establishes weighted paths and F07 recurrence reasoning is a manifest prerequisite.
- M11 Prim/Kruskal is linked from GO08 and GO09; GO06 and GO07 establish MST safety and DSU.
- No new graph visualizer is introduced. The existing deterministic labs remain the interaction layer.

## Validation

- Manifest validation checks prerequisite references and acyclicity.
- Published-content validation checks all nine GO MDX files.
- Curriculum counts after M25 are 64 published and 0 draft lessons; Module 5 has nine published lessons. M24 itself published GO01–GO09 (nine lessons).
- Browser coverage checks weighted and shortest-path lesson routes, Dijkstra/Bellman-Ford/Floyd-Warshall lab links, MST lesson route and Prim/Kruskal lab links.
- Existing graph lab correctness tests remain part of CI.

## Boundaries

M24 does not claim support for directed MST, dynamic graph updates, all-pairs negative-cycle path classification, or fully dynamic connectivity. These require distinct contracts and are not implied by the standard algorithms.
