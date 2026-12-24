# DS05: Linked Lists and pointer-level lab

## Objective

Publish the Linked Lists lesson and pair it with a deterministic, step-by-step singly linked-list visualizer. The lab exposes node identity, head/tail references, next-pointer rewrites, traversal comparisons, and the invariants that make the structure a valid sequence.

## Lesson coverage

- Abstract sequence versus non-contiguous node representation.
- Singly linked-list prepend, append, indexed access, search, insert-after, delete, and reversal.
- Doubly linked-list bidirectional links and circular-list termination contracts.
- Exact preconditions behind O(1) local updates versus O(n) position lookup.
- Correctness invariants for reachability, acyclicity, size, head, and tail.
- Array versus linked-list locality and allocation trade-offs.
- LRU cache composition using a hash map plus doubly linked list.
- Assessment, failure modes, and references.

## Engine contract

createLinkedListTrace(operations):

- Supports append, prepend, insert-after, delete-first-match, search, and reverse.
- Uses stable node IDs and snapshots after each comparison or pointer update.
- Validates finite values, a maximum of 12 operations, and a maximum of 12 nodes.
- Checks that the reachable chain is acyclic, reachable-node count equals size, and the final reachable node equals tail.
- Does not mutate the caller's operation list.
- Trace history is teaching instrumentation; the underlying operation costs are explained separately in DS05.

## Lab contract

- Shows HEAD, TAIL, node values, and each node's next reference.
- Supports step forward/back, playback, pause, reset, replay, and speed control.
- Allows learners to append, prepend, delete the first matching value, search, and reverse.
- Uses a horizontally scrollable pointer diagram on narrow screens.

## Verification

- Unit tests cover mixed operations, reversal, empty/singleton transitions, missing values, deterministic snapshots, immutability, and invalid bounds.
- Playwright verifies the lesson-to-lab link, stepping, completion invariants, user operations, and narrow viewport layout.
- Curriculum metadata publishes DS05 with prerequisites DS01 and asymptotic analysis.
