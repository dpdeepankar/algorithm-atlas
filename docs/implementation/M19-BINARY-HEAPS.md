# M19: Binary Heap Structure and Array Representation

## Objective

Pair TR09, **Binary Heaps**, with a structure-focused interaction using the existing M13 Binary Heap & Priority Queue lab.

## Learning alignment

TR02 establishes binary-tree shape; DS02 establishes array indexing and contiguous storage. TR09 derives completeness, zero-based parent/child index formulas, heap order, and the distinction between a heap and a BST.

The existing M13 lab already supports min/max modes, insertion, peek, extract-root, and a build operation. M19 adds a dedicated **Load valid heap structure** scenario so TR09 learners can inspect complete shape and array indices without treating the full operations trace as prerequisite instruction.

The operation trace remains a preview until TR10 derives sift-up, sift-down, and bottom-up build-heap, and TR11 derives the priority-queue ADT and implementation trade-offs.

## Structure scenario

Min-heap example:
`[7, 18, 12, 42, 26, 35]`

Max-heap example:
`[42, 18, 35, 7, 26, 12]`

Both arrays represent complete binary-tree shapes. Their root guarantees differ because the heap-order invariant differs.

For zero-based index i:
- Parent: `floor((i - 1) / 2)`, for i > 0.
- Left child: `2i + 1`.
- Right child: `2i + 2`.

Changing min/max mode while the structure scenario is selected loads the corresponding valid example.

## Validation

Browser coverage verifies:
- TR09 is published and links to the existing heap lab.
- The lab catalogue still exposes the existing M13 lab.
- The structure preset displays the expected array and complete-tree layout.
- Switching min/max changes the root-order invariant and loads a valid matching example.
- The existing M13 operation trace remains available and retains its prior E2E coverage.

## Explicit non-goals

- Re-implementing sift-up or sift-down in M19.
- Deriving bottom-up build-heap complexity (TR10).
- Designing the priority-queue ADT or comparing alternative implementations (TR11).
