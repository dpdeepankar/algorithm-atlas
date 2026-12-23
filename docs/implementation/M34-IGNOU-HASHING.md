# M34 — IGNOU MCS-208 Unit 10: Hashing

**Delivery:** Three IGNOU-specific theory lessons; existing hash-table practical extended with explicit home-index mapping and double hashing.
**Official syllabus source:** IGNOU BCA_NEW Programme Guide, Version 2.0 (July 2026), MCS-208 Unit 10.
**Practical traceability:** Repository session 10 is a proposed learning-sequence index for the Data Structures Programming track, not a claim about official manual numbering.

## Official Unit 10 outcomes

The current syllabus map records:
- Hashing introduction.
- Index mapping.
- Collision handling.
- Double hashing.
- Load factor.
- Rehashing.

The programme guide confirms the 10-session Data Structures Programming track in MCSL-209. The exact current official session-wise practical manual was not located in eGyanKosh during this milestone. The repository's session 10 mapping remains proposed.

Source:
- [IGNOU BCA_NEW Programme Guide, Version 2.0 (July 2026)](https://egyankosh.ac.in/bitstream/123456789/124490/1/Programme%20Guide%20%281%29.pdf)

## Theory delivered

| Outcome | IGNOU lesson | Reused DSA theory |
|---|---|---|
| Hash functions and index mapping | Hash Functions and Index Mapping | dsa-lesson-ds08 |
| Collision handling and double hashing | Collision Resolution and Double Hashing | dsa-lesson-ds09 |
| Load factor, tombstones and rehashing | Load Factor and Rehashing | dsa-lesson-ds10 |

The lessons map MCS-208 outcomes to the existing DSA core; they do not duplicate the 64-lesson DSA curriculum.

## Practical extension

Existing lab: /labs/hash-table

The lab now supports:
- Separate chaining.
- Open addressing with linear probing.
- Open addressing with double hashing.
- Explicit home-index events showing the primary hash result and, for double hashing, the secondary step.
- Tombstones, live load factor, used load factor, same-capacity cleanup, geometric growth and shrink.
- Rehashing that reinserts every live key using the active collision strategy.

## Double-hashing invariant

For prime capacity \(m\), the second hash chooses a step in \(1,\ldots,m-1\). Every such step is coprime to \(m\), so the sequence

\[
(h_1(k)+i\cdot h_2(k))\bmod m
\]

can visit every slot. The implementation uses a distinct deterministic secondary hash; it is a teaching hash, not a cryptographic primitive.

## Correctness and maintenance boundaries

- Home-index mapping is separate from collision policy.
- A tombstone is not an empty slot during lookup.
- Insertion remembers the first tombstone but continues probing to avoid duplicate keys.
- Rehashing changes indices and therefore reinserts live entries; copying old slot positions is incorrect.
- Growth and shrink use separate thresholds to reduce resize thrashing.
- Live load \(n/m\) differs from used load \((n+d)/m\), where \(d\) is tombstones.
- Expected \(O(1)\) operations are conditional; worst-case operations remain \(O(n)\).
- The FNV-1a-style primary hash and DJB2-style secondary hash are deterministic teaching functions, not password hashing or protection against adversarial inputs.

## Proposed practical sequence

- 10: Hash functions, index mapping, collision resolution, double hashing, load factor and rehashing.

This is a proposed repository learning sequence. Do not treat it as an official manual session number until the full current MCSL-209 manual is verified.

## Validation

- Engine tests cover distinct secondary steps for colliding keys, coprime probe steps, tombstone-safe lookup, rehash preservation, all-strategy occupancy invariants, and invalid inputs.
- Curriculum tests cover Unit 10 routes, canonical reused DSA lesson IDs and proposed session mapping.
- Playwright tests cover Unit 10 lesson/lab links, home-index events, double-hashing strategy selection, end-to-end operations and deletion.
- Full CI must pass lint, typecheck, unit tests, production build and Playwright on the exact PR head and again on main after merge.

## Boundaries

M34 does not claim to implement cryptographic hashing, cuckoo hashing, hopscotch hashing, extendible hashing or disk-backed dynamic hashing. The existing visualizer models in-memory hash tables and their maintenance policies.
