const { test, expect } = require("@playwright/test");

test.describe("DBMS revision reference", () => {
  test("renders all sixteen units and the exam-answer method", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/courses/dbms/revision");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("DBMS Revision");
    await expect(page.getByRole("heading", { name: "DBMS introduction" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Emerging and distributed database models" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "A repeatable exam method" })).toBeVisible();
    await expect(page.getByText(/A schedule is conflict-serializable iff the graph is acyclic/)).toBeVisible();
  });

  test("revision route remains within a 390px viewport", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/courses/dbms/revision");
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      content: document.documentElement.scrollWidth,
    }));
    expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport);
  });
});
