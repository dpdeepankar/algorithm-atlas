# DSA Curriculum Roadmap

## Course structure

Algorithm Atlas has one Data Structures and Algorithms course, one recommended learning sequence, and one progress model. The curriculum currently contains 76 published lessons across 11 modules and five learning domains. The independent 20-pattern index is a companion reference, not a second course.

## Learning domains

1. Algorithmic foundations
2. Data structures
3. Graph theory
4. Algorithm design
5. File structures and external storage

## Modules

1. Algorithmic foundations
2. Linear data structures
3. Trees and hierarchical structures
4. Graph theory and traversal
5. Graph optimisation
6. Algorithm design and advanced problem solving
7. Advanced ordered structures
8. Integer and prefix tries
9. Sorting at scale
10. File organisation and indexing
11. Bitwise algorithms and integer representations

## Coverage principles

- Teach overlapping concepts once in their canonical lesson.
- Extend canonical lessons with representation, mathematical, implementation, and edge-case depth where required.
- Add a separate lesson only when the concept is materially distinct.
- Pair interactive practicals with the theory they reinforce.
- Keep the 20 algorithmic patterns available as a companion index linked to DSA theory.
- Preserve existing lesson identifiers and URLs; migrate historical identifiers and routes through explicit compatibility maps.
- Preserve learner completion and bookmark data during the transition.

## Current additions

The expanded curriculum includes skip lists; B-trees and splay trees; scapegoat trees; binary tries; X-fast and Y-fast tries; strongly connected components; stable multi-key sorting; external sorting; and sequential, direct, and indexed-sequential file organisation.

Canonical lessons also cover C arrays and pointers, structure layout, sparse matrix representations, list ADTs, circular linked lists, multiple stacks and queues, iterative tree traversals, AVL deletion, AA-tree invariants, DAG shortest paths, and minimum spanning forests.

## Practical work

Interactive practicals cover array memory, complexity analysis, list representations, skip lists, stack and queue implementations, tree traversals, advanced tree structures, searching, sorting, hashing, graph algorithms, file organisation, and bit manipulation. Each practical record links to canonical lesson IDs in `content/courses/dsa/lab-manifest.json`.

## Quality gates

A curriculum change is complete only when:
- every published lesson has an existing content file;
- every prerequisite ID resolves and the prerequisite graph is acyclic;
- all lesson routes resolve through the canonical course;
- practical lesson references and lab paths resolve;
- historical URLs redirect to canonical URLs;
- learner progress and bookmarks survive identifier migration;
- lint, typecheck, unit tests, production build, and Playwright pass on the exact PR head;
- main-branch CI passes after merge.
