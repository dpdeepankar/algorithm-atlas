const { test, expect } = require("@playwright/test");

test.describe("DBMS full practice paper 1", () => {
  test("enforces the 40 + 3x20 paper structure and reveals worked marking guidance", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/courses/dbms/practice-papers");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Full Practice Papers");
    await page.getByRole("link", { name: "Open full practice paper", exact: true }).click();

    await expect(page.getByRole("heading", { level: 1 })).toContainText("Full Practice Paper 1");
    await expect(page.getByText("180 minutes · 100 marks · Q1 compulsory + any three of Q2–Q5")).toBeVisible();
    await expect(page.getByRole("heading", { name: "Compulsory short and structured questions" })).toBeVisible();
    const submit = page.getByRole("button", { name: "Submit paper and reveal worked solutions" });
    await expect(submit).toBeDisabled();

    const choices = page.getByRole("checkbox", { name: "Attempt this question" });
    await expect(choices).toHaveCount(4);
    await choices.nth(0).check();
    await choices.nth(1).check();
    await choices.nth(2).check();
    await expect(submit).toBeEnabled();
    await expect(choices.nth(3)).toBeDisabled();

    await page.getByRole("textbox", { name: "Your answer: Question 1 part 1" }).fill("External view, conceptual schema, internal storage.");
    await submit.click();
    await expect(page.getByRole("status")).toContainText("Practice attempt complete");
    await expect(page.locator(".dbms-assessment-solution h4")).toHaveCount(24);
    await expect(page.getByText(/Award marks for correct reasoning/)).toBeVisible();
  });

  test("paper route has no horizontal overflow at mobile width", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/courses/dbms/practice-papers/paper-01");
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      content: document.documentElement.scrollWidth,
    }));
    expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport);
  });
});
