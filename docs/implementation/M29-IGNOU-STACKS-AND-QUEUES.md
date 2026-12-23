# M29 — IGNOU MCS-208 Units 4 and 5: Stacks and Queues

**Status:** Implemented in the M29 feature branch; paired theory and practical work is delivered in one PR.
**Theory units:** MCS-208 Unit 4 (Stacks) and Unit 5 (Queues).
**Practical sessions:** MCSL-209 sessions 5, 6 and 7 in the proposed learning sequence.

## Theory delivered

| Syllabus outcome | Lesson | Evidence |
|---|---|---|
| Stack ADT and LIFO | Stacks and Multiple Stacks | Push, pop, peek, size, underflow and overflow contracts |
| Array stack | Stacks and Multiple Stacks | top-index invariant and bounded C implementation |
| Linked stack | Stacks and Multiple Stacks | Dynamic node allocation, top pointer and ownership |
| Multiple stacks | Stacks and Multiple Stacks | Two stacks growing toward each other in one array |
| Queue ADT and FIFO | Queues, Circular Queues, Deques and Priority Queues | Front/rear contract and FIFO invariants |
| Array and linked queues | Queues, Circular Queues, Deques and Priority Queues | Linear array, circular buffer and circular linked queue |
| Multiple queues | Queues, Circular Queues, Deques and Priority Queues | Shared value/next arrays and free-index list algorithm |
| Circular queues | Queues, Circular Queues, Deques and Priority Queues | Modulo indexing and linked tail-to-head closure |
| Priority queue | Queues, Circular Queues, Deques and Priority Queues | Higher numeric priority first; FIFO tie policy |
| Deque | Queues, Circular Queues, Deques and Priority Queues | Insert/remove at both ends and implementation trade-offs |

## Paired practicals

- **Session 5:** `/labs/ignou-stacks` — array stack, linked stack, and two stacks sharing one array.
- **Session 6:** `/labs/ignou-queues` — linear array queue, circular array queue and circular linked queue.
- **Session 7:** `/labs/ignou-queues` — multiple queues sharing bounded storage, deque and priority queue.

The visualizers use bounded deterministic traces. They do not execute arbitrary learner C code. Lessons include C implementation patterns and independent implementation exercises.

## Engine invariants and tests

Stack trace validation covers:
- LIFO order and top/size consistency.
- Empty underflow and fixed-capacity overflow.
- Two-stack shared capacity and collision condition.

Queue trace validation covers:
- FIFO order, empty/full transitions and occupancy.
- Linear queue false overflow when rear reaches the final slot despite free prefix slots.
- Circular buffer wrap-around and slot reuse.
- Circular linked queue tail-to-head closure.
- Shared capacity across two independent queues.
- Stable priority ordering for equal priorities.
- Deque operations at both ends.

## Limitations and non-goals

- Trace size is bounded to 12 items and 12 operations.
- Linked structures are bounded for visual playback; this is not a claim that linked stacks/queues have a fixed production capacity.
- Deque and priority-queue models use simple array-backed teaching representations. Alternative circular-buffer, doubly linked and heap implementations are discussed in theory.
- Multiple queues are modelled as two logical queues sharing a bounded pool; the lesson derives the free-list index-array representation.
- MCSL-209 session order is a proposed learning sequence pending reconciliation with the official lab manual.

## Validation

- Unit tests cover LIFO/FIFO semantics, overflow/underflow, false overflow, wrap-around, linked circular closure, deque ends, priority tie order and shared multi-queue capacity.
- Browser tests cover Unit 4/5 navigation, both labs, multiple-stack/queue modes and mobile layouts.
- Existing DSA routes and lesson count remain unchanged.
