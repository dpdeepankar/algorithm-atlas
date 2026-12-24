import questionBank from "../../../content/courses/statistical-techniques/question-bank.json";

export type AssessmentOption = { id: string; label: string };
export type AssessmentDefinition = {
  unit: number;
  questionId: string;
  topic: string;
  prompt: string;
  options: AssessmentOption[];
  correctOptionId: string;
  feedback: Record<string, string>;
};

export type AssessmentResult = {
  unit: number;
  questionId: string;
  selectedOptionId: string;
  correct: boolean;
  score: number;
  attemptedAt: string;
};

const definitions: AssessmentDefinition[] = [
  { unit: 1, questionId: "st-u01-q01", topic: "Sample dispersion", prompt: "For the sample 8, 10, 12, 14, 16, which result correctly reports the mean, sample standard deviation and coefficient of variation?", options: [{id:"a",label:"12; √10 ≈ 3.162; 26.35%"},{id:"b",label:"12; √8 ≈ 2.828; 23.57%"},{id:"c",label:"12; √10 ≈ 3.162; 31.62%"},{id:"d",label:"12; √8 ≈ 2.828; 26.35%"}], correctOptionId:"a", feedback:{b:"You divided the squared-deviation total by n instead of n−1. That is population variance, not sample variance.",c:"The coefficient of variation is SD divided by the mean, multiplied by 100. Recheck the denominator.",d:"The sample SD uses n−1. The correct variance is 10, not 8."}},
  { unit: 2, questionId: "st-u02-q01", topic: "Addition law", prompt: "P(A)=0.42, P(B)=0.35 and P(A∩B)=0.12. What is P(A∪B)?", options:[{id:"a",label:"0.77"},{id:"b",label:"0.65"},{id:"c",label:"0.12"},{id:"d",label:"0.53"}],correctOptionId:"b",feedback:{a:"You added the two probabilities but double-counted the overlap. Subtract P(A∩B) once.",c:"That is only the intersection, not the union.",d:"The overlap has been subtracted twice. The addition law subtracts it once."}},
  { unit: 3, questionId: "st-u03-q01", topic: "Binomial probability", prompt: "For X~Binomial(n=5,p=0.2), calculate P(X=2).", options:[{id:"a",label:"0.08192"},{id:"b",label:"0.04096"},{id:"c",label:"0.2048"},{id:"d",label:"0.4096"}],correctOptionId:"c",feedback:{a:"You likely omitted or misapplied the combination term. Include C(5,2)=10.",b:"This is one component before multiplying by the number of arrangements.",d:"Check the exponent on the failure probability: there are n−k=3 failures."}},
  { unit: 4, questionId: "st-u04-q02", topic: "Standard error and FPC", prompt: "Given σ=22, n=50 and N=200, what is the approximate standard error after applying the finite population correction?", options:[{id:"a",label:"3.111"},{id:"b",label:"2.700"},{id:"c",label:"0.868"},{id:"d",label:"4.400"}],correctOptionId:"b",feedback:{a:"That is the uncorrected standard error. Multiply it by the finite population correction.",c:"That is approximately the correction factor itself, not the adjusted standard error.",d:"You multiplied by a factor greater than one. FPC reduces standard error for sampling without replacement."}},
  { unit: 5, questionId: "st-u05-q01", topic: "Confidence interval", prompt: "A sample mean is 75, s=10, n=50, N=200 and z=1.96. Using FPC, which 95% interval is correct?", options:[{id:"a",label:"(72.23, 77.77)"},{id:"b",label:"(72.59, 77.41)"},{id:"c",label:"(70.20, 79.80)"},{id:"d",label:"(73.04, 76.96)"}],correctOptionId:"b",feedback:{a:"This is close to using the uncorrected standard error. Apply FPC before calculating the margin.",c:"The margin is too wide. Check the standard error and the supplied critical value.",d:"The margin is too narrow. Recheck whether you applied the FPC in the right direction."}},
  { unit: 6, questionId: "st-u06-q01", topic: "Paired t-test", prompt: "Paired differences are 2, 1, 3, 0, 4. The calculated t statistic is 2.828 and the two-sided critical value is 2.776. What is the decision at 5%?", options:[{id:"a",label:"Fail to reject H₀ because t is positive."},{id:"b",label:"Reject H₀ because |t| exceeds 2.776."},{id:"c",label:"Accept H₀ because the sample has only five pairs."},{id:"d",label:"Reject H₀ only for a one-sided test."}],correctOptionId:"b",feedback:{a:"The sign alone does not determine the decision in a two-sided test. Compare |t| with the critical value.",c:"Small samples can be tested with a t procedure when assumptions are appropriate.",d:"For this stated two-sided test, compare the absolute statistic with the two-sided critical value."}},
  { unit: 7, questionId: "st-u07-q01", topic: "Chi-square goodness-of-fit", prompt: "Observed counts are 18, 22, 20, 16, 24 across five equally likely categories. The test statistic is 2.00 and critical value is 9.488. What is the conclusion?", options:[{id:"a",label:"Reject equal proportions because 2.00 is positive."},{id:"b",label:"Reject equal proportions because 2.00 is below 9.488."},{id:"c",label:"Fail to reject equal proportions because 2.00 is below 9.488."},{id:"d",label:"Accept that all five population proportions are exactly equal."}],correctOptionId:"c",feedback:{a:"A positive chi-square statistic is expected. The decision depends on its size relative to the critical value.",b:"For the upper-tail chi-square test, reject when the statistic exceeds the critical value.",d:"Failing to reject is not proof that the null hypothesis is exactly true."}},
  { unit: 8, questionId: "st-u08-q01", topic: "One-way ANOVA", prompt: "For three groups, SSB=26, SSW=6 and degrees of freedom are (2,6). What is the F statistic?", options:[{id:"a",label:"F=4.33"},{id:"b",label:"F=6.50"},{id:"c",label:"F=13"},{id:"d",label:"F=32"}],correctOptionId:"c",feedback:{a:"You divided SSB by SSW directly. ANOVA compares mean squares after dividing by their degrees of freedom.",b:"Check MSW: 6/6=1, not 2.",d:"You used SSB as the numerator mean square without dividing by df between."}},
  { unit: 9, questionId: "st-u09-q01", topic: "Least-squares regression", prompt: "For points (1,2), (2,3), (3,5), (4,6), which fitted line and prediction at x=5 are correct?", options:[{id:"a",label:"ŷ=1+1.4x; prediction=8"},{id:"b",label:"ŷ=0.5+1.4x; prediction=7.5"},{id:"c",label:"ŷ=0.5+1.5x; prediction=8"},{id:"d",label:"ŷ=1.4+0.5x; prediction=3.9"}],correctOptionId:"b",feedback:{a:"The slope is right, but the intercept is not. Recalculate the line through the sample means.",c:"The slope is 1.4, not 1.5. Use covariance divided by variance of x.",d:"You have swapped slope and intercept. The intercept is the constant term."}},
  { unit: 10, questionId: "st-u10-q01", topic: "Moving averages", prompt: "For observations 10, 14, 13, 17, 16, what are the three consecutive three-period moving averages?", options:[{id:"a",label:"12.00, 14.00, 15.33"},{id:"b",label:"12.33, 14.67, 15.33"},{id:"c",label:"12.33, 14.00, 15.00"},{id:"d",label:"13.00, 14.67, 16.00"}],correctOptionId:"b",feedback:{a:"Recheck each three-value window. The first window is 10,14,13.",c:"The second and third windows need separate sums and division by three.",d:"You appear to have shifted the windows. Use observations 1–3, 2–4 and 3–5."}},
  { unit: 11, questionId: "st-u11-q01", topic: "Control chart limits", prompt: "For 25 subgroups, Σx̄=4010, ΣR=72, A₂=0.729, D₃=0 and D₄=2.282. What are the X-bar chart limits approximately?", options:[{id:"a",label:"CL=160.4, UCL=162.50, LCL=158.30"},{id:"b",label:"CL=160.4, UCL=166.97, LCL=153.83"},{id:"c",label:"CL=2.88, UCL=6.57, LCL=0"},{id:"d",label:"CL=160.4, UCL=160.4, LCL=160.4"}],correctOptionId:"a",feedback:{b:"You likely used the raw standard deviation or wrong subgroup constant. Use A₂×R-bar.",c:"Those are the R-chart limits, not the X-bar chart limits.",d:"Control limits are not equal to the centre line when process variation is non-zero."}},
  { unit: 12, questionId: "st-u12-q01", topic: "Systematic sampling", prompt: "A frame has 120 units, sample size 12 and random start 7. Which linear systematic sample is selected?", options:[{id:"a",label:"7, 12, 17, …, 62"},{id:"b",label:"7, 17, 27, …, 117"},{id:"c",label:"1, 11, 21, …, 111"},{id:"d",label:"7, 19, 31, …, 119"}],correctOptionId:"b",feedback:{a:"The interval is N/n=10, not 5.",c:"This ignores the stated random start of 7.",d:"The interval is 10. Add 10 repeatedly to the random start."}},
  { unit: 13, questionId: "st-u13-q02", topic: "Weighted stratified mean", prompt: "Three strata have population sizes 600, 300, 100 and means 70, 80, 90. What is the estimated population mean?", options:[{id:"a",label:"80"},{id:"b",label:"75"},{id:"c",label:"70"},{id:"d",label:"240"}],correctOptionId:"b",feedback:{a:"That is the unweighted average of the three means. Weight each mean by its population share.",c:"This ignores the contribution of the other strata.",d:"You added weighted contributions incorrectly or omitted division by total population."}},
  { unit: 14, questionId: "st-u14-q02", topic: "Design effect", prompt: "For average cluster size m=10 and intracluster correlation ρ=0.08, what are DEFF and the effective sample size from n=500?", options:[{id:"a",label:"DEFF=0.72; effective n≈694"},{id:"b",label:"DEFF=1.08; effective n≈463"},{id:"c",label:"DEFF=1.72; effective n≈291"},{id:"d",label:"DEFF=1.80; effective n≈278"}],correctOptionId:"c",feedback:{a:"You omitted the leading 1 in DEFF=1+(m−1)ρ. Clustering should not increase effective sample size here.",b:"You used ρ once rather than multiplying by m−1.",d:"Recheck (m−1)ρ: 9×0.08=0.72, then add 1."}}
];

