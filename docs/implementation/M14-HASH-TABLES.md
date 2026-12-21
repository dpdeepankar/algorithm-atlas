# M14: Hash Tables and Hashing

## Objective

Model a hash table as an array plus a deterministic hash function and an explicit collision policy. Make collisions, probe sequences, deletion semantics, load factor, and resizing observable rather than hiding them behind a Map API.

## Hash function

The lab uses a deterministic 32-bit FNV-1a-style string hash and reduces its unsigned result modulo capacity. A production hash function must also consider adversarial keys, distribution, runtime cost, and language-specific hash randomization. This teaching hash is not a cryptographic primitive.

## Collision strategies

- **Separate chaining:** each array bucket owns a sequence of key/value entries. Colliding keys share a bucket; deletion removes only the matching entry.
- **Open addressing with linear probing:** each key occupies a table slot. On collision, inspect the next slot, wrapping around. Deletion writes a tombstone because converting a deleted slot to empty would break searches for keys inserted later in the same probe sequence.

## Load factor and resizing

Load factor is α = n/m, where n is the number of live entries and m is capacity. The lab grows the table before a new insertion would exceed α = 0.7, chooses a larger prime capacity, and reinserts all live entries. Rehashing is O(n) for that operation, but geometric growth makes insertion O(1) amortized under ordinary distribution assumptions.

## Complexity

| Operation | Expected | Worst case |
| --- | --- | --- |
| Search | O(1) | O(n) |
| Insert | O(1) amortized | O(n) |
| Delete | O(1) | O(n) |
| Rehash | O(n) | O(n) |

Space is O(m + n) for chaining and O(m) for open addressing. These bounds assume a reasonable hash distribution; adversarial collisions can destroy expected constant-time behavior.

## Boundaries

The visualizer accepts string keys up to 40 characters, string values up to 80 characters, 1–30 operations, and initial capacities from 3 to 31. The table grows up to a bounded visualized capacity. It is a deterministic educational model, not a concurrent or adversarially hardened production map.

## Verification

Tests cover collision behavior, both strategies, updates, successful and unsuccessful lookup, deletion, tombstones, resizing, load factor, deterministic hashing, immutable snapshots, and invalid inputs.
