# M6: Generic Visualization Contracts and Binary Search Tree Lab

## Objective

Move the lab platform from an array-only rendering assumption toward typed, structure-specific visualization models. The algorithm engine emits semantic state snapshots; renderers decide how those states are displayed.

## Generic visualization contract

The algorithm engine now defines a discriminated VisualizationModel union:

- array: ordered numeric values.
- tree: stable node IDs, values, parent IDs, left-child IDs, right-child IDs, and root ID.
- graph: stable node and edge IDs, endpoints, labels, weights, and directedness.
- dp-table: dimensions and typed cells with unvisited, active, or computed status.

A VisualizationEvent contains sequence, semantic event type, a model snapshot, focus metadata, explanation, and cumulative comparison/write counters. A VisualizationTrace contains initial, event, and final models.

The existing sorting and searching traces are adapted into the shared array model. The tree lab consumes the same trace contract with a different model and renderer. This establishes the boundary between algorithm execution and visualization without forcing every structure into an array component.

## Binary Search Tree trace

The BST engine inserts values in the supplied order and emits compare-node, insert-node, duplicate-value, and complete events. Node IDs are assigned in insertion order and remain stable throughout a trace. Every event owns an independent snapshot.

Duplicates are ignored and recorded as explicit events. Inputs must be finite numbers, and the first implementation is limited to 15 insertion attempts to keep the snapshot and SVG layout bounded.

The BST invariant is: every value in a node's left subtree is smaller than the node, and every value in its right subtree is larger. Average insertion is O(log n) for a reasonably balanced tree; worst case is O(n) for a degenerate tree. This implementation is not self-balancing.

## Rendering

Array visualizations use the existing bar renderer. The BST renderer derives an inorder horizontal layout and depth-based vertical layout, then draws edges and nodes with SVG. Semantic focus metadata highlights the node involved in the current event.

Playback supports play, pause, previous, next, reset, replay, and speed selection. The renderer is read-only: it does not mutate algorithm state.

## Deliberate scope limits

- Graph and DP-table contracts are defined, but graph/DP algorithms and renderers are not implemented in this milestone.
- No D3 or React Flow dependency is added. SVG is sufficient for a small static tree layout.
- No code execution, balancing rotations, deletion, or persistence is introduced.
- Tree snapshots are acceptable at the current 15-attempt cap. Larger traces should move toward delta events plus periodic checkpoints.

## Verification

Unit tests cover adapter behavior, tree ordering, stable references, independent snapshots, duplicates, input validation, and caller immutability. Playwright tests cover catalogue navigation, insertion playback, duplicate handling, and narrow viewport behavior.
