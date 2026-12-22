# M15: BST Deletion and Complexity

## Learning alignment

M15 extends the existing Binary Search Tree lab and is paired with the published lesson TR05, **BST Deletion and Complexity**. TR01–TR04 establish tree structure, traversal, ordering, search, and insertion. TR05 derives deletion and proves why the operation preserves the global BST invariant.

## Operation model

The trace builder accepts an insertion sequence followed by up to 15 deletion attempts. The tree is bounded to 15 insertion attempts so complete snapshots remain readable. Deletion values must be finite numbers. Missing values emit an explicit not-found event and do not mutate the tree.

## Deletion cases

1. **Leaf:** remove the parent's child reference, or clear the root when deleting the only node.
2. **One child:** connect the target's parent directly to its only child; if the target is root, promote the child.
3. **Two children:** find the inorder successor (minimum in the right subtree), copy its value into the target, then remove the successor from its original location. The successor has no left child; its optional right child is reconnected to its former parent.

The trace emits comparison, successor-value replacement, deletion, and completion events. Each event owns an independent snapshot.

## Invariants

- Every reachable node has exactly one parent, except the root whose parent is null.
- Parent child references and child parent references agree.
- Every left-subtree key is strictly smaller and every right-subtree key is strictly larger.
- The root is null exactly when the tree has no nodes.
- A missing-key deletion does not change the tree.
- A two-child deletion removes the successor's original node after transferring its value.
- No node becomes unreachable or is referenced after deletion.

## Complexity

Let h be tree height. Search for the target costs O(h); finding an inorder successor costs at most O(h); pointer rewiring and physical removal cost O(1) after the relevant nodes are found. Total deletion is O(h): O(log n) for a suitably balanced tree and O(n) in the degenerate worst case. The plain BST does not guarantee balance.

## Browser experience

The existing BST lab adds a deletion input and queued deletion attempts. Playback shows target search, successor traversal, value replacement, and link reconnection. Existing insertion controls, playback, replay, reset, speed selection, and narrow-viewport layout remain available.

## Verification

Unit tests cover leaf, one-child, and two-child deletion; direct and deep successors; a successor with a right child; missing and repeated deletion; invalid operations; parent-link consistency; and the global ordering invariant in every event snapshot. Playwright covers the two-child deletion flow and final node count.
