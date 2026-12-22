# M18 — Red-Black Trees

## Scope
Publish TR08 with a paired red-black insertion explorer. The engine implements deterministic CLRS-style insertion fix-up using null child references as conceptual black NIL leaves. Deletion is explicitly out of scope.

## Contract
- Input: 1–15 finite numeric insertion attempts.
- Duplicate keys are ignored and reported in the trace.
- New nodes begin red; the root is forced black.
- Parent/child pointers and the BST ordering invariant must survive rotations.
- Trace snapshots are immutable copies.
- Events expose comparisons, pointer/colour writes, case identification, recolouring, rotations, and completion.
- Null references are black for invariant checking; NIL sentinels are not rendered.
- The insertion repair must preserve equal black-height and eliminate red-parent violations.
- Standard insertion performs at most two rotations, although recolouring can propagate to the root.

## Validation
- Exhaustive insertion permutations of five distinct keys.
- Verify BST ordering, reachability, parent pointers, valid colours, black root, no red-red edge, and equal black-height at every subtree.
- Verify duplicate handling, deterministic traces, invalid inputs, and input immutability.
- Browser tests cover lesson publication, lab discovery, insertion playback, colour rendering, custom values, and narrow viewport behaviour.

## Explicit non-goals
- Red-black deletion and its double-black repair cases.
- General-purpose map/set API or production memory optimisation.
- Claims that red-black trees are universally faster than AVL trees.
