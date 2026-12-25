const { test, expect } = require("@playwright/test");

test.describe("Statistical Techniques cumulative practice", () => {
  test("shows one worked question from each unit without exam mechanics", async ({ page }) => {
    await page.goto("/courses/statistical-techniques/cumulative-practice");
    await expect(page.getByRole("heading", { level: 1, name: /Cumulative Practice/ })).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: "Work through the units" })).toBeVisible();
    await expect(page.locator(".module-card")).toHaveCount(14);
    await expect(page.getByRole("heading", { level: 3, name: /Descriptive Statistics/ })).toBeVisible();
    await expect(page.getByRole("heading", { level: 3, name: /Cluster and Multistage Sampling/ })).toBeVisible();
    await expect(page.getByText("untimed and unscored", { exact: false })).toBeVisible();
    await expect(page.getByText(/timer|countdown|score your attempt|mock exam/i)).toHaveCount(0);
  });

  test("reveals complete reasoning and remediation for a selected question", async ({ page }) => {
    await page.goto("/courses/statistical-techniques/cumulative-practice");
    const firstSolution = page.locator("details.stat-question-solution").first();
    await firstSolution.locator("summary").click();
    await expect(firstSolution.locator("ol li").first()).toBeVisible();
    await expect(firstSolution.getByRole("heading", { name: "Common mistakes and remediation" })).toBeVisible();
  });
});
