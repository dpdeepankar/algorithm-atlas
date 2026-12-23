# M37 — Unified DSA Curriculum

**Status:** Merged; post-merge validation passed on main.

## Decision

Consolidate all data-structures and algorithms theory and practical work into one course: `dsa`. There are no separate learning tracks, parallel progress models, or duplicate course experiences.

## Architecture

- One canonical curriculum registry is built from `content/courses/dsa/manifest.json`.
- The manifest retains the original 64 lesson IDs and adds 11 distinct lessons for topics not already taught in sufficient depth.
- Overlapping topics map to existing canonical lessons. The coverage matrix is maintained in `content/courses/dsa/academic-coverage-map.json`.
- The independent 20-pattern index remains a companion reference within the DSA experience.
- Practical exercises are listed in `content/courses/dsa/lab-manifest.json` and link to canonical theory lesson IDs.
- Former course and lesson URLs redirect to the canonical DSA course.
- Historical lesson IDs are translated during local progress parsing so completion and bookmarks remain visible.

## Added distinct lessons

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

## Validation

Unit tests verify the 75-lesson registry, 10 modules, five domains, coverage-map closure, all 29 lesson aliases, practical-to-lesson references, and progress migration. Playwright covers the unified course page, historical redirects, new lesson routes, neutral practical routes, and search.

## Remaining audit

- Verify all practical routes against the lab catalogue.
- Verify all lesson files and prerequisite edges.
- Inspect copied file-organisation material for notation and formatting.
- Run full CI on the exact PR head and repair any failures before merge.
