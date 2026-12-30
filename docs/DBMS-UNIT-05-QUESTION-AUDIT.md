# DBMS Unit 5 — candidate-key worked-solution audit

## Finding

The question `dbms-u05-q02` used the relation:

```
R(A,B,C,D,E)
F = { A → B, BC → D, D → E, E → C }
```

The previous solution incorrectly claimed that both A and C never occur on a right-hand side and therefore that AC is the only candidate key. C occurs on the right-hand side of `E → C`; only A is absent from every right-hand side.

## Correct derivation

- `A+` = `{A,B}`, so A alone is not a key.
- `(AC)+` = `{A,B,C,D,E}`: A→B, BC→D, D→E.
- `(AD)+` = `{A,B,C,D,E}`: A→B, D→E, E→C.
- `(AE)+` = `{A,B,C,D,E}`: A→B, E→C, BC→D.
- Each pair is minimal because A alone is not a superkey and no other attribute can derive A.

Therefore the complete candidate-key set is **AC, AD and AE**.

## Regression protection

`apps/web/lib/dbms-unit-05.test.ts` enumerates every attribute subset, computes its closure under the stated FDs, filters minimal superkeys and asserts the exact candidate-key set. It also checks that the published worked solution explains why C is not mandatory.

## Scope limitation

This corrects one confirmed Unit 5 worked-solution defect. It does not certify every answer in the 162-question bank; the remaining question-level correctness audit is still required.
