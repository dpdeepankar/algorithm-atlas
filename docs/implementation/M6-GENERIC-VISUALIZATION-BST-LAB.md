# M6: Generic Visualization Contracts and Binary Search Tree Lab

## Objective

Use typed, structure-specific visualization models. The algorithm engine emits semantic snapshots; renderers decide how those states are displayed.

## Generic visualization contract

The engine defines discriminated models for arrays, trees, graphs, and DP tables. Events carry sequence, semantic type, model snapshot, focus metadata, explanation, and cumulative comparison/write counters. Traces expose initial, event, and final models.

## Binary Search Tree trace

Insertion emits compare-node, insert-node, duplicate-value, and complete events. Node IDs are stable within a trace and each event owns an independent snapshot. Duplicate values are ignored explicitly. Inputs are finite numbers and limited to 15 insertion attempts.

The global invariant is: every key in a node's left subtree is smaller and every key in its right subtree is larger. Search and insertion cost O(h), where h is tree height. Average O(log n) requires a suitable shape; worst case is O(n). This implementation is not self-balancing.

## Rendering

The BST renderer derives an inorder horizontal layout and depth-based vertical layout, then draws edges/nodes with SVG. Focus metadata highlights the current node. Playback supports play, pause, previous, next, reset, replay, and speed selection. The renderer is read-only.

## Teaching alignment and scope

The prerequisite closure is published: F06 (recursion), DS01 (memory/references), DS03 (dynamic arrays), DS06 (stacks), and DS07 (queues/circular queues). TR01–TR04 cover tree fundamentals, binary trees, traversals, and BST ordering/search/insertion. TR03 uses recursion and explicit stack/queue reasoning; TR04 links directly to this lab.

M6 visualises construction and insertion only. It does not implement interactive BST search, deletion, balancing rotations, or persistence. TR05 (BST deletion and complexity) is not claimed as covered and remains a later extension.

## Engineering limits

- Graph and DP-table contracts exist, but their algorithms/renderers are separate milestones.
- No D3 or React Flow dependency is needed for this small SVG tree.
- Full snapshots are acceptable at the 15-attempt cap; larger traces should consider delta events and checkpoints.
- Learner-submitted code is not executed in the web process.

## Verification

Unit tests cover global ordering, stable references, independent snapshots, duplicates, input validation, and caller immutability. Playwright covers catalogue navigation, insertion playback, duplicate handling, and narrow viewport behaviour. Curriculum tests verify all published lesson sources exist.
