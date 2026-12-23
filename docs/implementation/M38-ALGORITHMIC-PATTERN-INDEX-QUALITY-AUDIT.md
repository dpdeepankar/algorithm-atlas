# M38 — Algorithmic Pattern Index Quality Audit

## Scope

Red-team the 20-record independent algorithmic-pattern index retained by M37. This milestone corrects factual field-placement defects and adds regression checks. It does not expand the DSA lesson count or create labs ahead of theory.

## Findings corrected

- AP-BS-06 placed a lower-bound example in the complexity field and a lesson identifier in progressive practice.
- AP-MQ-08 placed a next-greater-element example in the complexity field and a lesson identifier in progressive practice; its practice list also repeated the same task.
- AP-BM-17 placed bit-operation examples in the complexity field and a lesson identifier in progressive practice; its practice list repeated the same task.

The affected complexity fields now state explicit asymptotic bounds and assumptions. Practice fields now contain distinct learner actions.

## Regression coverage

The pattern tests now require:
- An asymptotic complexity expression in every complexity field.
- No lesson IDs inside progressive-practice text.
- No duplicate progressive-practice entries.
- No duplicate worked examples.

Existing stable IDs, sequence numbers, theory links, and the 20-pattern scope remain unchanged.

## Remaining curriculum gap

AP-BM-17 itself documents that bit manipulation has no dedicated theory lesson. The current references are prerequisite context, not complete coverage. A future paired lesson-and-practical milestone should teach fixed-width integer semantics, signedness, shifts, masks, bit operations, subset enumeration, and bitmask DP. Do not claim this gap is closed by the index repair.

## Validation

Run lint, typecheck, unit tests, production build, and Playwright on this exact PR head. Merge only when all required checks pass.
