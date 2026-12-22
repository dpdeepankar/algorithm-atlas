# M5.2: Efficient Comparison Sorting

## Objective

Complete the foundation sequence through F12 and extend the existing deterministic array-lab engine with Merge Sort and three-way Quicksort. The lessons are published in the same change set as their interactive labs; the lab is not treated as a substitute for prerequisite teaching.

## Published lesson sequence

- F07 — Recurrence Relations: expansion, recursion trees, substitution, Master Theorem assumptions, and the distinction between total work and stack depth.
- F11 — Divide and Conquer: divide/conquer/combine obligations, proof composition, recurrence derivation, and when not to use the paradigm.
- F12 — Efficient Comparison Sorting: comparison lower bound, Merge Sort, three-way Quicksort, complexity, stability, memory, and failure modes.

F07 and F11 are prerequisites for F12. F12 links to both labs.

## Engine

The existing sorting trace API now supports merge-sort and quick-sort.

- Merge Sort recursively divides the range, merges sorted halves, records comparisons, and records each write into the merged range. Equality selects the left run first, preserving stability.
- Quicksort uses the middle-index value as a deterministic pivot and a three-way Dutch-national-flag partition. Equal values are grouped and excluded from recursive work.
- Quicksort recurses only into the smaller outer partition and iterates over the larger partition. This bounds active call-stack depth to O(log n), while worst-case time can still be O(n²).
- Both algorithms operate on a validated copy and preserve caller input. Event snapshots are independent and deterministic.

## Complexity

| Algorithm | Best / expected | Worst | Auxiliary space |
|---|---|---|---|
| Merge Sort | Θ(n log n) | Θ(n log n) | Θ(n) temporary array plus O(log n) recursion |
| Quicksort | Expected Θ(n log n) under a random-permutation model | Θ(n²) | O(1) partition storage plus O(log n) bounded stack |

The pivot rule is deterministic, not randomized. Expected-case claims depend on the input permutation model; crafted inputs can still produce poor partitions.

## Verification

- Unit tests exercise all five sorting algorithms over every permutation of five distinct values.
- New tests cover duplicate-heavy, all-equal, sorted, reverse-sorted, negative, and caller-immutability cases for both new algorithms.
- Playwright verifies catalogue entries, seeded deterministic runs, sorted completion, replay, narrow viewport behaviour, and lesson-to-lab links.
- Curriculum tests verify the updated published lesson count.
