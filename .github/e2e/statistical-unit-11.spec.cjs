const { test, expect } = require("@playwright/test");

test.describe("Statistical Techniques Unit 11", () => {
  test("renders the beginner-first process-control lesson and its worked practice", async ({ page }) => {
    await page.goto("/learn/statistical-techniques/unit-11-statistical-quality-control/u11-statistical-quality-control");
    await expect(page.getByRole("heading", { level: 1, name: "Quality, Variation and the Logic of Process Control" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Worked example 1: a tiny example" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Independent practice with worked answers" })).toBeVisible();
    await expect(page.getByText(/Control limits describe process behaviour/).first()).toBeVisible();
    const body = await page.locator("main").innerText();
    expect(body).not.toMatch(/\b(?:IGNOU|BCA|BCS-040|semester|university|board)\b/i);
  });

  test("renders chart selection, capability and acceptance sampling explanations", async ({ page }) => {
    await page.goto("/learn/statistical-techniques/unit-11-statistical-quality-control/u11-control-charts-capability-and-acceptance-sampling");
    await expect(page.getByRole("heading", { level: 1, name: "Control Charts, Process Capability and Acceptance Sampling" })).toBeVisible();
    await expect(page.getByText(/Worked example 4: apply a single plan/)).toBeVisible();
    await expect(page.getByText(/Producer's risk/)).toBeVisible();
    await expect(page.getByText(/Cpk = min/)).toBeVisible();
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    expect(overflow).toBe(false);
  });

  test("keeps Unit 11 question bank available with worked solutions", async ({ page }) => {
    await page.goto("/courses/statistical-techniques/question-bank");
    await expect(page.getByText("X-bar and R control limits")).toBeVisible();
    await expect(page.getByText("Single acceptance sampling")).toBeVisible();
    await expect(page.getByText("p-chart limits")).toBeVisible();
  });
});
