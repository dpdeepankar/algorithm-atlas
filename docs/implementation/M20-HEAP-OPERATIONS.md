# M20: Heap Operations and Bottom-Up Build-Heap

## Objective

Pair TR10, **Heap Operations and Build-Heap**, with a focused scenario in the existing M13 Binary Heap & Priority Queue lab.

## Learning alignment

TR09 establishes complete-tree shape, array indexing, and heap order. TR10 derives insertion/sift-up, peek, extract-root/sift-down, and bottom-up build-heap. TR11 will define the priority-queue ADT and compare heap-backed and alternative implementations.

## Lab extension

Adds **Load bottom-up build example** to the existing heap lab.

Min-heap input: `[42, 18, 35, 7, 26, 12]`

Expected min-heap output: `[7, 18, 12, 42, 26, 35]`

Max-heap input: `[7, 18, 12, 42, 26, 35]`

Expected max-heap output: `[42, 26, 35, 18, 7, 12]`

The existing operations trace remains available. The structure preset from M19 remains separate. Changing min/max mode while the build scenario is active reloads the corresponding input array.

## Complexity argument

The lesson derives:
- Sift-up and sift-down each follow at most one root-to-leaf path: O(log n).
- Peek reads the root: O(1).
- Bottom-up build starts at floor(n/2) − 1 and moves toward index zero.
- The height-weighted node sum is O(n), not O(n log n).

The unit test applies bottom-up construction to 31 elements and checks a linear comparison budget, in addition to verifying the final heap invariant.

## Validation

Browser coverage verifies:
- TR10 publication and link to the existing heap lab.
- The build preset emits a bottom-up construction event.
- Manual stepping reaches a valid min-heap and max-heap output.
- Existing M13 insertion, peek, extraction, and mode-switch behaviour remains covered.

## Explicit non-goals

- Priority-queue ADT semantics and alternative implementations (TR11).
- D-ary heaps, binomial heaps, Fibonacci heaps, and pairing heaps.
- Production-scale telemetry or benchmark claims from the bounded visual trace.
