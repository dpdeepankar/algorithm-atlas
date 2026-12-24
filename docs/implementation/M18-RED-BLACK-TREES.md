# M18: Red-Black Insertion and Colour-Invariant Visualizer

## Objective

Pair TR08, **Red-Black Trees**, with an interactive insertion trace that exposes the five red-black properties and the recolouring/rotation repair cases.

## Learning alignment

TR01–TR07 establish tree structure, BST ordering, height control, and AVL rotations. TR08 introduces colour invariants and derives the red-black logarithmic height bound. M18 models insertion repair only; deletion fix-up remains a separate scope.

## Engine contract

`createRedBlackTreeTrace(values)` accepts 1–15 finite numeric insertion attempts and returns immutable snapshots over the shared tree visualization model.

The trace exposes:
- BST comparisons and red-node insertion.
- Red-uncle recolouring and upward propagation.
- Inner-triangle conversion and outer-line repair.
- Left/right rotations and root-black enforcement.
- A completion event after all invariants are restored.

Missing child references represent conceptual black NIL leaves. Duplicate keys are ignored. Caller input is not mutated. Node IDs remain stable through rotations.

## Correctness obligations

After the complete trace:
1. Every distinct inserted key is reachable exactly once.
2. BST ordering and parent-child references are valid.
3. The root is black.
4. No red node has a red child.
5. Every node has equal black-height on both descendant paths.
6. Every absent child is treated as a black NIL leaf.

Unit tests cover red-uncle recolouring, triangle and line transformations, plus all permutations of five distinct keys.

## Lab interaction

The red-black lab provides:
- Red-uncle, left/right line, and left/right triangle presets.
- Manual previous/next stepping and replay.
- Red/black node colouring and per-node colour labels.
- Live event explanations and comparison/pointer/colour-write counters.
- Validated custom insertion.

The AVL lab remains a separate balancing strategy. The two labs demonstrate different invariants and repair policies rather than implying that one is a cosmetic variation of the other.

## Explicit non-goals

- Red-black deletion and its double-black repair cases.
- AVL deletion.
- Treaps and B-tree families.
- Claims that one balancing strategy is universally optimal.
