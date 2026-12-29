const { test, expect } = require("@playwright/test");

test.describe("DBMS block assessments", () => {
  test("lists four blocks and unlocks all eight worked solutions after submission", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/courses/dbms/assessments/blocks");
    await expect(page.getByRole("link", { name: "Open block assessment" })).toHaveCount(4);

    await page.goto("/courses/dbms/assessments/blocks/block-01");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Introduction to Database Systems");
    await expect(page.getByRole("textbox", { name: /Your answer to question 1/ })).toBeVisible();
    await expect(page.locator(".dbms-assessment-solution h4")).toHaveCount(0);
    await page.getByRole("button", { name: "Submit assessment and reveal solutions" }).click();
    await expect(page.locator(".dbms-assessment-solution h4")).toHaveCount(8);
    await expect(page.getByRole("status")).toContainText("Attempt complete");
  });

  test("block assessment remains within a narrow mobile viewport", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/courses/dbms/assessments/blocks/block-04");
    await expect(page.getByRole("main")).toBeVisible();
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      content: document.documentElement.scrollWidth,
    }));
    expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport);
  });
});
