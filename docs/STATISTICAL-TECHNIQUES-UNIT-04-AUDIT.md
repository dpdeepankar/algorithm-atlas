# Statistical Techniques Unit 4 Teaching Audit

## Scope

All four published Unit 4 lessons were reviewed against `docs/STATISTICAL-TECHNIQUES-TEACHING-STANDARD.md`. Existing lesson IDs, slugs, content paths, ordering and prerequisite IDs are retained. The first lesson's display title and summary now describe sampling design rather than repeating the sampling-distribution derivation.

## Before-and-after teaching responsibilities

| Lesson | Distinct responsibility after rewrite |
|---|---|
| Population, Samples and Sampling Design | Define target population, sampling unit and frame; compare simple random, systematic, stratified, cluster and convenience selection; explain coverage and weighting |
| Sampling Distributions and Standard Error | Define repeated-sampling behaviour; derive mean and variance of the sample mean; calculate standard error and finite-population correction; explain covariance |
| Standard Error and the Central Limit Theorem | Explain the CLT, standardisation, approximation conditions, skewness, heavy tails, dependence and why CLT does not repair bias |
| Student's t, Chi-Square and F Distributions | Choose the reference distribution, calculate statistics and degrees of freedom, distinguish variance and categorical chi-square procedures, and interpret omnibus ANOVA |

## Overlap found and resolved

The original first and second lessons both defined population, sample, parameter, statistic and sampling distribution, then repeated the same standard-error formula and sample-size example. The first lesson now owns population definition, sampling frame, selection design, coverage and weights. It introduces the three distribution terms only as a bridge. The second lesson owns repeated-sample variability, derivation of the sample-mean variance, standard error and finite-population correction.

The CLT lesson now focuses on the shape and conditions of the sampling distribution rather than re-teaching the standard-error derivation. The final lesson focuses on reference-distribution choice and degrees of freedom rather than repeating the CLT.

## Structural measurements

Word counts include headings, formulas and practice content. These are structural indicators, not proof of mathematical quality.

| Lesson | Words | Fully worked examples | Independent questions |
|---|---:|---:|---:|
| Population, Samples and Sampling Design | 1,482 | 3 | 5 |
| Sampling Distributions and Standard Error | 1,156 | 3 | 5 |
| Standard Error and the Central Limit Theorem | 1,144 | 3 | 5 |
| Student's t, Chi-Square and F Distributions | 1,411 | 3 | 5 |

## Calculation review references

The rewrite includes reproducible calculations for:

- Weighted stratified mean: 0.9(400) + 0.1(700) = 430.
- Standard error: 12 / sqrt(36) = 2.
- Estimated standard error: 30 / sqrt(144) = 2.5.
- Finite-population correction: (8 / sqrt(50)) sqrt(150 / 199), approximately 0.9825.
- Standardised sample mean: (104 - 100) / (20 / sqrt(100)) = 2.
- One-sample t statistic: (52 - 50) / (8 / sqrt(16)) = 1, df = 15.
- Normal-population variance statistic: 11(25) / 16 = 17.1875, df = 11.
- One-way ANOVA: 48 / 12 = 4, df = (2, 27).
- Categorical goodness-of-fit: 100/20 + 0 + 100/20 = 10, df = 2.

The numerical regression test independently checks these reference values. Mathematical assumptions are stated beside the relevant procedures, including independence, finite-population sampling, normality for exact variance inference, adequate expected counts for categorical chi-square approximations, and ANOVA error assumptions.

## Safeguards

- No lesson ID, slug, content path or prerequisite ID is changed.
- No question-bank provenance is added or altered.
- No institution or source-syllabus identity is introduced into learner-facing content.
- No mock exam, readiness/mastery tracking or learner telemetry is introduced.
- No practical is added ahead of theory.
- No DSA file is changed.

## Remaining validation

The PR must still pass lint, typecheck, unit tests, production build and Playwright on its exact head SHA. Rendered equation, responsive layout, route and accessibility checks remain part of the CI and subsequent course-wide audit.

## Question-bank provenance update

The official June 2026 paper was directly opened and inspected. Its Section A, Question 6(i) asks for a short note on the t-test. Unit 4 now contains a paraphrased practice item `st-u04-q08` with provenance `pyq-2026-jun`, question number `6`, a complete explanation, an illustrative calculation and targeted remediation. The changed numerical illustration is instructional scaffolding, not a verbatim reproduction.

The question-bank file was recounted after the addition: 92 questions total, 34 PYQ-derived and 58 curriculum extensions. Unit 4 contains 8 questions. Other questions from the same June 2026 paper map to other units and are intentionally left for those units' own milestones.
