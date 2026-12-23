# M36 — IGNOU Unit 12: File Structures

## Scope
Unit 12 outcomes: file terminology, file organisation, sequential files and their operations/limitations/uses, direct file organisation, and indexed-sequential organisation.

## Lessons
1. File Concepts and Organisation — fields, records, keys, blocks, file operations, access patterns and organisation taxonomy.
2. Sequential and Direct File Organisation — pile and sorted sequential files, insert/delete/update/retrieval, transaction-log merge, direct addressing and collision handling.
3. Indexed-Sequential File Organisation — sparse and hierarchical indexes, static versus dynamic maintenance, data/index separation and workload trade-offs.

## Paired practical
`/labs/file-organization` applies lookup, insert, update and delete operations against pile, sorted sequential, direct/hash and indexed-sequential strategies. It reports record comparisons, block reads, block writes and overflow/probe traversals. Counts are deterministic instructional estimates, not real filesystem measurements. The overflow/probing policy is an explicit teaching model.

## Correctness contract
- Same valid workload preserves the same logical records across all strategies.
- Keys remain unique; failed lookups do not mutate data.
- Direct collisions never silently overwrite an existing key.
- Sorted records remain ordered after mutations.
- Sparse index entries point to the first key of their data block.
- The simulator does not claim to model OS page cache, database buffer pools or physical device behaviour.

## Academic boundary
This is supplemental Unit 12 practice, not an official numbered MCSL-209 manual session. The repository's 20-session index remains a proposed sequence pending complete verification against the current official manual.

## References
- IGNOU MCS-208 Unit 12 — File Structures: https://egyankosh.ac.in/bitstream/123456789/87549/1/Unit-12.pdf
- IGNOU BCA_NEW Programme Guide, Version 2.0 (July 2026): https://egyankosh.ac.in/bitstream/123456789/124490/1/Programme%20Guide%20%281%29.pdf
