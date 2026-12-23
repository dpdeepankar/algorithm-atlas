# M28 — IGNOU MCS-208 Unit 3: Lists and Skip Lists

**Status:** Implemented in the M28 feature branch; paired theory and practical work is delivered in one PR.
**Theory unit:** MCS-208 Unit 3 — Lists.
**Practical sessions:** MCSL-209 sessions 2, 3 and 4 in the proposed learning sequence.

## Theory delivered

| Syllabus outcome | Lesson | Evidence |
|---|---|---|
| List ADT and operations | List ADT and Array Implementation | Operation contract, zero-based index rules and invariants |
| Array implementation | List ADT and Array Implementation | C insertion/deletion, shifting and amortized append |
| Linked-list implementation | Singly, Doubly and Circular Linked Lists | Node representation, pointer mutation and ownership |
| Doubly linked lists | Singly, Doubly and Circular Linked Lists | Reciprocal previous/next invariants and C insertion |
| Circular linked lists | Singly, Doubly and Circular Linked Lists | Circular singly/doubly closure, empty and singleton cases |
| Skip lists | Skip Lists | Multi-level search, predecessor updates, promotion and expected/worst-case analysis |
| Applications | All three Unit 3 lessons | Representation selection and practical comparison |

## Paired practicals

- **Session 2:** `/labs/ignou-linked-lists` — array-backed and singly linked list operations.
- **Session 3:** `/labs/ignou-linked-lists` — doubly, circular singly and circular doubly linked representations.
- **Session 4:** `/labs/ignou-skip-list` — deterministic seeded promotion, top-down search, insertion and deletion.

The visualizers operate on bounded, deterministic models. They do not execute arbitrary C code. Lessons include C implementation patterns and independent implementation exercises.

## Engine invariants and tests

The list engine validates:
- Logical size equals reachable element count.
- Head and tail match the first and final logical nodes.
- Linear lists terminate at null.
- Circular lists close tail-to-head.
- Doubly linked lists maintain reciprocal previous/next references.
- Array-list logical order remains correct after insertion, deletion and reversal.

The skip-list engine validates sorted levels and nested membership: every key at level i is present at all lower levels. Promotion is seeded and deterministic for reproducible teaching traces; this is explicitly distinguished from independent random promotion in a production skip list.

## Limitations and non-goals

- The skip-list teaching engine uses a bounded deterministic hash-based promotion function, not a production random-number generator.
- The trace limit is 12 list elements and 12 operations to keep visual playback readable.
- The lab does not claim worst-case logarithmic skip-list complexity.
- MCSL-209 session ordering is a proposed mapping and remains subject to reconciliation with the official lab manual.

## Validation

- Unit tests cover all five list representations, empty/singleton cases, mutation invariants, skip-list level nesting, reproducibility, duplicate keys and invalid inputs.
- Browser tests cover Unit 3 course/lesson navigation and both practical labs.
- Existing DSA course routes and published lesson count remain unchanged.
