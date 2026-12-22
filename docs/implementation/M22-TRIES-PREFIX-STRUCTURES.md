# M22: Tries and Prefix Structures

## Objective

Publish TR12, **Tries and Prefix Structures**, and pair it with a deterministic interactive trie visualizer.

## Prerequisites

- DS04 introduces strings and character sequences.
- TR01 introduces tree structure, roots, edges, and paths.
- TR12 derives prefix sharing, terminal markers, exact lookup, prefix lookup, deletion pruning, and child representation trade-offs.

## Trace engine

The trie engine supports:
- Insert a word and create only missing suffix nodes.
- Exact search, which requires a terminal endpoint.
- Prefix search, which only requires the path to exist.
- Delete a complete word, clearing its terminal marker and pruning only nodes that are no longer shared.
- Deterministic event snapshots, comparison/write counts, and bounded input validation.

The teaching model accepts lowercase ASCII a-z words up to 24 characters and at most 40 operations per trace. These limits keep the visual lab bounded; they are not claims about trie theory.

## Interactive lab

The Trie & Prefix Search lab renders the root, character edges, shared prefixes, and terminal markers. Its default trace inserts car, care, cat, and dog; performs exact and prefix queries; then deletes car while preserving care and cat. Learners can append custom operations.

## Validation

- Unit tests verify shared prefixes, terminal semantics, exact versus prefix lookup, safe deletion, pruning, deterministic snapshots, and invalid input handling.
- Browser tests verify TR12 publication and lab linking, catalogue discovery, operation trace semantics, custom input, and narrow-screen layout.
- Curriculum tests verify the published lesson count and the tree-module count.
- Existing DSA and lab regressions remain in CI.

## Boundaries

This milestone does not implement Unicode normalisation, ranked autocomplete, compressed radix edges, persistence, concurrent updates, or IP routing. Those require separate contracts and workload assumptions.
