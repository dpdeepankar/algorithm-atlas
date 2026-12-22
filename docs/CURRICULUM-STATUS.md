# Algorithm Atlas Curriculum Status

Last reconciled: 2026-12-23

## Verified repository baseline

- Main branch contains M18 Red-Black Trees at merge commit `27ad6ba5ef9c121b5469e0335f5fe9f20dc2a0de`.
- M18 PR #32 was tested on head `033732e5c30b727cf46be1d89e62f6a6fc523bf5`; GitHub Actions completed successfully before merge.
- DSA manifest contains 64 stable lesson records.
- Before M19 publication: 30 lessons were published and 34 were draft.
- M19 branch publishes TR09–TR11 and links all three to the existing Binary Heap & Priority Queue lab. Expected manifest after M19: 33 published, 31 draft.
- The manifest currently has six modules: foundations, linear data structures, trees, graph theory/traversal, graph optimisation, and advanced problem solving.

## Module coverage at M19

| Module | Planned lessons | Published before M19 | M19 additions | Remaining after M19 |
|---|---:|---:|---:|---:|
| Algorithmic foundations | 12 | 12 | 0 | 0 |
| Linear data structures | 10 | 10 | 0 | 0 |
| Trees and hierarchical structures | 12 | 8 | 3 | 1 (TR12) |
| Graph theory and traversal | 9 | 0 | 0 | 9 |
| Graph optimisation | 9 | 0 | 0 | 9 |
| Algorithm design and advanced problem solving | 12 | 0 | 0 | 12 |
| **Total** | **64** | **30** | **3** | **31** |

The table is a curriculum coverage count, not a claim that every published lesson has passed a separate expert content review.

## Completed milestones

- M5: sorting and searching labs.
- M5.3: naive substring-search lab.
- DS04–DS05: Strings and Linked Lists with paired interactive labs.
- DS08–DS10: Hashing Fundamentals, Collision Resolution, Hash Table Engineering; M14 hash-table lab aligned after publication.
- M15: BST deletion and complexity.
- M16: balanced-search-tree fundamentals and height explorer.
- M17: AVL insertion and rotation explorer.
- M18: red-black insertion and repair explorer.

## Current milestone

**M19: TR09–TR11 heap curriculum and M13 alignment**

- TR09 Binary Heaps: complete-tree shape, heap-order invariant, array indexing, guarantees and limitations.
- TR10 Heap Operations and Build-Heap: sift-up, sift-down, extract-root and the Θ(n) bottom-up construction proof.
- TR11 Priority Queues: ADT contract, implementation trade-offs, tie-breaking and priority updates.
- The existing M13 heap lab is linked from each lesson and receives browser coverage for the theory-to-lab path.
- CI and merge status must be filled with the verified PR head and merge commit after GitHub Actions passes.

## Remaining DSA curriculum

1. TR12 Tries and Prefix Structures.
2. GR01–GR09 Graph Theory and Traversal.
3. GO01–GO09 Graph Optimisation.
4. AD01–AD12 Algorithm Design and Advanced Problem Solving.

Preserve explicit prerequisite edges in `content/courses/dsa/manifest.json`. A lesson is not complete merely because a file exists; it must be published, linked, assessed, and pass content-integrity validation.

## Algorithmic problem-solving patterns: coverage gap

The repository has no dedicated pattern catalogue or pattern curriculum at this baseline. Do not claim that the 64-lesson DSA curriculum fully teaches interview/problem-solving patterns.

Create a separately indexed pattern curriculum after mapping patterns to the six DSA modules. At minimum, audit and teach:
- Two pointers (opposite-direction and fast/slow).
- Sliding window (fixed and variable).
- Prefix sums and difference arrays.
- Frequency maps and counting.
- Sorting plus scanning.
- Binary search on boundaries and answer space.
- Intervals and sweep-line reasoning.
- Monotonic stacks and queues.
- Heap-based top-k and k-way merge.
- BFS/DFS state-space search.
- Topological ordering and dependency scheduling.
- Union-find and connectivity.
- Greedy choice and exchange arguments.
- Backtracking and constraint pruning.
- Dynamic programming state design, including 1D/2D, knapsack, subsequence and interval forms.
- Divide and conquer.
- Bit manipulation and bitmask state.
- Trie/prefix search.
- String matching (including KMP).
- Matrix/grid traversal.

For every pattern, require: recognition signals, formal model, when it applies, when it fails, invariant/state definition, complexity, at least two worked examples, counterexamples, practice problems by difficulty, and links to prerequisite theory lessons. Patterns must teach transfer and recognition, not become a list of memorised templates.

## Definition of completion

- All 64 DSA lesson records have published content and valid prerequisites.
- Every planned pattern has a stable ID, prerequisite mapping, full lesson, worked examples, counterexamples and practice.
- Existing labs are mapped to prerequisite theory; new labs are built only where interaction adds meaningful learning value.
- Manifest, route, navigation, progress and content counts agree.
- Broken links, invalid routes, missing content and prerequisite cycles are tested.
- Unit tests, typecheck, lint, production build and browser E2E pass on the exact final main commit.
- Documentation accurately distinguishes completed work from proposals and remaining gaps.
