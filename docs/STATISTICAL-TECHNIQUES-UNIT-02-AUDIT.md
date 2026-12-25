# Unit 2 teaching audit and rewrite plan

**Audit basis:** the four published Unit 2 lesson files at main commit `81ffff15737acbce90b2a166dd85d6bf6c323f24`.

This is an editorial audit, not a mathematical certification. All four lessons currently contain three worked examples and at least five numbered practice prompts with worked answer checks. That structural presence does not by itself meet the teaching standard.

## Inventory

| Lesson | Approx. words | Worked examples | Practice prompts | Initial finding |
|---|---:|---:|---:|---|
| Probability Concepts | 1,017 | 3 | 5 | Core ideas are present, but the opening service-rate example moves quickly from an observed proportion to a future probability. The representativeness and process-stability assumptions need a fuller explanation. |
| Sample Spaces, Events and Probability Axioms | 1,079 | 3 | 5 | Clear set language and axioms. The reliability example needs a more explicit independence check and a fuller explanation of why the complement is easier. |
| Counting Techniques for Probability | 1,064 | 3 | 5 | Good order/repetition decision path. The factorial cancellation and repeated-object reasoning are compressed; the card-hand probability needs a clearer explanation of why combinations form both counts. |
| Conditional Probability and Independence | 1,183 | 3 | 5 | Broad coverage including Bayes' rule. The base-rate example is useful, but the distinction between sensitivity, false-positive rate and posterior probability needs a more visual frequency interpretation. |

## Overlap and sequence findings

1. **Probability Concepts** and **Sample Spaces, Events and Probability Axioms** both teach the equally-likely shortcut, complement rule and addition rule. The first should focus on interpreting probability, defining trials and outcomes, and selecting elementary rules. The second should own set notation, axioms, event algebra, disjointness and exhaustive events. Shared rules should be introduced once and cross-linked rather than independently re-explained.
2. **Counting Techniques** depends on a well-defined sample space and the equally-likely model. Its prerequisite links should point to both probability foundations and sample-space/event algebra. The lesson should make explicit that counting ratios are invalid when elementary outcomes are not equally likely.
3. **Conditional Probability and Independence** uses intersection and complement notation from the event-algebra lesson. It should link directly to that lesson and explain the changed reference group before presenting Bayes' rule.
4. The current four lessons have a consistent broad structure, but their worked examples often compress several arithmetic steps into one line. Expand the reasoning, not the word count: show why the denominator or counting method is chosen, expose intermediate arithmetic, and interpret the answer in context.

## Mathematical review notes

- The service-desk proportion is an observed sample rate. Treating it as a future-event probability requires a representative sample and a sufficiently stable process; it is not automatically a classical equally-likely probability.
- The two-component reliability calculation is valid only under independence. Shared causes such as power, network or environmental failure invalidate the product assumption.
- The two-draw examples correctly change the second-draw denominator when sampling is without replacement. Retain an explicit branch-by-branch explanation.
- The diagnostic-test example correctly distinguishes a positive-test rate among affected people from the probability of the condition after a positive result. Expand with a natural-frequency table so the base-rate effect is visible.
- Counting examples should state whether objects are distinct, whether order matters, and whether replacement is allowed before selecting a formula.

## Rewrite sequence

### Batch A: probability foundations (paired lessons)
- Rewrite **Probability Concepts** to own probability as a model, random experiments, outcomes, empirical proportions, equally likely outcomes and the first method-selection decisions.
- Rewrite **Sample Spaces, Events and Probability Axioms** to own complete sample spaces, set operations, axioms, disjoint/exhaustive events and addition/complement rules.
- Remove duplicated teaching while retaining useful cross-links and all stable lesson IDs, slugs and routes.

### Batch B: counting and conditional reasoning (paired lessons)
- Rewrite **Counting Techniques for Probability** with a clear decision tree for stages, order, replacement and indistinguishable repeats.
- Rewrite **Conditional Probability and Independence** with tree diagrams, reference-group reasoning, total probability and Bayes' rule using both probabilities and natural frequencies.

Each lesson must retain at least three genuinely complete worked examples and five independent questions with worked answers. Every new term must be defined before use. Add mathematical regression tests for the numerical examples and browser checks for rendered mathematics, route stability and narrow layouts.

## Scope safeguards

- No lesson or module identifiers, slugs, routes, sequence numbers or progress aliases are changed.
- No learner-facing institution, degree, semester, board, course code or source-syllabus identity is introduced.
- No mock-exam mode, readiness/mastery tracking or learner-performance telemetry.
- No practical/lab work is added ahead of theory.
- DSA files and behaviour remain untouched.
