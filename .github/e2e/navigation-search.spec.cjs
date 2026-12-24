const { test, expect } = require("@playwright/test");

test.describe("Unified course navigation and search", () => {
  test("courses menu exposes every published course", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");
    await page.getByText("Courses", { exact: true }).click();
    const dropdown = page.locator(".courses-dropdown");
    const dsa = dropdown.getByRole("link", { name: /Data Structures & Algorithms/ });
    const statistics = dropdown.getByRole("link", { name: /Statistical Techniques/ });
    await expect(dsa).toHaveAttribute("href", "/courses/dsa");
    await expect(statistics).toHaveAttribute("href", "/courses/statistical-techniques");
    await expect(dropdown.getByRole("link", { name: /IGNOU|MCS-208/ })).toHaveCount(0);
    await page.keyboard.press("Escape");
    await expect(statistics).toBeHidden();
  });

  test("header search expands, submits a query, and can be dismissed", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");
    await page.getByRole("button", { name: "Open search" }).click();
    const input = page.getByRole("searchbox", { name: "Search courses and concepts" });
    await expect(input).toBeFocused();
    await input.fill("indexed sequential files");
    await input.press("Enter");
    await expect(page).toHaveURL(/\/search\?q=indexed\+sequential\+files/);
    await expect(page.getByRole("searchbox", { name: "Search courses, lessons, concepts, and algorithms" })).toHaveValue("indexed sequential files");
    await expect(page.getByRole("link", { name: /Indexed-Sequential Files/ })).toBeVisible();
  });

  test("mobile navigation exposes all courses and responsive search", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page.getByRole("button", { name: "Open navigation menu" }).click();
    await page.getByText("Courses", { exact: true }).click();
    const dropdown = page.locator(".courses-dropdown");
    await expect(dropdown.getByRole("link", { name: /Data Structures & Algorithms/ })).toBeVisible();
    await expect(dropdown.getByRole("link", { name: /Statistical Techniques/ })).toBeVisible();
    await page.getByRole("button", { name: "Open search" }).click();
    const search = page.getByRole("searchbox", { name: "Search courses and concepts" });
    await expect(search).toBeVisible();
    const box = await search.boundingBox();
    expect(box).not.toBeNull();
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(390);
    await page.keyboard.press("Escape");
    await expect(search).toBeHidden();
  });
});
