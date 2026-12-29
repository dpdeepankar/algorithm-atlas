const { test, expect } = require("@playwright/test");

test.describe("DBMS unit assessments", () => {
  test("lists all sixteen units and opens a timed assessment", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/courses/dbms/assessments");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Unit");
    await expect(page.getByRole("link", { name: "Open unit assessment" })).toHaveCount(16);

    await page.goto("/courses/dbms/assessments/unit-01");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Database Management");
    await expect(page.getByText("Time remaining")).toBeVisible();
    await expect(page.getByRole("textbox", { name: /Your answer to question 1/ })).toBeVisible();
    await expect(page.locator(".dbms-assessment-solution h4")).toHaveCount(0);
    await page.getByRole("button", { name: "Submit assessment and reveal solutions" }).click();
    await expect(page.locator(".dbms-assessment-solution h4")).toHaveCount(4);
    await expect(page.getByRole("status")).toContainText("Attempt complete");
  });

  test("assessment fits a narrow mobile viewport", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/courses/dbms/assessments/unit-16");
    await expect(page.getByRole("main")).toBeVisible();
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      content: document.documentElement.scrollWidth,
    }));
    expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport);
  });
});
