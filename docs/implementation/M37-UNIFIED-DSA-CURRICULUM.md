# M37 — Unified DSA Curriculum

**Status:** Merged; post-merge validation passed on main.

## Decision

Consolidate all data-structures and algorithms theory and practical work into one course: `dsa`. There are no separate learning tracks, parallel progress models, or duplicate course experiences.

## Architecture at M37 merge

- One canonical curriculum registry is built from `content/courses/dsa/manifest.json`.
- At M37 merge, the manifest contained 75 lessons across 10 modules and five domains, retaining the original 64 lesson IDs and adding 11 distinct lessons for topics not already taught in sufficient depth.
- Overlapping topics map to existing canonical lessons. The coverage matrix is maintained in `content/courses/dsa/academic-coverage-map.json`.
- The independent 20-pattern index remains a companion reference within the DSA experience.
- Practical exercises are listed in `content/courses/dsa/lab-manifest.json` and link to canonical theory lesson IDs.
- Former course and lesson URLs redirect to the canonical DSA course.
- Historical lesson IDs are translated during local progress parsing so completion and bookmarks remain visible.

## Added distinct lessons at M37

1. Skip Lists
2. B-Trees and Splay Trees
3. Scapegoat Trees
4. Binary Tries
5. X-Fast and Y-Fast Tries
6. Strongly Connected Components
7. Sorting on Several Keys
8. External Sorting Algorithms
9. File Concepts and Organisation
10. Sequential and Direct Files
11. Indexed-Sequential Files

## Canonical lesson extensions

Existing lessons are extended with C array/pointer semantics, structure padding, sparse matrices, polynomial representation, array-backed list ADTs, circular linked-list invariants, memory safety, linked and shared-array stacks, linear/circular/linked queues, multiple queues, priority queues, tree representations, iterative traversals, AVL deletion, AA trees, graph representation in C, DAG shortest paths, minimum spanning forests, and heap sort.

## Compatibility

- `legacy-lesson-id-map.json` maps all 29 former lesson identifiers to canonical DSA lesson IDs.
- `legacy-route-map.json` maps all 29 former lesson routes to canonical DSA routes.
- The old course URL redirects to `/courses/dsa`.
- Former practical URL slugs redirect to neutral practical URLs.
- Existing local storage schema remains version 1; only known historical IDs are canonicalised, and unknown IDs are retained.

## Validation at M37

Unit tests verified the 75-lesson registry, 10 modules, five domains, coverage-map closure, all 29 lesson aliases, practical-to-lesson references, and progress migration. Playwright covered the unified course page, historical redirects, new lesson routes, neutral practical routes, and search. M37 exact-head and main-branch CI passed after the final corrections.

## Subsequent M39 addition

M39 added the published bit-manipulation lesson, its BigInt-backed interactive practical, engine tests and the independent pattern reference AP-BM-17. Current repository baseline is **76 lessons, 11 modules, 13 coverage groups and 19 practicals**. Exact-head and post-merge CI passed.

## Ongoing audit

- M40: inspect lesson depth, correctness, prerequisite order and mastery assessment across all 76 lessons.
- M41: inspect all practical routes, theory links, state transitions, edge cases, accessibility and mobile behaviour.
- M42: final curriculum, pattern, navigation, search, progress/bookmark, security and regression audit.
- Any genuine gap discovered must be addressed in a paired theory/practical milestone when practical work is needed; do not add duplicate lessons or weaken tests.
