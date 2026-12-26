import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BookOpen, Calculator, ClipboardList } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { Eyebrow, SurfaceCard } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Statistical Formula Reference",
  description: "A structured reference to statistical formulas, assumptions, notation and method selection across fourteen units.",
};

const sections = [
  { unit: 1, title: "Descriptive statistics", formulas: [
    ["Arithmetic mean", "x̄ = Σxᵢ / n", "Use for numerical data when every observation should contribute; sensitive to extreme values."],
    ["Frequency mean", "x̄ = Σfᵢxᵢ / Σfᵢ", "Use class or value midpoints xᵢ with frequencies fᵢ. For grouped intervals this is an estimate."],
    ["Population variance and SD", "σ² = Σ(xᵢ − μ)² / N;  σ = √σ²", "Use N when the observations are the entire population under study."],
    ["Sample variance and SD", "s² = Σ(xᵢ − x̄)² / (n − 1);  s = √s²", "The n−1 denominator is Bessel's correction for estimating population variance."],
    ["Coefficient of variation", "CV = (SD / mean) × 100%", "Compare relative spread only when the mean is meaningful and positive; it is not invariant to a shifted zero."],
    ["Grouped median", "Median ≈ L + [(N/2 − c.f.) / f]h", "L is the lower class boundary of the median class; c.f. is cumulative frequency before it; f is its frequency; h is class width."]
  ]},
  { unit: 2, title: "Probability", formulas: [
    ["Complement", "P(Aᶜ) = 1 − P(A)", "Use when the complement is simpler to count or calculate."],
    ["Addition rule", "P(A ∪ B) = P(A) + P(B) − P(A ∩ B)", "Subtract overlap. For mutually exclusive events the intersection is zero."],
    ["Conditional probability", "P(A | B) = P(A ∩ B) / P(B)", "Requires P(B) > 0. Read the condition after the vertical bar."],
    ["Multiplication rule", "P(A ∩ B) = P(A)P(B | A)", "For independent events, this reduces to P(A)P(B)."],
    ["Bayes' theorem", "P(Aᵢ | B) = P(B | Aᵢ)P(Aᵢ) / ΣⱼP(B | Aⱼ)P(Aⱼ)", "Partition the possible causes Aᵢ; denominator is total probability of B."]
  ]},
  { unit: 3, title: "Probability distributions", formulas: [
    ["Expectation", "E(X) = Σ x p(x)", "For discrete X. For continuous X, integrate x f(x) over its support."],
    ["Variance", "Var(X) = E(X²) − [E(X)]²", "Equivalent to E[(X−μ)²]. Variance is in squared units."],
    ["Binomial", "P(X=k) = C(n,k)pᵏ(1−p)ⁿ⁻ᵏ;  μ=np;  σ²=np(1−p)", "Fixed n, independent trials, two outcomes and constant success probability p."],
    ["Poisson", "P(X=k) = e⁻λ λᵏ/k!;  μ = σ² = λ", "Counts in a fixed interval under a stable rate and suitable independence assumptions."],
    ["Uniform", "P(c≤X≤d) = (d−c)/(b−a);  μ=(a+b)/2;  σ²=(b−a)²/12", "For a continuous uniform variable on [a,b], with a≤c≤d≤b."],
    ["Standard score", "z = (x − μ) / σ", "Converts a normal observation to standard-deviation units; use the correct tail convention."]
  ]},
  { unit: 4, title: "Sampling distributions", formulas: [
    ["Standard error of mean", "SE(x̄) = σ / √n", "For independent observations with finite population variance; estimate with s/√n when σ is unknown."],
    ["Standard error of proportion", "SE(p̂) = √[p(1−p)/n]", "Approximate large-sample standard error; check expected successes and failures."],
    ["One-sample t statistic", "t = (x̄ − μ₀) / (s/√n);  df=n−1", "Exact under an independent normal sample when population SD is unknown."],
    ["Chi-square variance pivot", "χ² = (n−1)s² / σ₀²;  df=n−1", "Exact under a normal-population model; variance inference is sensitive to non-normality."],
    ["F ratio", "F = MS₁ / MS₂", "A ratio of independent scaled variance estimates; specify numerator and denominator degrees of freedom."]
  ]},
  { unit: 5, title: "Estimation", formulas: [
    ["Estimator bias", "Bias(θ̂) = E(θ̂) − θ", "Expected estimator value minus the fixed target parameter; positive means overestimation on average."],
    ["Mean squared error", "MSE(θ̂) = Var(θ̂) + Bias(θ̂)²", "Compare estimators under squared-error loss; verify that they target the same parameter."],
    ["Unbiased sample variance", "s² = Σ(xᵢ−x̄)²/(n−1)", "For independent sample observations with finite variance; n−1 corrects the divisor-n downward bias."],
    ["General confidence interval", "estimate ± critical value × standard error", "Identify the parameter, estimator, confidence level, assumptions and correct reference distribution."],
    ["Mean, known σ", "x̄ ± z(α/2) σ/√n", "For suitable independent sampling when population standard deviation σ is genuinely known."],
    ["Mean, unknown σ", "x̄ ± t(α/2,n−1) s/√n", "Use t with n−1 degrees of freedom; exact small-sample coverage assumes independent normal observations."],
    ["Sample proportion", "p̂ = x/n", "x is the number with the attribute and n is the sample size."],
    ["Proportion standard error", "SE(p̂) ≈ √[p̂(1−p̂)/n]", "Simple-random-sampling estimate; clustering, weighting and finite populations need design-aware treatment."],
    ["Proportion, Wald approximation", "p̂ ± z(α/2) √[p̂(1−p̂)/n]", "Can have poor coverage near 0 or 1 and in small samples; do not use automatically."],
    ["Wilson centre", "C = [p̂ + z²/(2n)]/[1 + z²/n]", "Score-interval centre; combine with the Wilson half-width in the worked lesson."],
    ["Wilson half-width", "H = z√[p̂(1−p̂)/n + z²/(4n²)]/[1 + z²/n]", "Wilson interval is C ± H; often safer than Wald for small samples or extreme proportions."],
    ["Conservative proportion sample size", "n = z²(0.25)/E²", "Use planning proportion 0.5 when no credible prior value exists; always round up and account separately for nonresponse/design effects."],
    ["Finite population correction", "FPC = √[(N−n)/(N−1)]", "Multiply an SRS-without-replacement standard error by FPC when the sampling fraction is not negligible."]
  ]},
  { unit: 6, title: "Tests of significance", formulas: [
    ["Known-SD mean test", "z = (x̄ − μ₀) / (σ/√n)", "Use when population SD is known and sampling assumptions hold."],
    ["Unknown-SD mean test", "t = (x̄ − μ₀) / (s/√n)", "Use t with n−1 df for a one-sample mean under the stated assumptions."],
    ["Two independent means, Welch", "t = (x̄₁−x̄₂−Δ₀) / √(s₁²/n₁+s₂²/n₂)", "Avoids equal-variance pooling; use Welch-Satterthwaite approximate degrees of freedom."],
    ["Paired mean test", "t = d̄ / (s_d/√n)", "Apply to within-pair differences, not to two independent groups."],
    ["Decision rule", "Reject H₀ when p-value ≤ α", "Otherwise fail to reject H₀; this is not proof that H₀ is true. Select tail before seeing data."]
  ]},
  { unit: 7, title: "Chi-square categorical tests", formulas: [
    ["Pearson chi-square", "χ² = Σ (Oᵢ − Eᵢ)² / Eᵢ", "Observed counts Oᵢ and expected counts Eᵢ must be based on the null model."],
    ["Goodness-of-fit expected count", "Eᵢ = n pᵢ", "For category probability pᵢ specified under H₀; df = k−1−m where m parameters are estimated."],
    ["Independence expected count", "Eᵢⱼ = (row totalᵢ × column totalⱼ) / grand total", "For an r×c contingency table, df=(r−1)(c−1). Check expected-cell adequacy."]
  ]},
  { unit: 8, title: "One-way ANOVA", formulas: [
    ["Total sum of squares", "SST = ΣᵢΣⱼ (xᵢⱼ − x̄..)²", "Total variation around the grand mean."],
    ["Between-group sum of squares", "SSB = Σᵢ nᵢ(x̄ᵢ. − x̄..)²", "Variation explained by group membership."],
    ["Within-group sum of squares", "SSW = ΣᵢΣⱼ (xᵢⱼ − x̄ᵢ.)²", "Residual variation; SST = SSB + SSW."],
    ["ANOVA F statistic", "F = [SSB/(k−1)] / [SSW/(N−k)]", "Tests equality of group means under independence, normal residual and equal-variance assumptions."]
  ]},
  { unit: 9, title: "Regression", formulas: [
    ["Least-squares slope", "b₁ = Σ(xᵢ−x̄)(yᵢ−ȳ) / Σ(xᵢ−x̄)²", "Minimises the sum of squared vertical residuals for simple linear regression."],
    ["Intercept", "b₀ = ȳ − b₁x̄", "The fitted line is ŷ=b₀+b₁x; interpretation depends on whether x=0 is meaningful."],
    ["Residual", "eᵢ = yᵢ − ŷᵢ", "Inspect residual patterns for nonlinearity, unequal variance and unusual observations."],
    ["Coefficient of determination", "R² = 1 − SSE/SST", "For a model with intercept, fraction of sample response variation explained; not proof of causality."]
  ]},
  { unit: 10, title: "Time-series forecasting", formulas: [
    ["Additive decomposition", "Yₜ = Tₜ + Sₜ + Cₜ + Iₜ", "Use when seasonal amplitude is roughly constant across the series."],
    ["Multiplicative decomposition", "Yₜ = Tₜ × Sₜ × Cₜ × Iₜ", "Use when seasonal variation scales with the series level; components are often expressed as indices."],
    ["Moving average", "MAₜ = (1/m) Σⱼ₌₀ᵐ⁻¹ Yₜ₋ⱼ", "A trailing average smooths short-term noise; centred averages are used to estimate trend."],
    ["Simple exponential smoothing", "Lₜ = αYₜ + (1−α)Lₜ₋₁;  Fₜ₊₁ = Lₜ", "0<α≤1; initialise the level explicitly. Larger α responds faster. Basic form assumes no explicit trend or seasonality."],
    ["Linear time trend", "Ŷₜ = a + bt", "With centred t where Σt=0: a=ΣY/n and b=Σ(tY)/Σ(t²). State the time origin and avoid unsupported extrapolation."],
    ["Forecast error", "eₜ = Yₜ − Fₜ", "Positive means actual exceeded forecast; negative means forecast was too high."],
    ["MAE / RMSE", "MAE = mean(|eₜ|);  RMSE = √mean(eₜ²)", "MAE is in original units; RMSE penalises large errors more strongly. Compare on the same chronological holdout periods."]
  ]},
  { unit: 11, title: "Statistical quality control", formulas: [
    ["Three-sigma control limits", "CL = process centre;  UCL/LCL = CL ± 3σ_stat", "Control limits describe process variation; they are not customer specification limits."],
    ["X-bar chart limits", "UCL/LCL = x̄̄ ± A₂R̄", "For subgroup size n using the appropriate control-chart constant A₂."],
    ["R chart limits", "UCL = D₄R̄;  LCL = D₃R̄", "Use constants D₃,D₄ for the subgroup size; lower limit may be zero."],
    ["p chart limits", "p̄ ± 3√[p̄(1−p̄)/n]", "For fraction nonconforming with constant subgroup size; truncate lower limit at zero."],
    ["Capability indices", "Cₚ=(USL−LSL)/(6σ);  Cₚₖ=min[(USL−μ)/(3σ),(μ−LSL)/(3σ)]", "Capability is meaningful only for a stable process and defensible within-process σ."]
  ]},
  { unit: 12, title: "Simple random and systematic sampling", formulas: [
    ["SRS mean estimator", "ȳ = (1/n)Σyᵢ", "Unbiased for population mean under SRS."],
    ["SRS total estimator", "Ŷ = Nȳ", "Estimate population total when frame size N is known."],
    ["Variance of SRS mean", "Var(ȳ) = (1−n/N) S²/n", "Finite population variance convention uses S²=Σ(Yᵢ−Ȳ)²/(N−1)."],
    ["Systematic interval", "k ≈ N/n", "Choose a random start then every kth unit; periodic ordering can bias the result."]
  ]},
  { unit: 13, title: "Stratified sampling", formulas: [
    ["Stratum weight", "Wₕ = Nₕ/N", "Weights sum to one across H strata."],
    ["Stratified mean", "ȳ_st = Σₕ Wₕȳₕ", "Combine stratum means using population shares, not an unweighted average unless sizes are equal."],
    ["Stratified total", "Ŷ_st = Σₕ Nₕȳₕ", "Sum estimated stratum totals."],
    ["Variance of stratified mean", "Var(ȳ_st)=Σₕ Wₕ²(1−fₕ)Sₕ²/nₕ", "For independent SRS without replacement within each stratum; fₕ=nₕ/Nₕ."],
    ["Neyman allocation", "nₕ = n(NₕSₕ)/(ΣⱼNⱼSⱼ)", "Minimum variance allocation at fixed n under equal unit costs; account for costs when unequal."]
  ]},
  { unit: 14, title: "Cluster and multistage sampling", formulas: [
    ["Design effect", "DEFF = Var(complex design estimator) / Var(SRS estimator)", "DEFF above one indicates precision loss relative to SRS; actual value depends on design and estimator."],
    ["Effective sample size", "n_eff ≈ n / DEFF", "A rough precision-equivalent sample size, not a replacement for design-based analysis."],
    ["Intracluster correlation", "ρ = within-cluster correlation", "Positive similarity within clusters commonly inflates variance; cluster size and unequal sizes matter."],
    ["Two-stage selection weight", "wᵢⱼ = 1 / (πᵢ × πⱼ|ᵢ)", "Inverse of overall inclusion probability: select cluster i, then unit j conditional on i."]
  ]}
];

