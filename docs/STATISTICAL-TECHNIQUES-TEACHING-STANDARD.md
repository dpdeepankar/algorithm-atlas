# Statistical Techniques: Teaching and Content Standard

This document defines the learner-facing standard for all 14 units and 40 published lessons. It is an editorial and quality standard, not learner-facing course content.

## Teaching goal

A learner who has never studied statistics should be able to understand the question, follow the reasoning, reproduce the calculation and explain the result in plain English. Mathematical correctness is mandatory, but a formula by itself is not a lesson.

## Required lesson structure

Every lesson should contain the following elements, adapted to the topic rather than copied mechanically.

1. **Start with a real question.** Introduce a familiar situation and explain why the concept is useful.
2. **What the learner will be able to do.** State clear outcomes using actions such as calculate, compare, choose, interpret or explain.
3. **Build the idea before the formula.** Explain the intuition in ordinary language. Define every new technical term when it first appears.
4. **Show the notation.** Explain what each symbol means, what unit it has and what the formula calculates.
5. **Work through examples.** Include at least three fully solved examples. Use different data or situations where possible. Show the setup, each calculation step, the reason for the step and the meaning of the answer.
6. **Show how to choose the method.** Explain when the method applies, what assumptions it needs and when another method is safer.
7. **Expose common mistakes.** Explain why a tempting incorrect approach fails and how to avoid it.
8. **Give independent practice.** Include at least five questions that move from basic understanding to calculation and interpretation.
9. **Provide answer checks.** Give worked answers or link to complete solutions so learners can find and correct mistakes.
10. **Close with the takeaway.** Summarise the decision or mental model the learner should retain.

## Language rules

- Use plain, direct English and short sentences.
- Prefer familiar examples from work, shopping, travel, surveys, service operations, quality checks and everyday decisions.
- Explain a technical term in simple words before using it repeatedly.
- Do not use unexplained abbreviations or symbols.
- Avoid compressed textbook phrases when a full sentence would be clearer.
- Do not hide reasoning behind phrases such as "it is obvious" or "by inspection".
- Explain why a step is performed, not only what calculation to enter.
- Use consistent names and units throughout each example.
- Do not oversimplify the mathematics or remove assumptions to make a topic sound easier.

## Worked-example standard

A solved example must be reproducible by a learner. It should show:

- The question and the supplied information.
- The method selected and why it fits.
- The formula, with symbols explained.
- Values substituted into the formula.
- Intermediate arithmetic, not only the final answer.
- The final answer with units where applicable.
- A sentence interpreting the answer in the original situation.
- A short note about any assumption or approximation.

Use at least three worked examples in every lesson: a very small beginner example, a familiar real-world example and a more involved calculation. For a major method, include examples that demonstrate a common variation or decision. Each lesson must also include at least five independent-practice questions and worked answers or complete linked solutions.

## Mathematical and statistical review

Reviewers must check:

- Arithmetic, algebra, notation and rounding.
- Whether the correct population or sample formula is used.
- Whether class boundaries, frequencies, weights and degrees of freedom are correct.
- Whether the method's assumptions match the example.
- Whether an estimate is clearly labelled as an estimate.
- Whether the interpretation follows from the calculation.
- Whether statistical significance is distinguished from practical importance.
- Whether association is distinguished from causation.
- Whether sampling design is reflected in the estimator and uncertainty calculation.

## Course-wide quality gates

- Preserve all published lesson IDs, slugs, routes, sequence and prerequisite relationships unless a separately reviewed curriculum change is justified.
- Keep learner-facing content free of institution, degree, semester, board, course-code and source-syllabus identity.
- Every published lesson must have at least three worked examples, at least five independent-practice questions, answer checks or complete linked solutions, a real-world opening, learning outcomes, assumptions/limitations and a recap.
- Detailed lessons must explain concepts and calculations, not merely list formulas.
- Do not create mock-exam mode or evidence-based readiness/mastery tracking.
- Do not publish a lab or practical before the theory required to understand it.
- Review the lesson in the browser after rendering, especially tables and mathematical notation.
- Do not increase word count without adding explanation, examples, decisions or useful practice.

## Delivery sequence

Upgrade one unit at a time. For each unit:

1. Audit every lesson in the unit.
2. Rewrite all lessons to this standard.
3. Verify calculations independently.
4. Add or update automated content-quality tests.
5. Review the rendered pages and responsive layout.
6. Run lint, typecheck, unit tests, production build and browser tests.
7. Merge only after CI is green and post-merge validation succeeds.

The unit is complete only when a beginner can explain the idea, follow the worked examples and attempt the practice without needing an unexplained jump in reasoning.
