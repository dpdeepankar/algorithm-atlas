const { test, expect } = require("@playwright/test");

test.describe("Multi-domain homepage", () => {
  test("presents every published learning path and practical entry point", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto("/");

    await expect(page.getByRole("heading", { level: 1, name: /Learn the ideas\. Understand the systems\./ })).toBeVisible();

    const dsa = page.getByRole("link", { name: /Explore DSA/ });
    const dbms = page.getByRole("link", { name: /Explore DBMS/ });
    const statistics = page.getByRole("link", { name: /Explore statistics/ });
    await expect(dsa).toHaveAttribute("href", "/courses/dsa");
    await expect(dbms).toHaveAttribute("href", "/courses/dbms");
    await expect(statistics).toHaveAttribute("href", "/courses/statistical-techniques");

    await expect(page.getByRole("link", { name: "Open labs" })).toHaveAttribute("href", "/labs");
    await expect(page.getByRole("link", { name: "Explore patterns" })).toHaveAttribute("href", "/patterns");
    await expect(page.getByRole("link", { name: "Open DBMS practicals" })).toHaveAttribute("href", "/courses/dbms/practicals");
  });

  test("keeps all learning paths usable on a narrow mobile viewport", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    await expect(page.getByRole("link", { name: /Explore DSA/ })).toBeVisible();
    await expect(page.getByRole("link", { name: /Explore DBMS/ })).toBeVisible();
    await expect(page.getByRole("link", { name: /Explore statistics/ })).toBeVisible();

    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      document: document.documentElement.scrollWidth,
    }));
    expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport);
  });
});
