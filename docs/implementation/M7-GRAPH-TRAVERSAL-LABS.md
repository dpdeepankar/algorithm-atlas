# M7: Graph Visualization and Traversal Labs

## Objective

Extend the M6 structure-aware visualization system with graph traversal. The first algorithms are Breadth-First Search (BFS) and Depth-First Search (DFS), both emitted as deterministic semantic traces and rendered with the same playback model used by the existing labs.

## Graph contract and validation

The graph model contains stable node and edge IDs, source/target endpoints, optional finite weights, and a directedness flag. Traversal validates unique IDs, valid endpoints, a valid start node, and bounded graph size (20 nodes, 40 edges). The supplied model is cloned; caller-owned objects are not mutated.

For undirected graphs, edges can be traversed in either direction. For directed graphs, only source-to-target traversal is allowed. Adjacency follows edge declaration order, making traces reproducible.

## BFS

BFS uses a FIFO queue. A node is marked discovered when enqueued, not when dequeued, so cycles and converging paths cannot enqueue it repeatedly. Events distinguish enqueue, dequeue, visit-node, and explore-edge. On unweighted graphs, BFS discovers shortest-path distances from the start node.

Time complexity is O(V + E), with O(V) auxiliary space. Disconnected nodes remain unvisited.

## DFS

DFS uses an explicit LIFO stack, avoiding recursion-depth dependence. It marks a node visited when popped, skips already-visited nodes, and pushes neighbours in reverse declaration order so the first declared neighbour is visited first. The resulting order is deterministic for a fixed graph representation.

Time complexity is O(V + E), with O(V) auxiliary space. DFS does not guarantee shortest paths.

## Rendering and playback

The graph renderer is read-only SVG. It highlights the current node, previously visited nodes, and the currently explored edge. Playback supports play, pause, previous, next, reset, replay, and speed selection. The example graph is intentionally small and fixed to keep the initial lab focused on traversal semantics rather than graph editing.

## Deliberate limits

- No shortest-path algorithm, weighted path optimization, cycle detection explanation, graph editor, or random graph generation.
- No force-directed layout dependency; a small deterministic SVG layout is sufficient.
- Graphs are bounded to 20 nodes and 40 edges until larger traces use delta events/checkpoints.
- Disconnected components are not silently visited; traversal is scoped to nodes reachable from the selected start node.

## Verification

Unit tests cover BFS/DFS order, cycles, directed edges, disconnected nodes, invalid IDs/endpoints, deterministic event sequences, and caller immutability. Browser tests cover catalogue navigation, playback, event highlighting, replay, and mobile layout.
