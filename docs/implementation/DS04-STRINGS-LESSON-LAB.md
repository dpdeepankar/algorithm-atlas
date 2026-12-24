# DS04: Strings and naive substring-search lab

## Objective

Publish the Strings lesson and pair it with a deterministic, step-by-step naive substring-search visualisation. The lab reinforces indexing, equality, mismatch handling, and worst-case comparison growth without prematurely teaching KMP.

## Lesson coverage

- String as a sequence and the distinction between bytes, UTF-16 code units, Unicode code points, and grapheme clusters.
- Immutable string trade-offs and repeated concatenation cost.
- Operation cost model for indexing, traversal, comparison, concatenation, substring extraction, and naive search.
- Derivation and loop invariants for naive substring search.
- Unicode normalisation, case folding, and offset contracts.
- Failure modes, implementation decisions, assessment, and primary references.

## Engine contract

createNaiveStringSearchTrace(text, pattern):

- Iterates Unicode code points using Array.from, not UTF-16 code units.
- Records deterministic comparison events and the candidate alignment.
- Shifts the pattern by one after mismatch and returns the first match.
- Rejects empty text/pattern and caps visualised input at 60 text and 20 pattern code points.
- Reports O((n - m + 1)m) worst-case comparisons and O(1) algorithm auxiliary space. Trace history is instrumentation overhead.

This code-point model is deliberately not grapheme-aware. The lesson explains why UI cursor movement and visible-character operations need a separate segmentation contract.

## Verification

- Unit tests cover first match, overlapping candidates, mismatch shifts, no match, pattern longer than text, supplementary Unicode code points, and invalid bounds.
- Playwright verifies the lesson-to-lab link, deterministic stepping, successful search, replay, and invalid pattern handling.
- Curriculum metadata marks DS04 published and keeps its prerequisite on the Arrays lesson.
