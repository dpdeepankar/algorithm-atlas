# M35 — IGNOU MCS-208 Unit 11: Advanced Data Structures

**Delivery:** Three Unit 11 theory lessons, a deterministic Scapegoat Tree visualizer, a fixed-width Binary Trie lab, and explicit reuse of the existing character-trie lab.
**Official syllabus source:** IGNOU BCA_NEW Programme Guide, Version 2.0 (July 2026), MCS-208 Unit 11.
**Practical traceability:** MCSL-209 already has a 20-session 10+10 proposed mapping in the repository. M35 supplemental labs are not assigned invented official session numbers and are not counted as additional official sessions.

## Official Unit 11 outcomes

The July 2026 guide lists:
- Scapegoat trees.
- Tries.
- Binary tries.
- X-Fast tries.
- Y-Fast tries.

Source:
- [IGNOU BCA_NEW Programme Guide, Version 2.0 (July 2026)](https://egyankosh.ac.in/bitstream/123456789/124490/1/Programme%20Guide%20%281%29.pdf)

## Existing DSA reuse audit

The core DSA curriculum already contains:
- TR12, Tries and Prefix Structures.
- M22 deterministic character-trie engine and interactive lab for insert, exact search, prefix search, delete, terminal markers and safe pruning.
- Canonical lesson ID: `dsa-lesson-tr12`.
- Existing route: `/labs/trie`.

That lab is a character trie restricted to lowercase ASCII a-z. It is not a binary trie, X-fast trie or Y-fast trie. M35 reuses it only for the ordinary trie outcome and adds the missing bitwise and advanced structures separately.

No existing Scapegoat tree implementation, binary trie engine, X-fast prefix hash index or Y-fast representative/bucket implementation was found in the main-branch audit.

## Theory delivered

| Outcome | IGNOU lesson | Practical / reuse |
|---|---|---|
| Scapegoat trees | Scapegoat Trees | New deterministic Scapegoat Tree visualizer |
| Tries | Existing DSA TR12 reused and cross-referenced | Existing character Trie & Prefix Search lab |
| Binary tries | Binary Tries | New fixed-width Binary Trie lab |
| X-Fast tries | X-Fast and Y-Fast Tries | Theory, derivation and C implementation exercise; no misleading partial visualizer |
| Y-Fast tries | X-Fast and Y-Fast Tries | Theory, bucket invariants and C implementation exercise; no misleading partial visualizer |

## Scapegoat Tree lab

Route: `/labs/scapegoat-tree`

The deterministic trace engine supports:
- Integer-key insertion, exact search and deletion.
- Alpha in the open interval (0.5, 1), defaulting to approximately 2/3.
- Current size n and historical maximum q.
- Height-bound calculation.
- Scapegoat ancestor selection using the alpha-weight condition.
- Inorder subtree collection and balanced reconstruction.
- Whole-tree rebuilding after deletion when n < alpha × q.
- Duplicate and missing-key handling.

Correctness contract:
- BST ordering is preserved.
- Parent/child references are reconnected during every rebuild.
- q >= n and is not reset after every deletion.
- A whole-tree rebuild resets q to n.
- Duplicate insertion and missing deletion do not change the node count.
- A single rebuild can cost O(s) for a subtree of size s; amortised update bounds must not be described as worst-case latency.

## Binary Trie lab

Route: `/labs/binary-trie`

The deterministic trace engine uses an eight-bit unsigned integer universe by default:
- Values are constrained to 0–255.
- Every key is represented with exactly eight bits, including leading zeroes.
- Insert, exact search and delete are traced bit by bit.
- Terminal markers distinguish stored keys from shared prefixes.
- Deletion prunes only empty, non-terminal nodes.
- The engine supports configurable widths from 4 to 12 bits for tests and future extension.

For key width W, insert/search/delete take O(W) time. An uncompressed trie can use O(nW) nodes in the worst case.

## X-Fast and Y-Fast boundaries

The theory explains:
- X-fast prefix hash tables at every bit depth, binary search over prefix levels, expected O(log W) predecessor/successor queries, O(W) expected updates and O(nW) space.
- Y-fast representative sampling, an X-fast index over representatives, balanced search-tree buckets of size proportional to W, expected O(log W) queries, expected amortised O(log W) updates and O(n) space.
- W = ceil(log2 U), so O(log W) = O(log log U).
- Hash-table expected-time assumptions and bucket split/merge invariants are part of the complexity claims.

The milestone deliberately does not claim an X-fast or Y-fast visualizer. A faithful implementation must model per-level prefix membership, ordered leaf links, representative sampling and bucket maintenance; a binary trie picture alone would not teach those algorithms.

## Supplemental practice mapping

The lab manifest adds a `supplementalPractice` section:
- Scapegoat tree: `/labs/scapegoat-tree`.
- Binary trie: `/labs/binary-trie`.
- Character trie reuse: `/labs/trie`, referencing `dsa-lesson-tr12`.

These are course-support labs. They are not additional official MCSL-209 sessions. The 20-session proposed learning sequence remains unchanged.

## Prerequisites

1. Scapegoat trees build on BST ordering and the balancing vocabulary from AVL/Red-Black trees.
2. Binary tries require binary representation and fixed-width unsigned integer ranges.
3. X-fast tries require binary tries and hash-table membership.
4. Y-fast tries require X-fast representatives plus balanced-tree bucket operations.

## Validation target

- Engine tests verify scapegoat selection, subtree rebuilds, whole-tree rebuild thresholds, BST ordering, parent pointers, node counts, duplicates, missing deletes, deterministic snapshots and invalid inputs.
- Binary-trie tests verify leading zeroes, terminal semantics, shared-prefix preservation, safe pruning, deterministic traces and width/value bounds.
- Curriculum tests verify Unit 11 lesson routes, canonical reused TR12 ID and supplemental practice while retaining exactly 20 proposed MCSL-209 sessions.
- Playwright tests cover course publication, lesson-to-lab links, Scapegoat rebuild playback, binary-trie rendering and narrow-screen layout.
- Full CI must pass lint, typecheck, unit tests, production build and Playwright on the exact PR head and again on main after merge.

## Boundaries

M35 does not claim to implement X-fast/Y-fast hash prefix indexes or Y-fast bucket splitting/merging. It does not claim that the repository's proposed MCSL-209 session sequence is official manual numbering. The existing character-trie lab is not relabelled as a binary trie.
