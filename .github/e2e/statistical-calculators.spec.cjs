const { test, expect } = require("@playwright/test");

test.describe("Statistical calculator tools", () => {
  test("exposes nine calculators and calculates normal lower-tail probability", async ({ page }) => {
    await page.goto("/courses/statistical-techniques/calculators");
    const calculation = page.getByLabel("Calculation");
    await expect(calculation.locator("option")).toHaveCount(9);
    await calculation.selectOption("normal");
    await page.getByLabel("Threshold value (x)").fill("110");
    await page.getByLabel("Population mean (μ)").fill("100");
    await page.getByLabel("Population SD (σ)").fill("10");
    await expect(page.getByText("0.841345")).toBeVisible();
    await expect(page.getByText("0.158655")).toBeVisible();
  });

  test("parses mixed whitespace and delimiter-separated observations", async ({ page }) => {
    await page.goto("/courses/statistical-techniques/calculators");
    await page.getByLabel("Observations (comma or space separated)").fill("2\t4;4 6\n9");
    const results = page.locator(".stat-calculator-results dl");
    await expect(results.locator("dd").nth(0)).toHaveText("5");
    await expect(results.locator("dd").nth(1)).toHaveText("5");
  });

  test("handles without-replacement probability and finite population correction", async ({ page }) => {
    await page.goto("/courses/statistical-techniques/calculators");
    const calculation = page.getByLabel("Calculation");
    await calculation.selectOption("hypergeometric");
    await page.getByLabel("Population size (N)").fill("10");
    await page.getByLabel("Population successes (K)").fill("4");
    await page.getByLabel("Sample size (n)").fill("3");
    await page.getByLabel("Observed successes (k)").fill("2");
    await expect(page.getByText("0.3", { exact: true })).toBeVisible();
    await calculation.selectOption("fpc");
    await page.getByLabel("Population SD (σ)").fill("22");
    await page.getByLabel("Sample size (n)").fill("50");
    await page.getByLabel("Population size (N)").fill("200");
    await expect(page.getByText("2.7012", { exact: true })).toBeVisible();
  });

  test("calculates proportional and Neyman stratum allocations", async ({ page }) => {
    await page.goto("/courses/statistical-techniques/calculators");
    await page.getByLabel("Calculation").selectOption("stratified");
    await page.getByLabel("Stratum population sizes (Nₕ)").fill("5000, 1000, 2000, 2000");
    await page.getByLabel("Stratum standard deviations (Sₕ)").fill("25, 10, 15, 20");
    await page.getByLabel("Total sample size (n)").fill("500");
    await expect(page.getByText("250, 50, 100, 100")).toBeVisible();
    await expect(page.getByText("305, 24, 73, 98")).toBeVisible();
  });
});
