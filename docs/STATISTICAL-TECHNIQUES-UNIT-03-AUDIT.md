# Unit 3: Probability Distributions — Teaching Audit

**Audit base:** `8287caf013633af72116ee4a39c34d4f41f530e9`  
**Standard:** `docs/STATISTICAL-TECHNIQUES-TEACHING-STANDARD.md`

## Scope and method

All four published Unit 3 lesson files were fetched from the audited main commit. Word counts use whitespace tokenisation. Worked examples and numbered practice items were counted from their actual headings and sections, not inferred from module descriptions.

## Findings

| Lesson | Words | Worked examples | Independent questions | Initial finding |
|---|---:|---:|---:|---|
| Probability Distributions | 1,049 | 3 | 5 | Slightly below the 1,100-word structural floor; overlaps with the next lesson on random variables and PMF/PDF |
| Random Variables, Expectation and Variance | 1,044 | 3 | 5 | Slightly below floor; PMF/PDF definitions repeat the preceding lesson; needs deeper derivation and interpretation of variance |
| Binomial and Poisson Distributions | 1,037 | 3 | 5 | Below floor; needs more explicit model-selection reasoning, assumptions, edge cases and distinction between exact Poisson and approximation |
| Uniform and Normal Distributions | 1,047 | 3 | 5 | Below floor; needs deeper tail/interval reasoning, continuity and normal-approximation conditions |

All four files have a real-world opening, learning outcomes, three example headings, five numbered independent-practice questions, worked answer checks and a takeaway. These structural elements do not establish that every worked calculation is mathematically correct; independent calculation review remains required.

## Coverage and overlap

1. The opening lesson introduces random variables, discrete/continuous variables and PMF/PDF.
2. The expectation-and-variance lesson repeats the random-variable and PMF/PDF foundations. The rewrite should make the first lesson responsible for variable types and valid probability models, and the second responsible for probability-weighted summaries, transformations and spread.
3. The binomial/Poisson lesson should distinguish a fixed number of independent, equal-probability trials from event counts over an interval, and should make rate scaling and approximation conditions explicit.
4. The uniform/normal lesson should distinguish density from point probability, show standardisation and tail subtraction carefully, and explain when a normal model or approximation is unsafe.

## Rewrite plan

Use two coherent paired batches while preserving all current lesson IDs, slugs, content paths and prerequisite links.

### Batch A — Random variables and their summaries
- Probability Distributions: focus on mapping outcomes to numerical variables, discrete versus continuous values, PMF/PDF/CDF interpretation and validating a distribution.
- Random Variables, Expectation and Variance: focus on weighted long-run averages, variance as expected squared distance, standard deviation, linear transformations and covariance-aware combinations.

### Batch B — Common distribution models
- Binomial and Poisson Distributions: derive the model conditions, calculate exact and cumulative probabilities, scale rates and explain approximation boundaries.
- Uniform and Normal Distributions: derive interval probabilities from area, standardise with z-scores, calculate tails and intervals, and check model/approximation fit.

Each rewritten lesson must retain at least three fully worked examples and five independent questions with complete worked checks, while adding meaningful reasoning rather than padding. Review all arithmetic independently and render the pages in the browser before merge.

## Safeguards

- Preserve existing lesson IDs, slugs, sequence, routes and prerequisite relationships.
- Keep learner-facing copy institution-neutral.
- No mock exams, mastery/readiness tracking or learner performance telemetry.
- No practical or calculator work ahead of the theory.
- DSA milestones remain paused.
