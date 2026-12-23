const { test, expect } = require("@playwright/test");

test.describe("Responsive primary navigation and search", () => {
  test("courses are grouped in a keyboard-accessible dropdown", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");
    const courses = page.getByText("Courses", { exact: true });
    await courses.click();
    await expect(page.getByRole("link", { name: /Data Structures & Algorithms/ })).toHaveAttribute("href", "/courses/dsa");
    await expect(page.getByRole("link", { name: /IGNOU BCA_NEW/ })).toHaveAttribute("href", "/courses/ignou-mcs-208");
    await page.keyboard.press("Escape");
    await expect(page.getByRole("link", { name: /Data Structures & Algorithms/ })).toBeHidden();
  });

  test("header search expands, submits a query, and can be dismissed", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");
    await page.getByRole("button", { name: "Open search" }).click();
    const input = page.getByRole("searchbox", { name: "Search courses and concepts" });
    await expect(input).toBeFocused();
    await input.fill("binary search");
    await input.press("Enter");
    await expect(page).toHaveURL(/\/search\?q=binary\+search/);
    await expect(page.getByRole("searchbox", { name: "Search courses, lessons, concepts, and algorithms" })).toHaveValue("binary search");
  });

  test("mobile navigation keeps courses discoverable and search fits the viewport", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page.getByRole("button", { name: "Open navigation menu" }).click();
    await page.getByText("Courses", { exact: true }).click();
    await expect(page.getByRole("link", { name: /IGNOU BCA_NEW/ })).toBeVisible();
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
