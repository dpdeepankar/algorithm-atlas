# M30 — IGNOU MCS-208 Unit 6: Trees and Traversals

**Status:** Implemented in the M30 feature branch; theory and practical work are paired in one PR.
**Theory unit:** MCS-208 Unit 6 — Trees.
**Practical sessions:** MCSL-209 sessions 8 and 9 in the proposed learning sequence.

## Theory delivered

| Syllabus outcome | Lesson | Evidence |
|---|---|---|
| Tree ADT and terminology | Tree ADT and Binary Tree Representation | Root, parent/child, leaf, depth, height, subtree and n−1 edges |
| Tree implementation | Tree ADT and Binary Tree Representation | C linked-node representation, allocation and ownership |
| Binary trees | Tree ADT and Binary Tree Representation | Full, complete, perfect, skewed and height bounds |
| Recursive traversals | Recursive and Iterative Binary Tree Traversals | Preorder, inorder, postorder C implementations |
| Non-recursive traversals | Recursive and Iterative Binary Tree Traversals | Explicit-stack preorder/inorder, two-stack postorder |
| Level order and applications | Recursive and Iterative Binary Tree Traversals | FIFO queue, expression trees, parse trees and hierarchy use cases |
| BST operations | Existing DSA course and BST lab reused | MCS-208 links to the existing Binary Search Tree lab for insertion/deletion |

## Paired practicals

- **Session 8:** `/labs/ignou-tree-traversals` — build a tree and step through recursive/iterative preorder, inorder, postorder and level-order.
- **Session 9:** `/labs/binary-search-tree` — reuse the existing BST operations lab. The traversal lab and lesson link to it.

The MCS-208 course reuses existing DSA tree/BST theory where outcomes match rather than duplicating the entire DSA module. New IGNOU lessons add explicit C representation and recursive/non-recursive traversal treatment.

## Engine invariants and tests

The traversal engine validates:
- Unique node identifiers and a valid root.
- Every child reference resolves to a node and parent/child references agree.
- No cycles, multiple parents or unreachable nodes.
- Each traversal visits every reachable node exactly once.
- Iterative DFS produces the same order as recursive DFS.
- Level order uses FIFO queue semantics; recursive level order is rejected.

## Limitations and non-goals

- The new visualizer uses a BST-shaped sample tree for reproducible traversal demonstrations; the traversal engine accepts any valid binary-tree model.
- Trace input is bounded by the existing BST builder to 15 nodes.
- The session 9 BST lab is reused from the DSA course rather than duplicated.
- MCSL-209 session ordering is a proposed learning sequence pending reconciliation with the official lab manual.

## Validation

- Unit tests verify all four traversal orders, recursive/iterative equivalence, empty trees and invalid structural references.
- Browser tests cover Unit 6 navigation, traversal modes, the existing BST lab link and mobile layout.
- Existing DSA course routes and the original published lesson count remain unchanged.
