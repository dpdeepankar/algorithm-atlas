# M14: Hash Tables and Hashing

## Learning alignment

This lab is the interactive companion to the published DSA lessons:

- **DS08 Hashing Fundamentals:** key-to-index mapping, deterministic hash computation, equality checks, collisions, distribution, and the conditional nature of expected O(1).
- **DS09 Collision Resolution:** separate chaining, linear probing, deterministic probe sequences, key comparisons, and tombstone correctness.
- **DS10 Hash Table Engineering:** live versus used occupancy, geometric growth, rehashing, tombstone cleanup, shrink hysteresis, and amortized versus worst-case cost.

The lab intentionally implements two collision strategies: separate chaining and linear probing. Quadratic probing and double hashing remain theoretical comparisons in DS09; they are not partially implemented here because the visualiser focuses on fully traceable, invariant-checked strategies.

## Model and hash function

The engine uses a deterministic 32-bit FNV-1a-style string hash and reduces the unsigned result modulo the current capacity. This is a teaching hash, not a cryptographic primitive and not a production recommendation. Equality is confirmed by comparing stored keys; equal hash indices do not imply equal keys.

Initial capacity must be prime and between 3 and 31. Growth chooses the next prime after approximately doubling capacity. The maximum visualised capacity is 127. Inputs are bounded to 40 operations, 40-character keys, and 80-character values so traces remain readable.

## Collision strategies

### Separate chaining

Each bucket stores zero or more key/value entries. Lookup compares entries in the selected chain. Insertion updates an existing equal key instead of creating a duplicate logical key. Deletion removes only the matching entry. The implementation reports zero tombstones for this strategy.

### Linear probing

Entries occupy table slots. A collision advances to the next slot, wrapping around. The probe sequence is bounded by capacity, so a full table cannot cause an infinite loop.

Open-addressing slots have three states:

- `null`: NEVER_USED. An unsuccessful lookup may stop here.
- An entry: OCCUPIED. Compare the stored key.
- `"deleted"`: DELETED. Remember the slot as a possible insertion location, but continue probing because a matching key may appear later in the sequence.

A new insertion reuses the first remembered tombstone only after lookup has established that the key does not already exist.

## Occupancy and maintenance

For capacity `m`, live entries `n`, and tombstones `d`:

- Live load factor: `alpha_live = n / m`.
- Used load factor: `alpha_used = (n + d) / m`.

The engine uses a 0.70 high-water mark and 0.20 low-water mark. These are educational policy choices, not universal production constants.

Before inserting a new key:

1. If projected live load exceeds 0.70, grow geometrically and rehash every live entry.
2. Otherwise, if linear probing's projected used load exceeds 0.70, rebuild at the same capacity to discard tombstones.
3. Insert the new key after maintenance and re-evaluate its probe sequence against the new table.

After deletion:

1. If capacity is above the initial minimum and live load falls below 0.20, shrink to a smaller prime capacity, never below the initial capacity.
2. Otherwise, if tombstones occupy at least 25% of capacity, rebuild at the same capacity.
3. Rebuilds preserve every live key/value pair and reset tombstones to zero.

Growth and shrink thresholds are deliberately separated. This hysteresis prevents a small number of alternating insertions and deletions from repeatedly reversing the last resize.

## Complexity and guarantees

| Operation | Expected model | Worst case |
| --- | --- | --- |
| Lookup | O(1) under adequate distribution and controlled occupancy | O(n) |
| Insert without rebuild | O(1) expected | O(n) |
| Insert with rebuild | O(n) for that operation | O(n) |
| Delete | O(1) expected | O(n) |
| Rehash | O(n + m) including table initialisation | O(n + m) |

The engine's counters expose key comparisons and writes in the trace. They are educational operation counters, not a wall-clock benchmark. Hashing a string of length L itself costs O(L) when its characters are processed. The model is single-threaded and does not claim concurrent-map safety, cryptographic collision resistance, or worst-case constant latency.

## Invariants exercised by the tests

- Every live key is retrievable and maps to exactly one logical entry.
- Updating an existing key does not increase live size.
- A tombstone does not terminate an open-addressing lookup.
- A NEVER_USED slot may terminate an unsuccessful probe sequence.
- Live size and tombstone count reflect the slot states.
- `usedLoadFactor = (size + tombstones) / capacity`.
- Rehashing preserves all live entries and removes all tombstones.
- Shrinking never crosses the configured minimum capacity.
- Every probe sequence terminates within at most capacity inspected slots.
- Input operations are not mutated and trace snapshots are independent.

## Browser experience

The lab provides strategy selection, deterministic event playback, previous/next stepping, pause, replay, reset, playback speed, active bucket/slot highlighting, key-comparison counts, capacity, live load, used load, and tombstone counts. The default trace demonstrates collision handling, value replacement, lookup, deletion, and a failed lookup. Lifecycle edge cases are covered by engine tests so the short default trace remains legible.

## Verification

Unit coverage includes collisions, updates, deletion reachability, live/used occupancy, same-capacity cleanup, geometric growth and rehash preservation, shrink hysteresis, invalid capacities, bounded inputs, and input immutability. Playwright coverage checks catalogue registration, route rendering, playback, strategy switching, and a narrow viewport.
