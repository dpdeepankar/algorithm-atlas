const { test, expect } = require("@playwright/test");

test.describe("M5 interactive algorithm labs", () => {
  test("labs catalogue exposes sorting and searching algorithms", async ({ page }) => {
    await page.goto("/labs");
    await expect(page.getByRole("heading", { level: 1, name: "Interactive algorithm labs" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Sorting" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Searching" })).toBeVisible();
    await expect(page.getByRole("link", { name: /Bubble sort/ })).toHaveAttribute("href", "/labs/bubble-sort");
    await expect(page.getByRole("link", { name: /Binary search/ })).toHaveAttribute("href", "/labs/binary-search");
  });

  test("sorting lab supports deterministic stepping, reverse stepping, and replay", async ({ page }) => {
    await page.goto("/labs/bubble-sort");
    await expect(page.getByRole("group", { name: "Array values" })).toBeVisible();
    await page.getByRole("button", { name: "Next" }).click();
    await expect(page.getByText("Step 1 /", { exact: false })).toBeVisible();
    await expect(page.getByRole("button", { name: "Previous" })).toBeEnabled();
    await page.getByRole("button", { name: "Previous" }).click();
    await expect(page.getByText("Step 0 /", { exact: false })).toBeVisible();
    await page.getByLabel("Speed").selectOption("300");
    await page.getByRole("button", { name: "Play", exact: true }).click();
    await expect(page.getByText(/Execution complete\./)).toBeVisible({ timeout: 15000 });
    await expect(page.getByText("Sorted correctly")).toBeVisible();
    await page.getByRole("button", { name: "Replay" }).click();
    await expect(page.getByText("Step 0 /", { exact: false })).toBeVisible();
  });

  test("binary search accepts target changes and exposes sorted-input precondition", async ({ page }) => {
    await page.goto("/labs/binary-search");
    await expect(page.getByText("Ascending input")).toBeVisible();
    await page.getByLabel("Target value").fill("46");
    await page.getByRole("button", { name: "Next" }).click();
    await expect(page.getByText(/Check middle index/)).toBeVisible();
    await page.getByLabel("Speed").selectOption("300");
    await page.getByRole("button", { name: "Play", exact: true }).click();
    await expect(page.getByText("Target found")).toBeVisible({ timeout: 10000 });
  });

  test("labs remain usable on a narrow viewport without horizontal overflow", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/labs/insertion-sort");
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      content: document.documentElement.scrollWidth,
    }));
    expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport + 1);
    await expect(page.getByRole("button", { name: "Next" })).toBeVisible();
  });
});
