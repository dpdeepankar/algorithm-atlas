# M31 — IGNOU MCS-208 Unit 7: Advanced Trees

**Delivery:** Paired theory and existing interactive balanced-tree practicals, registered together in the IGNOU course track.
**Theory unit:** MCS-208 Unit 7.
**Practical traceability:** The official Section-1 manual explicitly places BST/AVL exercises in sessions 13–14 under 1.9 Advanced Trees, and Splay/Red-Black/AA exercises in sessions 19–20 under 1.12 Advanced Data Structures. The repository's session 9 is only a proposed learning-sequence index, not an official session number.

## Theory delivered
| Outcome | Lesson | Evidence |
|---|---|---|
| AVL insertion/deletion and rotations | AVL Trees: Height Balance, Insertion and Rotations | Height convention, balance factor, LL/RR/LR/RL, deletion rebalancing distinction |
| B-tree operations | B-Trees and Splay Trees | Minimum-degree occupancy, split, borrow, merge and root shrink |
| Splay trees | B-Trees and Splay Trees | Zig, zig-zig, zig-zag and amortised guarantee |
| Red-Black properties and repair | Red-Black Trees and AA Trees | Root/NIL colour, no red-red edge, equal black-height and repair |
| AA trees | Red-Black Trees and AA Trees | Level invariants, skew and split |
| BST foundations | Existing MCS-208 Unit 6 and DSA BST lessons reused | Ordering, traversal and deletion baseline |

## Official manual reconciliation

The eGyanKosh Section-1 manual (2022), pages 10–11, lists the BST and AVL tasks for sessions 13–14 and Splay, Red-Black and AA tree tasks for sessions 19–20. It also requires learners to prepare algorithms/programs before lab and include input/output plus time/space complexity in the lab record. The BCA_NEW Programme Guide states that MCSL-209 has 20 sessions split into 10 Data Structures Programming and 10 Algorithms sessions. The manual's Section-1/Section-2 split must not be confused with those 10+10 programme-guide counts.

Sources:
- [Official Section-1 MCSL-209 lab manual (2022)](https://egyankosh.ac.in/bitstream/123456789/86222/1/Section-1%20%281%29.pdf)
- [BCA_NEW Programme Guide (May 2026)](https://www.ignou.ac.in/viewFile/SOCIS/programmeguide/BCA_NEW-May-2026.pdf)

## Paired practicals
- Existing /labs/avl-tree visualises AVL insertion, comparisons, balance factors and all four insertion rotations.
- Existing /labs/red-black-tree visualises Red-Black insertion, recolouring and rotations.
- Existing /labs/binary-search-tree supplies the unbalanced BST baseline.
- B-tree split/borrow/merge, splay operations, AVL deletion and AA skew/split are C implementation and invariant-validation exercises, not implemented visualisers in M31.

Reuse avoids duplicate engines while keeping practical scope honest.

## Prerequisites and depth
1. AVL requires Unit 6 traversal theory and reuses the DSA BST ordering lesson.
2. B-tree/Splay requires AVL balance and rotation vocabulary.
3. Red-Black/AA requires the prior balancing and rotation vocabulary.

## Correctness boundaries
- AVL lab is insertion-only; it does not validate AVL deletion.
- Red-Black lab is insertion-focused; it does not demonstrate deletion repair.
- B-tree, splay and AA theory includes algorithms and C exercises but no dedicated visualisers.
- MCSL-209 session order is a proposed learning sequence pending official manual reconciliation.
- M31 does not mark MCSL-209 complete.

## Validation target
Lint, typecheck, unit tests, production build and Playwright must pass on the exact PR head and again on main after merge.
