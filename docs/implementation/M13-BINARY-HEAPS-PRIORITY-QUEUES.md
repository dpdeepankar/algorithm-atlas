# M13: Binary Heaps and Priority Queues

## Objective

Explain the binary heap as a complete binary tree represented compactly by an array, then connect its invariant to priority queue operations used by graph algorithms.

## Invariant and indexing

For zero-based array index i, parent(i) = floor((i - 1) / 2), left(i) = 2i + 1, and right(i) = 2i + 2. A min-heap requires each parent value to be less than or equal to its children; a max-heap reverses the comparison. The array is not globally sorted.

## Operations

- Peek reads the root in O(1).
- Insert appends at the next leaf and sifts upward in O(log n).
- Extract-root replaces the root with the final element and sifts downward in O(log n).
- Bottom-up build-heap sifts down from the last non-leaf node in O(n), not O(n log n).

## Priority queue relationship

A priority queue is an abstract data type: it exposes insertion and access/removal of the highest-priority item. A binary heap is one implementation. The min/max direction is a policy choice, not a different data structure.

## Implementation boundaries

The trace engine supports finite numeric values, duplicate and negative values, min/max modes, and a maximum of 31 visible elements. Operations are bounded to 40 per trace. Snapshots are immutable copies for playback. This is an educational visualizer, not a production concurrent priority queue.

## Complexity

| Operation | Time |
| --- | --- |
| Peek | O(1) |
| Insert | O(log n) |
| Extract root | O(log n) |
| Build heap | O(n) |
| Search arbitrary value | O(n) |

Space is O(n). The trace's snapshot history adds memory proportional to event count times the heap size.

## Verification

Tests assert the heap invariant after every emitted event in both modes, extraction priority, bottom-up construction, duplicate/negative values, input immutability, independent snapshots, and invalid/oversized inputs.
