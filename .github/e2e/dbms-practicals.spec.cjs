const { test, expect } = require("@playwright/test");

test.describe("DBMS practical companion", () => {
  test("lists ten guided sessions with SQL, expected results and verification", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/courses/dbms");
    await page.getByRole("link", { name: "Ten DBMS practical sessions", exact: true }).click();

    await expect(page.getByRole("heading", { level: 1 })).toContainText("DBMS Practical Companion");
    await expect(page.getByText("PostgreSQL 16", { exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Ten practical sessions" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Create a database, schema and constrained tables" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Transactions, isolation and recovery behaviour" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Worked SQL" })).toHaveCount(10);
    await expect(page.getByRole("heading", { name: "Expected results" })).toHaveCount(10);
    await expect(page.getByText(/disposable PostgreSQL 16 practice database/)).toBeVisible();
  });

  test("practical route remains within a 390px viewport", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/courses/dbms/practicals");
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      content: document.documentElement.scrollWidth,
    }));
    expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport);
  });
});
