# Unified DSA Curriculum Migration Record

**Status:** Migration completed. The repository exposes one DSA course, one ordered curriculum, one progress model and one search catalog. This record documents the architecture and compatibility decisions without reproducing retired course branding.

## Canonical architecture

- `content/courses/dsa/manifest.json` is the sole published curriculum manifest.
- Current verified baseline: **76 published lessons across 11 modules and five domains**.
- All 64 original DSA lesson identifiers remain published; 12 additional lessons cover distinct outcomes not sufficiently taught by the original sequence, including bit manipulation.
- Overlapping concepts are consolidated into canonical lessons and are not duplicated as parallel tracks.
- `content/courses/dsa/academic-coverage-map.json` maps **13 coverage groups** to canonical lessons.
- The independent 20-pattern index remains a companion reference discoverable from DSA.
- `content/courses/dsa/lab-manifest.json` registers **20 practicals** against canonical theory lesson identifiers.

## Compatibility and persistence

- Twenty-nine historical lesson identifiers map to canonical DSA identifiers.
- Twenty-nine historical lesson URLs resolve to canonical DSA routes through compatibility aliases.
- The retired course entry point redirects to `/courses/dsa`; compatibility route strings are confined to routing and regression tests.
- Historical practical URL slugs redirect to neutral practical routes.
- Existing local-storage schema remains version 1. Known aliases are canonicalised while unknown identifiers are retained.
- The two preserved legacy DSA MDX files remain in the repository: `f03-asymptotic-analysis.mdx` and `f05-correctness-and-invariants.mdx`.

## Practical and academic boundaries

- Practicals are part of the same DSA experience and must follow their prerequisite theory.
- The 20 registered practicals are repository learning experiences, not a claim of exact official manual session numbering.
- The complete official practical manual mapping has not been verified. No session-number equivalence is asserted.

## Verification record

The M37 structural audit verified all 75 content paths, prerequisite closure and acyclicity, unique lesson identifiers, all 29 aliases, all 12 coverage groups, all 18 practical lesson references and lab paths, preservation of the 64 original identifiers, and retention of both legacy MDX files. M39 subsequently added the bit-manipulation lesson and practical, bringing the baseline to 76 lessons, 11 modules, 13 coverage groups and 19 practicals. M42 then added the dynamic-programming practical, bringing the current registry to 20 practicals without changing the 76-lesson count. The M39 exact-head CI and subsequent main CI passed, including Playwright; the M42 and subsequent milestones were separately validated.

M40 is conducting a lesson-depth and prerequisite audit across all 76 published lessons. The structural screen checks content paths, word counts, heading structure and the presence of teaching signals; it is not treated as a substitute for semantic review of proofs, examples or technical correctness. Candidate gaps and follow-up evidence are recorded in `docs/DSA-LESSON-DEPTH-AUDIT.md`.

## Ongoing quality gates

- Keep the DSA manifest and search catalog as the single source of learner-facing curriculum records.
- Keep all practicals linked to prerequisite theory and test boundary cases in the deterministic engines.
- Preserve progress and bookmarks across canonicalisation without discarding unknown stored identifiers.
- Keep compatibility aliases internal; learner-facing course names, labels, lesson content and active documentation use only the unified DSA identity.
- Run lint, typecheck, unit tests, production build and Playwright for every change and on main after merge.


## M48 registry reconciliation

The current lab manifest contains 20 registered practicals: the 19-practical M41/M39 baseline plus the dynamic-programming practical added in M42. All 20 remain `in-progress`; route registration and theory linkage are not sufficient evidence to mark a practical complete. The independent pattern index remains exactly 20 records and is separately tested. M48 adds an explicit registry-count regression assertion so documentation and manifest drift cannot silently recur.