export default function StatisticalFormulaReferencePage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="container course-page">
        <Link href="/courses/statistical-techniques" className="course-back-link"><ArrowLeft aria-hidden="true" size={14} /> Back to Statistical Techniques</Link>
        <section className="course-hero">
          <Eyebrow>Study reference / Fourteen units</Eyebrow>
          <h1 className="course-title">Statistical Formula<br />Reference</h1>
          <p className="course-description">A formula is only useful when its assumptions, symbols and interpretation are understood. Use this guide to select a method, verify conditions and structure a complete solution.</p>
          <div className="course-meta"><span><BookOpen size={14} /> 14 unit references</span><span><Calculator size={14} /> Formula and assumptions</span><span><ClipboardList size={14} /> Method-selection cues</span></div>
        </section>
        <SurfaceCard className="principle-card">
          <div><Eyebrow>How to use this reference</Eyebrow><h2 className="principle-title">Identify the design before substituting numbers.</h2><p className="principle-description">Write the target parameter, confirm the sampling design and assumptions, define every symbol, select the correct reference distribution, calculate without premature rounding, then interpret the result in context. Critical values depend on tail direction and degrees of freedom.</p></div>
        </SurfaceCard>
        <nav aria-label="Formula reference units" className="course-lesson-links">
          {sections.map((section) => <a key={section.unit} href={`#unit-${section.unit}`}>Unit {section.unit}: {section.title}</a>)}
        </nav>
        {sections.map((section) => (
          <section className="course-curriculum" id={`unit-${section.unit}`} key={section.unit} aria-labelledby={`unit-title-${section.unit}`}>
            <Eyebrow>Unit {section.unit.toString().padStart(2, "0")}</Eyebrow>
            <h2 id={`unit-title-${section.unit}`} className="course-section-title">{section.title}</h2>
            <div className="module-list">
              {section.formulas.map(([name, formula, note]) => (
                <SurfaceCard className="module-card" key={name}>
                  <div><h3 className="module-title">{name}</h3><p className="module-topics formula-display"><strong>{"\\("}{formula}{"\\)"}</strong></p><p className="module-topics">{note}</p></div>
                </SurfaceCard>
              ))}
            </div>
          </section>
        ))}
        <SurfaceCard className="principle-card">
          <div><Eyebrow>Continue learning</Eyebrow><h2 className="principle-title">Return to the worked lessons.</h2><p className="principle-description">Use the course curriculum to study derivations, worked examples and practice before relying on this condensed reference.</p><Link href="/courses/statistical-techniques">Open the Statistical Techniques curriculum →</Link></div>
          <BookOpen size={30} aria-hidden="true" color="var(--color-accent)" />
        </SurfaceCard>
      </main>
    </>
  );
}
