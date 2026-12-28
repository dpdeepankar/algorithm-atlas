const { test, expect } = require("@playwright/test");

const unitSixLesson =
  "/learn/dbms/unit-06-higher-normal-forms/multivalued-dependencies-and-independent-multivalued-facts";

test.describe("DBMS accessibility and responsive smoke checks", () => {
  test("course and Unit 6 lesson expose semantic landmarks and keyboard-accessible navigation", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/courses/dbms");

    await expect(page.getByRole("main")).toBeVisible();
    const courseHeading = page.getByRole("heading", { level: 1 });
    await expect(courseHeading).toContainText("Database");
    await expect(courseHeading).toContainText("Management Systems");
    await page.keyboard.press("Tab");
    await expect(page.locator(":focus")).toBeVisible();

    await page.goto(unitSixLesson);
    await expect(page.getByRole("main")).toBeVisible();
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Multivalued Dependencies");
  });

  test("DBMS course and lesson fit a narrow mobile viewport without horizontal overflow", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });

    for (const route of ["/courses/dbms", unitSixLesson]) {
      await page.goto(route);
      await expect(page.getByRole("main")).toBeVisible();
      const dimensions = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        content: document.documentElement.scrollWidth,
      }));
      expect(dimensions.content, `Horizontal overflow on ${route}`).toBeLessThanOrEqual(dimensions.viewport);
    }
  });
});
