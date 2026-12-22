# M21: Priority Queue ADT and Heap-Backed Workload

## Objective

Pair TR11, **Priority Queues**, with a workload preset in the existing M13 Binary Heap & Priority Queue lab.

## Learning alignment

TR09 derives complete-tree shape, array representation, and heap order. TR10 derives insert/sift-up, peek, extract-root/sift-down, and bottom-up build-heap. TR11 defines the priority queue as an ADT, separates it from the heap implementation, and compares alternative backing structures.

## Lab extension

Adds **Load priority queue workload**:
- Insert priorities 40, 10, and 30.
- Peek the current highest-priority entry.
- Extract it.
- Insert priority 5.
- Peek and extract again.

The same workload can run in min-heap or max-heap mode. The trace makes the ADT operations visible while the underlying heap performs the structural repair.

The lab also displays the core ADT contract and operation costs. It does not claim stable ordering for equal priorities or implement decrease-key, arbitrary deletion, or concurrent queue semantics.

## Validation

Unit tests verify:
- Peek returns the current root without changing heap contents.
- Extract returns and removes the current root.
- The operation sequence produces the expected remaining heap.

Browser coverage verifies:
- TR11 publication and link to the heap-backed queue lab.
- The priority-queue workload exposes both peek results.
- Extract operations leave the expected min-heap state.
- Existing M19 structure and M20 build scenarios remain available.

## Explicit non-goals

- Stable tie-breaking or sequence-number handles.
- Decrease-key, arbitrary delete, and meld operations.
- Concurrent or lock-free priority queues.
- D-ary, binomial, Fibonacci, and pairing heap implementations.
