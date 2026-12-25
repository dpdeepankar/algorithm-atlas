const { test, expect } = require("@playwright/test");

test.describe("Statistical Techniques PYQ question bank", () => {
  test("renders all fourteen units, provenance labels and worked solutions", async ({ page }) => {
    await page.goto("/courses/statistical-techniques");
    await page.getByRole("link", { name: /Past-paper question bank/ }).click();
    await expect(page).toHaveURL(/\/courses\/statistical-techniques\/question-bank$/);
    await expect(page.getByRole("heading", { level: 1, name: /Question Bank/ })).toBeVisible();
    await expect(page.getByText("10 verified source papers · December 2021–June 2026")).toBeVisible();
    await expect(page.getByRole("link", { name: /Open original paper/ })).toHaveCount(10);
    await expect(page.getByRole("link", { name: "December 2021 · Open original paper" })).toHaveAttribute("href", "https://webservices.ignou.ac.in/Pre-Question/Question%20Paper%20December%202021/SOCIS/BCA/BCS-040.pdf");
    await expect(page.getByRole("link", { name: "June 2026 · Open original paper" })).toHaveAttribute("href", "https://www.ignou.ac.in/viewFile/ldd/qpjune2026/BCS-040.pdf");
    await expect(page.getByRole("heading", { level: 2, name: "Questions, solutions and remediation" })).toBeVisible();
    await expect(page.getByRole("heading", { level: 3, name: "Cluster and Multistage Sampling" })).toBeVisible();
    await expect(page.getByText("Binomial distribution: model, probability and moments", { exact: true })).toBeVisible();
    await expect(page.getByText("Curriculum extension", { exact: true })).toHaveCount(54);
    await expect(page.getByText(/Past-paper pattern: .*December 2025 · Q2/).first()).toBeVisible();
    const firstSolution = page.locator("details.stat-question-solution").first();
    await firstSolution.locator("summary").click();
    await expect(firstSolution.getByText(/Squared deviations/)).toBeVisible();
    await expect(firstSolution.getByRole("heading", { name: "Common mistakes and remediation" })).toBeVisible();
    await expect(page.getByText(/\b(?:IGNOU|BCA|BCS-040|semester|university|board)\b/i)).toHaveCount(0);
  });

  test("formula reference uses the shared mathematical renderer", async ({ page }) => {
    await page.goto("/courses/statistical-techniques/formula-reference");
    await expect(page.getByRole("heading", { level: 1, name: /Statistical Formula Reference/ })).toBeVisible();
    await expect(page.locator("mjx-container").first()).toBeVisible({ timeout: 15000 });
  });

  test("renders inline mathematics inside a detailed lesson", async ({ page }) => {
    await page.goto("/learn/statistical-techniques/unit-01-descriptive-statistics/u01-data-and-frequency-distributions");
    await expect(page.getByRole("heading", { level: 1, name: "Data, Variables and Frequency Distributions" })).toBeVisible();
    await expect(page.locator(".lesson-prose mjx-container").first()).toBeVisible({ timeout: 15000 });
  });

  test("question bank remains usable at a narrow viewport", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/courses/statistical-techniques/question-bank");
    await expect(page.getByRole("heading", { level: 1, name: /Question Bank/ })).toBeVisible();
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      content: document.documentElement.scrollWidth,
    }));
    expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport + 1);
  });
});
