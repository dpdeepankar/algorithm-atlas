# M19: Heap Curriculum and Priority Queue Lab Alignment

## Objective

Publish TR09 Binary Heaps, TR10 Heap Operations and Build-Heap, and TR11 Priority Queues. Align these theory prerequisites with the existing M13 Binary Heap & Priority Queue visualizer instead of creating a duplicate heap lab.

## Lesson boundaries

- TR09 derives completeness, heap order, array indexing, root guarantees, height and limitations.
- TR10 derives insert/sift-up, peek, extract-root/sift-down, and the Θ(n) bottom-up build-heap bound.
- TR11 defines the priority queue ADT, compares array/tree/heap implementations, and discusses stable tie-breaking, priority updates and production semantics.

TR12 Tries and Prefix Structures remains a separate subsequent lesson.

## Existing lab contract

The M13 lab already supports min/max modes, insertion, sift-up, peek, extract-root, bottom-up build-heap, manual stepping, playback and reset. M19 links TR09–TR11 to this lab and adds browser assertions that each published lesson exposes the related-lab link. It does not add a second heap visualizer.

## Validation

- Curriculum manifest publishes TR09–TR11 while preserving their stable IDs and prerequisites.
- Module lesson count and total published/draft assertions are updated.
- Browser tests verify each lesson route, expected theory section and M13 lab link.
- Existing M13 tests continue to cover catalogue discovery, min-heap extraction, max-heap mode, and narrow viewport behaviour.

## Explicit non-goals

- A second heap lab.
- Fibonacci/binomial heaps or advanced meldable heap families.
- A production concurrent/distributed scheduler implementation.
- Treating a heap as a globally sorted array or an arbitrary-key search structure.
