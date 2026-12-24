# M17: AVL Insertion and Rotation Visualizer

## Objective

Pair TR07, **AVL Trees**, with an interactive trace that makes the balance-factor invariant and the four insertion repair cases observable.

## Learning alignment

TR01–TR06 establish tree structure, traversal, BST ordering, deletion, and the motivation for height control. TR07 derives the AVL invariant and insertion rotations. The M17 lab covers only AVL insertion repair; AVL deletion is intentionally excluded because height reduction can require rebalancing at multiple ancestors.

## Engine contract

`createAVLTreeTrace(values)` accepts 1–15 finite numeric insertion attempts and returns immutable event snapshots over the shared tree visualization model.

The trace exposes:
- BST comparisons and node insertion.
- Ancestor balance checks using left-height minus right-height.
- LL, RR, LR, and RL case identification.
- Left and right rotations as explicit events.
- A completion event after the AVL invariant is restored.

Duplicate keys are ignored. The caller's input is not mutated. The engine preserves stable node IDs and parent-child references through rotations.

## Correctness obligations

After the complete trace:
1. Every inserted distinct key is reachable exactly once.
2. The inorder sequence is sorted and duplicate values are absent.
3. Parent and child references agree.
4. Every node has balance factor −1, 0, or +1.
5. The root has no parent.

Unit tests cover all four rotation cases and every permutation of five distinct keys. Browser tests step through all four presets and verify final balance factors.

## Lab interaction

The AVL lab provides:
- LL, RR, LR, and RL insertion presets.
- Manual previous/next stepping and replay.
- A per-node balance-factor label.
- A live event explanation and comparison/pointer-write counters.
- Custom numeric insertion with validation.

The BST lab remains a separate plain-BST visualizer. It demonstrates degeneration and height bounds; the AVL lab demonstrates how a balancing invariant prevents that degeneration.

## Explicit non-goals

- AVL deletion and its cascading rebalancing cases.
- Red-black tree colour invariants.
- Randomised treaps or B-tree page-oriented storage.
- Claims that AVL is universally superior to red-black trees or hash tables.