const questionById = new Map(questionBank.units.flatMap((unit) => unit.questions.map((question) => [question.id, question] as const)));

export const statisticalAssessments = definitions.map((definition) => {
  const sourceQuestion = questionById.get(definition.questionId);
  if (!sourceQuestion) throw new Error(`Assessment references missing question ${definition.questionId}`);
  return { ...definition, sourceQuestion };
});

export function evaluateAssessmentAnswer(unit: number, questionId: string, selectedOptionId: string): AssessmentResult {
  const assessment = statisticalAssessments.find((item) => item.unit === unit && item.questionId === questionId);
  if (!assessment) throw new RangeError("Unknown unit assessment question.");
  if (!assessment.options.some((option) => option.id === selectedOptionId)) throw new RangeError("Unknown answer option.");
  return { unit, questionId, selectedOptionId, correct: selectedOptionId === assessment.correctOptionId, score: selectedOptionId === assessment.correctOptionId ? 1 : 0, attemptedAt: new Date().toISOString() };
}

export function getAssessmentFeedback(unit: number, questionId: string, selectedOptionId: string): string {
  const assessment = statisticalAssessments.find((item) => item.unit === unit && item.questionId === questionId);
  if (!assessment) throw new RangeError("Unknown unit assessment question.");
  if (selectedOptionId === assessment.correctOptionId) return "Correct. Review the worked solution to confirm the reasoning and assumptions.";
  return assessment.feedback[selectedOptionId] ?? "Revisit the relevant lesson and compare each calculation step with the worked solution.";
}

export function summarizeAssessmentResults(results: AssessmentResult[]) {
  const latestByUnit = new Map<number, AssessmentResult>();
  for (const result of results) {
    const previous = latestByUnit.get(result.unit);
    if (!previous || result.attemptedAt > previous.attemptedAt) latestByUnit.set(result.unit, result);
  }
  const correctCount = [...latestByUnit.values()].filter((result) => result.correct).length;
  return { attemptedUnits: latestByUnit.size, correctUnits: correctCount, totalUnits: statisticalAssessments.length, latestScorePercent: Math.round(correctCount / statisticalAssessments.length * 100) };
}
