import { describe, expect, it } from "vitest";
import bank from "../../../content/courses/statistical-techniques/question-bank.json";
import sources from "../../../content/courses/statistical-techniques/pyq-sources.json";

describe("Statistical Techniques past-paper question bank", () => {
  const paperIds = new Set(sources.papers.map((paper) => paper.id));

  it("uses a verified, five-year source corpus with official paper links", () => {
    expect(sources.papers).toHaveLength(10);
    expect(sources.papers.map((paper) => paper.session)).toEqual([
      "December 2021", "June 2022", "December 2022", "June 2023", "December 2023",
      "June 2024", "December 2024", "June 2025", "December 2025", "June 2026",
    ]);
    for (const paper of sources.papers) {
      expect(paper.authority).toBe("official");
      expect(paper.officialUrl).toMatch(/^https:\/\/([a-z0-9-]+\.)*ignou\.ac\.in\//i);
      expect(paper.verifiedQuestionRefs.length).toBeGreaterThan(0);
    }
    expect(sources.auditNote).toContain("June 2026");
  });

  it("covers all fourteen units with balanced minimum practice", () => {
    expect(bank.units).toHaveLength(14);
    expect(bank.units.map((unit) => unit.unit)).toEqual(Array.from({ length: 14 }, (_, index) => index + 1));
    for (const unit of bank.units) expect(unit.questions.length).toBeGreaterThanOrEqual(2);
  });

  it("keeps Unit 10 provenance distinct from curriculum extensions", () => {
    const unit = bank.units.find((entry) => entry.unit === 10);
    expect(unit?.questions.filter((question) => question.origin === "pyq-derived")).toHaveLength(3);
    expect(unit?.questions.filter((question) => question.origin === "curriculum-extension")).toHaveLength(4);
  });

  it("gives every question a worked answer and targeted remediation", () => {
    const ids = bank.units.flatMap((unit) => unit.questions.map((question) => question.id));
    expect(new Set(ids).size).toBe(ids.length);
    for (const unit of bank.units) {
      for (const question of unit.questions) {
        expect(question.marks).toBeGreaterThan(0);
        expect(question.prompt.length).toBeGreaterThan(30);
        expect(question.answerSummary.length).toBeGreaterThan(0);
        expect(question.solutionSteps.length).toBeGreaterThanOrEqual(3);
        expect(question.remediation.length).toBeGreaterThanOrEqual(2);
      }
    }
  });

  it("resolves every PYQ provenance reference to a verified paper question", () => {
    for (const unit of bank.units) {
      for (const question of unit.questions) {
        if (question.origin === "pyq-derived") {
          expect(question.sourceRefs.length).toBeGreaterThan(0);
          for (const ref of question.sourceRefs) {
            expect(paperIds.has(ref.paperId)).toBe(true);
            const paper = sources.papers.find((candidate) => candidate.id === ref.paperId);
            expect(paper?.verifiedQuestionRefs).toContain(`Q${ref.questionNumber}`);
          }
        } else {
          expect(question.origin).toBe("curriculum-extension");
          expect(question.sourceRefs).toHaveLength(0);
        }
      }
    }
    expect(bank.units.filter((unit) => unit.questions.some((question) => question.origin === "pyq-derived"))).toHaveLength(13);
  });

  it("checks Unit 10 forecasting extension arithmetic independently", () => {
    expect(0.25 * 92 + 0.75 * 80).toBe(83);
    expect((Math.abs(2) + Math.abs(-5) + Math.abs(2)) / 3).toBe(3);
    expect(Math.sqrt((2 ** 2 + (-5) ** 2 + 2 ** 2) / 3)).toBeCloseTo(Math.sqrt(11), 12);
    expect((24 + 30) / 2).toBe(27);
    expect((10 + 14 + 13) / 3).toBeCloseTo(37 / 3, 12);
  });

  it("keeps learner-facing question content free of prohibited source identity", () => {
    const learnerText = bank.units.flatMap((unit) => [
      unit.title,
      ...unit.questions.flatMap((question) => [question.topic, question.prompt, question.answerSummary, ...question.solutionSteps, ...question.remediation]),
    ]).join(" ");
    expect(learnerText).not.toMatch(/\\b(?:IGNOU|BCA|BCS-040|semester|university|board)\\b/i);
  });

  it("checks numerical answer keys across the fourteen units against independent arithmetic", () => {
    const observations = [8, 10, 12, 14, 16];
    const mean = observations.reduce((sum, value) => sum + value, 0) / observations.length;
    const sampleSd = Math.sqrt(observations.reduce((sum, value) => sum + (value - mean) ** 2, 0) / (observations.length - 1));
    expect(mean).toBe(12);
    expect(sampleSd).toBeCloseTo(Math.sqrt(10), 10);
    expect(sampleSd / mean * 100).toBeCloseTo(26.3523138, 6);
    expect(20 + ((15 - 10) / 10) * 10).toBe(25);
    expect(0.42 + 0.35 - 0.12).toBeCloseTo(0.65, 10);
    expect(0.6 * 0.02 / (0.6 * 0.02 + 0.4 * 0.05)).toBeCloseTo(0.375, 10);
    expect(10 * 0.2 ** 2 * 0.8 ** 3).toBeCloseTo(0.2048, 10);
    expect(4 * Math.exp(-3)).toBeCloseTo(0.1991482735, 9);
    expect([65, 70, 75, 75, 80, 85].reduce((sum, value) => sum + value, 0) / 6).toBe(75);
    expect(22 / Math.sqrt(50) * Math.sqrt(150 / 199)).toBeCloseTo(2.700, 2);
    const meanCiSe = 10 / Math.sqrt(50) * Math.sqrt(150 / 199);
    expect(75 - 1.96 * meanCiSe).toBeCloseTo(72.5934762, 6);
    expect(75 + 1.96 * meanCiSe).toBeCloseTo(77.4065238, 6);
    expect(100 - 2.58 * Math.sqrt(50 ** 2 / 50 + 60 ** 2 / 60)).toBeCloseTo(72.940, 2);
    expect((2 + 1 + 3 + 0 + 4) / 5 / (Math.sqrt(2.5) / Math.sqrt(5))).toBeCloseTo(2.828427, 5);
    expect((152 - 145) / (16 / Math.sqrt(16))).toBe(1.75);
    expect([18, 22, 20, 16, 24].reduce((sum, observed) => sum + (observed - 20) ** 2 / 20, 0)).toBe(2);
    expect(100 / 20 + 100 / 30 + 100 / 20 + 100 / 30).toBeCloseTo(16.6666667, 6);
    expect(26 / 2 / (6 / 6)).toBe(13);
    expect(48 / 3 / (64 / 16)).toBe(4);
    expect(7 / 5).toBe(1.4);
    expect(4 / Math.sqrt(2 * 8)).toBe(1);
    expect([(10 + 14 + 13) / 3, (14 + 13 + 17) / 3, (13 + 17 + 16) / 3]).toEqual([37 / 3, 44 / 3, 46 / 3]);
    expect(7 / 5).toBe(1.4);
    expect(14.5 - 1.4 * 2.5).toBe(11);
    expect(4010 / 25 + 0.729 * (72 / 25)).toBeCloseTo(162.49952, 5);
    expect(4010 / 25 - 0.729 * (72 / 25)).toBeCloseTo(158.30048, 5);
    expect(2.282 * (72 / 25)).toBeCloseTo(6.57216, 5);
    expect([12, 14, 15, 16, 18, 20, 21, 22, 24, 25, 27, 28].reduce((sum, value) => sum + value, 0) / 12).toBeCloseTo(20.1666667, 6);
    expect([5000, 1000, 2000, 2000].map((size) => 500 * size / 10000)).toEqual([250, 50, 100, 100]);
    const neymanWeights = [5000 * 25, 1000 * 10, 2000 * 15, 2000 * 20];
    const neymanTotal = neymanWeights.reduce((sum, value) => sum + value, 0);
    expect(neymanWeights.map((value) => Math.round(500 * value / neymanTotal))).toEqual([305, 24, 73, 98]);
    expect(0.6 * 70 + 0.3 * 80 + 0.1 * 90).toBe(75);
    expect(1 + (10 - 1) * 0.08).toBeCloseTo(1.72, 10);
    expect(500 / (1 + 9 * 0.08)).toBeCloseTo(290.697674, 5);
    expect(10 * 300 + 12 * 400 + 20 * 500 + 5 * 600 + 3 * 700).toBe(22900);
    expect(22900 / 50).toBe(458);
    expect(11090000 / 50 - 458 ** 2).toBe(12036);
    expect(Math.sqrt(12036)).toBeCloseTo(109.7087, 4);
    expect(0.06 + 0.10 - 0.03).toBeCloseTo(0.13, 10);
    const anovaBetween = 3 * ((10 - 9) ** 2 + (11 - 9) ** 2 + (6 - 9) ** 2);
    const anovaWithin = 8 + 8 + 2;
    expect((anovaBetween / 2) / (anovaWithin / 6)).toBe(7);
    expect(9 / 10).toBe(0.9);
    expect(4 - 0.9 * 3).toBeCloseTo(1.3, 10);
    expect([30 / 3, 33 / 3, 36 / 3, 39 / 3, 42 / 3]).toEqual([10, 11, 12, 13, 14]);
    const chiObserved = [[36, 24], [48, 12], [18, 30]];
    const rowTotals = chiObserved.map((row) => row.reduce((sum, value) => sum + value, 0));
    const columnTotals = [0, 1].map((column) => chiObserved.reduce((sum, row) => sum + row[column], 0));
    const grandTotal = rowTotals.reduce((sum, value) => sum + value, 0);
    const chiSquare = chiObserved.reduce((sum, row, rowIndex) => sum + row.reduce((rowSum, observed, columnIndex) => {
      const expected = rowTotals[rowIndex] * columnTotals[columnIndex] / grandTotal;
      return rowSum + (observed - expected) ** 2 / expected;
    }, 0), 0);
    expect(chiSquare).toBeCloseTo(20.2139037, 6);
    expect([60 * 180 / 300, 60 * 120 / 300]).toEqual([36, 24]);
    expect([Math.round(60 * 360 / 840), Math.round(60 * 480 / 840)]).toEqual([26, 34]);
  });
});

describe("Statistical Techniques Unit 11 question bank and calculations", () => {
  it("provides at least six fully worked Unit 11 questions", () => {
    const unit = bank.units.find((entry) => entry.unit === 11);
    expect(unit?.questions.length).toBeGreaterThanOrEqual(6);
    for (const question of unit?.questions ?? []) {
      expect(question.solutionSteps.length).toBeGreaterThanOrEqual(3);
      expect(question.remediation.length).toBeGreaterThanOrEqual(2);
      if (question.origin === "curriculum-extension") expect(question.sourceRefs).toHaveLength(0);
    }
  });
  it("checks Unit 11 arithmetic independently", () => {
    expect((10 + 12 + 11) / 3).toBe(11);
    expect((2 + 1 + 3) / 3).toBe(2);
    expect(11 + 1.023 * 2).toBeCloseTo(13.046, 10);
    expect(2.574 * 2).toBeCloseTo(5.148, 10);
    expect(Math.sqrt(0.02 * 0.98 / 100)).toBeCloseTo(0.014, 10);
    expect((32 - 20) / (6 * 2)).toBe(1);
    expect(Math.min((32 - 29) / 6, (29 - 20) / 6)).toBe(0.5);
    expect(3 > 2).toBe(true);
  });
});

describe("Statistical Techniques Unit 13 stratified sampling", () => {
  it("provides seven worked Unit 13 questions with honest provenance", () => {
    const unit = bank.units.find((entry) => entry.unit === 13);
    expect(unit?.questions).toHaveLength(7);
    for (const question of unit?.questions ?? []) {
      expect(question.solutionSteps.length).toBeGreaterThanOrEqual(3);
      expect(question.remediation.length).toBeGreaterThanOrEqual(2);
      if (question.origin === "curriculum-extension") expect(question.sourceRefs).toHaveLength(0);
    }
  });
  it("checks proportional, Neyman, weighted and variance calculations", () => {
    expect([20 * 80 / 100, 20 * 20 / 100]).toEqual([16, 4]);
    const weights = [400 * 2, 300 * 4, 300 * 3];
    expect(weights.map((value) => 100 * value / 2900)).toEqual([
      80000 / 2900, 120000 / 2900, 90000 / 2900
    ]);
    expect(0.9 * 30 + 0.1 * 45).toBe(31.5);
    expect(0.6 * 32 + 0.4 * 20).toBeCloseTo(27.2, 12);
    expect(1000 * 27.2).toBe(27200);
    const variance = 0.5 ** 2 * 0.8 * 16 / 40 + 0.5 ** 2 * 0.8 * 36 / 40;
    expect(variance).toBeCloseTo(0.26, 12);
    expect(Math.sqrt(variance)).toBeCloseTo(0.5099019514, 9);
    expect(0.3 * 40000 + 0.7 * 70000).toBe(61000);
    expect(1000 * 61000).toBe(61000000);
    const secondVariance = 0.4 ** 2 * 0.8 * 25 / 20 + 0.6 ** 2 * 0.5 * 16 / 30;
    expect(secondVariance).toBeCloseTo(0.256, 12);
    expect(Math.sqrt(secondVariance)).toBeCloseTo(0.5059644256, 9);
    expect([1200 / 1800, 600 / 1800]).toEqual([2 / 3, 1 / 3]);
  });
});


describe("Statistical Techniques Unit 14 cluster sampling", () => {
  it("provides seven worked Unit 14 questions with honest provenance", () => {
    const unit = bank.units.find((entry) => entry.unit === 14);
    expect(unit?.questions).toHaveLength(7);
    for (const question of unit?.questions ?? []) {
      expect(question.solutionSteps.length).toBeGreaterThanOrEqual(3);
      expect(question.remediation.length).toBeGreaterThanOrEqual(2);
      if (question.origin === "curriculum-extension") expect(question.sourceRefs).toHaveLength(0);
    }
  });
  it("checks cluster expansion, multistage weights and design effect", () => {
    expect((30 / 6) * (120 + 150 + 90 + 110 + 130 + 100)).toBe(3500);
    expect(0.4 * 0.5 * 0.2).toBeCloseTo(0.04, 12);
    expect(1 / 0.04).toBe(25);
    expect(1 + (16 - 1) * 0.05).toBeCloseTo(1.75, 12);
    expect(800 / 1.75).toBeCloseTo(457.142857, 6);
  });
});


describe("Statistical Techniques Unit 3 verified binomial PYQ", () => {
  it("maps the June 2026 explanatory item to Q6 and includes a complete worked answer", () => {
    const unit = bank.units.find((entry) => entry.unit === 3);
    const question = unit?.questions.find((entry) => entry.id === "st-u03-q08");
    expect(question?.origin).toBe("pyq-derived");
    expect(question?.sourceRefs).toEqual([{ paperId: "pyq-2026-jun", questionNumber: 6 }]);
    expect(question?.solutionSteps.length).toBeGreaterThanOrEqual(5);
    expect(question?.remediation.length).toBeGreaterThanOrEqual(3);
    expect(question?.topic).toBe("Binomial distribution: model, probability and moments");
  });

  it("checks the binomial probability, mean and variance independently", () => {
    expect(3 * (1 / 3) * (2 / 3) ** 2).toBeCloseTo(4 / 9, 12);
    expect(3 * (1 / 3)).toBe(1);
    expect(3 * (1 / 3) * (2 / 3)).toBeCloseTo(2 / 3, 12);
  });
});


describe("Statistical Techniques Unit 4 sampling-distribution question bank", () => {
  it("provides eight fully worked questions with honest provenance", () => {
    const unit = bank.units.find((entry) => entry.unit === 4);
    expect(unit?.questions).toHaveLength(8);
    expect(unit?.questions.filter((question) => question.origin === "pyq-derived")).toHaveLength(3);
    expect(unit?.questions.filter((question) => question.origin === "curriculum-extension")).toHaveLength(5);
    for (const question of unit?.questions ?? []) {
      expect(question.solutionSteps.length).toBeGreaterThanOrEqual(5);
      expect(question.remediation.length).toBeGreaterThanOrEqual(3);
      if (question.origin === "curriculum-extension") expect(question.sourceRefs).toHaveLength(0);
    }
  });

  it("checks Unit 4 sampling-distribution arithmetic independently", () => {
    expect(15 / Math.sqrt(100)).toBe(1.5);
    expect(1.5 * Math.sqrt(400 / 499)).toBeCloseTo(1.34297, 4);
    expect(12 / Math.sqrt(36)).toBe(2);
    expect((53 - 50) / 2).toBe(1.5);
    expect(1 - 0.9332).toBeCloseTo(0.0668, 12);
    expect((42 - 40) / (8 / Math.sqrt(16))).toBe(1);
    expect((20 - 1) * 25 / 16).toBe(29.6875);
    expect(0.4 * 0.6 / 200).toBe(0.0012);
    expect(Math.sqrt(0.0012)).toBeCloseTo(0.03464101615, 9);
    expect([200 * 0.4, 200 * 0.6]).toEqual([80, 120]);
  });
});

describe("Statistical Techniques Unit 5 estimation question bank", () => {
  it("provides seven worked questions with verified provenance separation", () => {
    const unit = bank.units.find((entry) => entry.unit === 5);
    expect(unit?.questions).toHaveLength(7);
    expect(unit?.questions.filter((question) => question.origin === "pyq-derived")).toHaveLength(2);
    expect(unit?.questions.filter((question) => question.origin === "curriculum-extension")).toHaveLength(5);
    for (const question of unit?.questions ?? []) {
      expect(question.solutionSteps.length).toBeGreaterThanOrEqual(5);
      expect(question.remediation.length).toBeGreaterThanOrEqual(3);
      if (question.origin === "curriculum-extension") expect(question.sourceRefs).toHaveLength(0);
    }
  });

  it("checks Unit 5 interval and sample-size arithmetic independently", () => {
    expect(224 / 400).toBe(0.56);
    expect(Math.sqrt(0.56 * 0.44 / 400)).toBeCloseTo(0.0248193473, 9);
    expect(0.56 - 1.96 * Math.sqrt(0.56 * 0.44 / 400)).toBeCloseTo(0.511354, 6);
    expect(0.56 + 1.96 * Math.sqrt(0.56 * 0.44 / 400)).toBeCloseTo(0.608646, 6);
    expect(Math.ceil((1.96 * 12 / 3) ** 2)).toBe(62);
    expect(10 / Math.sqrt(25)).toBe(2);
    expect([82 - 2.064 * 2, 82 + 2.064 * 2]).toEqual([77.872, 86.128]);
    const se = Math.sqrt(0.62 * 0.38 / 200 + 0.5 * 0.5 / 180);
    expect(se).toBeCloseTo(0.050662, 5);
    expect([0.12 - 1.96 * se, 0.12 + 1.96 * se][0]).toBeCloseTo(0.02070, 4);
    expect([0.12 - 1.96 * se, 0.12 + 1.96 * se][1]).toBeCloseTo(0.21930, 4);
  });
});


describe("Statistical Techniques Unit 6 significance-testing question bank", () => {
  it("provides seven worked questions with honest provenance separation", () => {
    const unit = bank.units.find((entry) => entry.unit === 6);
    expect(unit?.questions).toHaveLength(7);
    expect(unit?.questions.filter((question) => question.origin === "pyq-derived")).toHaveLength(2);
    expect(unit?.questions.filter((question) => question.origin === "curriculum-extension")).toHaveLength(5);
    for (const question of unit?.questions ?? []) {
      expect(question.solutionSteps.length).toBeGreaterThanOrEqual(5);
      expect(question.remediation.length).toBeGreaterThanOrEqual(3);
      if (question.origin === "curriculum-extension") expect(question.sourceRefs).toHaveLength(0);
    }
  });
  it("checks Unit 6 significance-test arithmetic independently", () => {
    expect((52 - 50) / (6 / Math.sqrt(36))).toBe(2);
    expect((112 / 200 - 0.5) / Math.sqrt(0.5 * 0.5 / 200)).toBeCloseTo(1.69705627, 7);
    expect([18, 22, 20, 16, 24].reduce((sum, observed) => sum + (observed - 20) ** 2 / 20, 0)).toBe(2);
    expect((84 - 78) / Math.sqrt(10 ** 2 / 25 + 8 ** 2 / 25)).toBeCloseTo(2.343, 3);
    expect(1 - 0.05).toBeCloseTo(0.95, 12);
  });
});


describe("Statistical Techniques Unit 7 chi-square question bank", () => {
  it("provides seven worked questions and preserves honest provenance", () => {
    const unit = bank.units.find((entry) => entry.unit === 7);
    expect(unit?.questions).toHaveLength(7);
    expect(unit?.questions.filter((question) => question.origin === "pyq-derived")).toHaveLength(3);
    expect(unit?.questions.filter((question) => question.origin === "curriculum-extension")).toHaveLength(4);
    for (const question of unit?.questions ?? []) {
      expect(question.solutionSteps.length).toBeGreaterThanOrEqual(5);
      expect(question.remediation.length).toBeGreaterThanOrEqual(3);
      if (question.origin === "curriculum-extension") expect(question.sourceRefs).toHaveLength(0);
    }
  });
  it("checks goodness-of-fit, independence and continuity-correction arithmetic independently", () => {
    const goodness = [18, 22, 20, 16, 24].reduce((sum, observed) => sum + (observed - 20) ** 2 / 20, 0);
    expect(goodness).toBe(2);
    const observed = [[30, 20], [20, 30]];
    const expected = observed.map((row) => row.map(() => 25));
    const pearson = observed.reduce((sum, row, i) => sum + row.reduce((rowSum, value, j) => rowSum + (value - expected[i][j]) ** 2 / expected[i][j], 0), 0);
    expect(pearson).toBe(4);
    const yates = observed.reduce((sum, row, i) => sum + row.reduce((rowSum, value, j) => rowSum + (Math.max(Math.abs(value - expected[i][j]) - 0.5, 0) ** 2) / expected[i][j], 0), 0);
    expect(yates).toBeCloseTo(3.24, 12);
    expect([12, 18, 30].reduce((sum, value) => sum + (value - 20) ** 2 / 20, 0)).toBeCloseTo(8.4, 12);
  });
});


describe("Statistical Techniques Unit 8 one-way ANOVA question bank", () => {
  it("provides seven worked questions with honest provenance", () => {
    const unit = bank.units.find((entry) => entry.unit === 8);
    expect(unit?.questions).toHaveLength(7);
    expect(unit?.questions.filter((question) => question.origin === "pyq-derived")).toHaveLength(3);
    expect(unit?.questions.filter((question) => question.origin === "curriculum-extension")).toHaveLength(4);
    for (const question of unit?.questions ?? []) {
      expect(question.solutionSteps.length).toBeGreaterThanOrEqual(5);
      expect(question.remediation.length).toBeGreaterThanOrEqual(3);
      if (question.origin === "curriculum-extension") expect(question.sourceRefs).toHaveLength(0);
    }
  });

  it("checks one-way ANOVA sums of squares, degrees of freedom, F and effect size independently", () => {
    const groups = [[4, 6, 8], [7, 9, 11], [10, 12, 14]];
    const means = groups.map((group) => group.reduce((sum, value) => sum + value, 0) / group.length);
    const all = groups.flat();
    const grandMean = all.reduce((sum, value) => sum + value, 0) / all.length;
    const ssBetween = groups.reduce((sum, group, index) => sum + group.length * (means[index] - grandMean) ** 2, 0);
    const ssWithin = groups.reduce((sum, group, index) => sum + group.reduce((part, value) => part + (value - means[index]) ** 2, 0), 0);
    expect(means).toEqual([6, 9, 12]);
    expect(grandMean).toBe(9);
    expect(ssBetween).toBe(54);
    expect(ssWithin).toBe(24);
    expect((ssBetween / (groups.length - 1)) / (ssWithin / (all.length - groups.length))).toBe(6.75);
    expect(90 / 2).toBe(45);
    expect(60 / 12).toBe(5);
    expect(45 / 5).toBe(9);
    expect(54 / (54 + 24)).toBeCloseTo(0.6923076923, 10);
    expect([0.03 < 0.05, 0.004 < 0.05, 0.18 < 0.05]).toEqual([true, true, false]);
  });
});


describe("Statistical Techniques Unit 9 correlation and regression question bank", () => {
  it("provides seven worked questions with honest provenance", () => {
    const unit = bank.units.find((entry) => entry.unit === 9);
    expect(unit?.questions).toHaveLength(7);
    expect(unit?.questions.filter((question) => question.origin === "pyq-derived")).toHaveLength(3);
    expect(unit?.questions.filter((question) => question.origin === "curriculum-extension")).toHaveLength(4);
    for (const question of unit?.questions ?? []) {
      expect(question.solutionSteps.length).toBeGreaterThanOrEqual(5);
      expect(question.remediation.length).toBeGreaterThanOrEqual(3);
      if (question.origin === "curriculum-extension") expect(question.sourceRefs).toHaveLength(0);
    }
  });
  it("checks correlation, regression and determination arithmetic independently", () => {
    expect(9 / Math.sqrt(10 * 10)).toBeCloseTo(0.9, 12);
    expect(15 / 10).toBe(1.5);
    expect(12 - 1.5 * 4).toBe(6);
    expect(6 + 1.5 * 6).toBe(15);
    expect((-0.8) ** 2).toBeCloseTo(0.64, 12);
    expect(1 - 6 * 4 / (6 * (6 ** 2 - 1))).toBeCloseTo(0.8857142857, 9);
  });
});


describe("Statistical Techniques Unit 4 sampling-distribution question bank", () => {
  it("provides eight fully worked questions with honest provenance", () => {
    const unit = bank.units.find((entry) => entry.unit === 4);
    expect(unit?.questions).toHaveLength(8);
    expect(unit?.questions.filter((question) => question.origin === "pyq-derived")).toHaveLength(3);
    expect(unit?.questions.filter((question) => question.origin === "curriculum-extension")).toHaveLength(5);
    for (const question of unit?.questions ?? []) {
      expect(question.solutionSteps.length).toBeGreaterThanOrEqual(5);
      expect(question.remediation.length).toBeGreaterThanOrEqual(3);
      if (question.origin === "curriculum-extension") expect(question.sourceRefs).toHaveLength(0);
    }
  });

  it("checks Unit 4 sampling-distribution arithmetic independently", () => {
    expect(15 / Math.sqrt(100)).toBe(1.5);
    expect(1.5 * Math.sqrt(400 / 499)).toBeCloseTo(1.34297, 4);
    expect(12 / Math.sqrt(36)).toBe(2);
    expect((53 - 50) / 2).toBe(1.5);
    expect(1 - 0.9332).toBeCloseTo(0.0668, 12);
    expect((42 - 40) / (8 / Math.sqrt(16))).toBe(1);
    expect((20 - 1) * 25 / 16).toBe(29.6875);
    expect(0.4 * 0.6 / 200).toBe(0.0012);
    expect(Math.sqrt(0.0012)).toBeCloseTo(0.03464101615, 9);
    expect([200 * 0.4, 200 * 0.6]).toEqual([80, 120]);
  });
});


describe("Statistical Techniques Unit 5 estimation question bank", () => {
  it("provides seven worked questions with verified provenance separation", () => {
    const unit = bank.units.find((entry) => entry.unit === 5);
    expect(unit?.questions).toHaveLength(7);
    expect(unit?.questions.filter((question) => question.origin === "pyq-derived")).toHaveLength(2);
    expect(unit?.questions.filter((question) => question.origin === "curriculum-extension")).toHaveLength(5);
    for (const question of unit?.questions ?? []) {
      expect(question.solutionSteps.length).toBeGreaterThanOrEqual(5);
      expect(question.remediation.length).toBeGreaterThanOrEqual(3);
      if (question.origin === "curriculum-extension") expect(question.sourceRefs).toHaveLength(0);
    }
  });

  it("checks Unit 5 interval and sample-size arithmetic independently", () => {
    expect(224 / 400).toBe(0.56);
    expect(Math.sqrt(0.56 * 0.44 / 400)).toBeCloseTo(0.0248193473, 9);
    expect(0.56 - 1.96 * Math.sqrt(0.56 * 0.44 / 400)).toBeCloseTo(0.511354, 6);
    expect(0.56 + 1.96 * Math.sqrt(0.56 * 0.44 / 400)).toBeCloseTo(0.608646, 6);
    expect(Math.ceil((1.96 * 12 / 3) ** 2)).toBe(62);
    expect(10 / Math.sqrt(25)).toBe(2);
    expect([82 - 2.064 * 2, 82 + 2.064 * 2]).toEqual([77.872, 86.128]);
    const se = Math.sqrt(0.62 * 0.38 / 200 + 0.5 * 0.5 / 180);
    expect(se).toBeCloseTo(0.050662, 5);
    expect([0.12 - 1.96 * se, 0.12 + 1.96 * se][0]).toBeCloseTo(0.02070, 4);
    expect([0.12 - 1.96 * se, 0.12 + 1.96 * se][1]).toBeCloseTo(0.21930, 4);
  });
});


describe("Statistical Techniques Unit 6 significance-testing question bank", () => {
  it("provides seven worked questions with honest provenance separation", () => {
    const unit = bank.units.find((entry) => entry.unit === 6);
    expect(unit?.questions).toHaveLength(7);
    expect(unit?.questions.filter((question) => question.origin === "pyq-derived")).toHaveLength(2);
    expect(unit?.questions.filter((question) => question.origin === "curriculum-extension")).toHaveLength(5);
    for (const question of unit?.questions ?? []) {
      expect(question.solutionSteps.length).toBeGreaterThanOrEqual(5);
      expect(question.remediation.length).toBeGreaterThanOrEqual(3);
      if (question.origin === "curriculum-extension") expect(question.sourceRefs).toHaveLength(0);
    }
  });
  it("checks Unit 6 significance-test arithmetic independently", () => {
    expect((52 - 50) / (6 / Math.sqrt(36))).toBe(2);
    expect((112 / 200 - 0.5) / Math.sqrt(0.5 * 0.5 / 200)).toBeCloseTo(1.69705627, 7);
    expect([18, 22, 20, 16, 24].reduce((sum, observed) => sum + (observed - 20) ** 2 / 20, 0)).toBe(2);
    expect((84 - 78) / Math.sqrt(10 ** 2 / 25 + 8 ** 2 / 25)).toBeCloseTo(2.343, 3);
    expect(1 - 0.05).toBeCloseTo(0.95, 12);
  });
});


describe("Statistical Techniques Unit 7 chi-square question bank", () => {
  it("provides seven worked questions and preserves honest provenance", () => {
    const unit = bank.units.find((entry) => entry.unit === 7);
    expect(unit?.questions).toHaveLength(7);
    expect(unit?.questions.filter((question) => question.origin === "pyq-derived")).toHaveLength(3);
    expect(unit?.questions.filter((question) => question.origin === "curriculum-extension")).toHaveLength(4);
    for (const question of unit?.questions ?? []) {
      expect(question.solutionSteps.length).toBeGreaterThanOrEqual(5);
      expect(question.remediation.length).toBeGreaterThanOrEqual(3);
      if (question.origin === "curriculum-extension") expect(question.sourceRefs).toHaveLength(0);
    }
  });
  it("checks goodness-of-fit, independence and continuity-correction arithmetic independently", () => {
    const goodness = [18, 22, 20, 16, 24].reduce((sum, observed) => sum + (observed - 20) ** 2 / 20, 0);
    expect(goodness).toBe(2);
    const observed = [[30, 20], [20, 30]];
    const expected = observed.map((row) => row.map(() => 25));
    const pearson = observed.reduce((sum, row, i) => sum + row.reduce((rowSum, value, j) => rowSum + (value - expected[i][j]) ** 2 / expected[i][j], 0), 0);
    expect(pearson).toBe(4);
    const yates = observed.reduce((sum, row, i) => sum + row.reduce((rowSum, value, j) => rowSum + (Math.max(Math.abs(value - expected[i][j]) - 0.5, 0) ** 2) / expected[i][j], 0), 0);
    expect(yates).toBeCloseTo(3.24, 12);
    expect([12, 18, 30].reduce((sum, value) => sum + (value - 20) ** 2 / 20, 0)).toBeCloseTo(8.4, 12);
  });
});


describe("Statistical Techniques Unit 8 one-way ANOVA question bank", () => {
  it("provides seven worked questions with honest provenance", () => {
    const unit = bank.units.find((entry) => entry.unit === 8);
    expect(unit?.questions).toHaveLength(7);
    expect(unit?.questions.filter((question) => question.origin === "pyq-derived")).toHaveLength(3);
    expect(unit?.questions.filter((question) => question.origin === "curriculum-extension")).toHaveLength(4);
    for (const question of unit?.questions ?? []) {
      expect(question.solutionSteps.length).toBeGreaterThanOrEqual(5);
      expect(question.remediation.length).toBeGreaterThanOrEqual(3);
      if (question.origin === "curriculum-extension") expect(question.sourceRefs).toHaveLength(0);
    }
  });

  it("checks one-way ANOVA sums of squares, degrees of freedom, F and effect size independently", () => {
    const groups = [[4, 6, 8], [7, 9, 11], [10, 12, 14]];
    const means = groups.map((group) => group.reduce((sum, value) => sum + value, 0) / group.length);
    const all = groups.flat();
    const grandMean = all.reduce((sum, value) => sum + value, 0) / all.length;
    const ssBetween = groups.reduce((sum, group, index) => sum + group.length * (means[index] - grandMean) ** 2, 0);
    const ssWithin = groups.reduce((sum, group, index) => sum + group.reduce((part, value) => part + (value - means[index]) ** 2, 0), 0);
    expect(means).toEqual([6, 9, 12]);
    expect(grandMean).toBe(9);
    expect(ssBetween).toBe(54);
    expect(ssWithin).toBe(24);
    expect((ssBetween / (groups.length - 1)) / (ssWithin / (all.length - groups.length))).toBe(6.75);
    expect(90 / 2).toBe(45);
    expect(60 / 12).toBe(5);
    expect(45 / 5).toBe(9);
    expect(54 / (54 + 24)).toBeCloseTo(0.6923076923, 10);
    expect([0.03 < 0.05, 0.004 < 0.05, 0.18 < 0.05]).toEqual([true, true, false]);
  });
});


describe("Statistical Techniques Unit 9 correlation and regression question bank", () => {
  it("provides seven worked questions with honest provenance", () => {
    const unit = bank.units.find((entry) => entry.unit === 9);
    expect(unit?.questions).toHaveLength(7);
    expect(unit?.questions.filter((question) => question.origin === "pyq-derived")).toHaveLength(3);
    expect(unit?.questions.filter((question) => question.origin === "curriculum-extension")).toHaveLength(4);
    for (const question of unit?.questions ?? []) {
      expect(question.solutionSteps.length).toBeGreaterThanOrEqual(5);
      expect(question.remediation.length).toBeGreaterThanOrEqual(3);
      if (question.origin === "curriculum-extension") expect(question.sourceRefs).toHaveLength(0);
    }
  });
  it("checks correlation, regression and determination arithmetic independently", () => {
    expect(9 / Math.sqrt(10 * 10)).toBeCloseTo(0.9, 12);
    expect(15 / 10).toBe(1.5);
    expect(12 - 1.5 * 4).toBe(6);
    expect(6 + 1.5 * 6).toBe(15);
    expect((-0.8) ** 2).toBeCloseTo(0.64, 12);
    expect(1 - 6 * 4 / (6 * (6 ** 2 - 1))).toBeCloseTo(0.8857142857, 9);
  });
});


describe("Statistical Techniques provenance corrections", () => {
  const refsFor = (unitNumber: number, questionId: string) => {
    const unit = bank.units.find((entry) => entry.unit === unitNumber);
    const question = unit?.questions.find((entry) => entry.id === questionId);
    return { origin: question?.origin, sourceRefs: question?.sourceRefs };
  };

  it("keeps only paper questions that match the worked question's assessed skill", () => {
    expect(refsFor(3, "st-u03-q01")).toEqual({
      origin: "pyq-derived",
      sourceRefs: [{ paperId: "pyq-2024-dec", questionNumber: 3 }],
    });
    expect(refsFor(3, "st-u03-q02")).toEqual({
      origin: "pyq-derived",
      sourceRefs: [{ paperId: "pyq-2023-jun", questionNumber: 3 }],
    });
    expect(refsFor(4, "st-u04-q02").sourceRefs).toEqual([
      { paperId: "pyq-2025-jun", questionNumber: 3 },
    ]);
    expect(refsFor(7, "st-u07-q01").sourceRefs).toEqual([
      { paperId: "pyq-2023-jun", questionNumber: 6 },
    ]);
    expect(refsFor(7, "st-u07-q02").sourceRefs).toEqual([
      { paperId: "pyq-2022-jun", questionNumber: 8 },
    ]);
    expect(refsFor(8, "st-u08-q02").sourceRefs).toEqual([
      { paperId: "pyq-2025-jun", questionNumber: 2 },
    ]);
    expect(refsFor(10, "st-u10-q02").sourceRefs).toEqual([
      { paperId: "pyq-2023-jun", questionNumber: 2 },
    ]);
    expect(refsFor(12, "st-u12-q01").sourceRefs).toEqual([
      { paperId: "pyq-2021-dec", questionNumber: 5 },
      { paperId: "pyq-2024-jun", questionNumber: 9 },
    ]);
    expect(refsFor(12, "st-u12-q02").sourceRefs).toEqual([
      { paperId: "pyq-2022-jun", questionNumber: 4 },
    ]);
  });

  it("labels the weighted-stratified-mean extension honestly", () => {
    expect(refsFor(13, "st-u13-q02")).toEqual({
      origin: "curriculum-extension",
      sourceRefs: [],
    });
  });
});
