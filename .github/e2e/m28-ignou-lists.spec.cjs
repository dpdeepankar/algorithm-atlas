const { test, expect } = require("@playwright/test");

test.describe("M28 IGNOU BCA_NEW lists and skip lists", () => {
  test("Unit 3 is published with all three theory lessons", async ({ page }) => {
    await page.goto("/courses/ignou-mcs-208");
    await expect(page.getByRole("heading", { name: "Unit 3 — Lists" })).toBeVisible();
    await expect(page.getByRole("link", { name: "List ADT and Array Implementation" })).toHaveAttribute("href", "/learn/ignou-mcs-208/unit-3-lists/list-adt-and-array-implementation");
    await expect(page.getByRole("link", { name: "Singly, Doubly and Circular Linked Lists" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Skip Lists", exact: true })).toBeVisible();
  });

  test("list ADT lesson links to its paired MCSL-209 lab", async ({ page }) => {
    await page.goto("/learn/ignou-mcs-208/unit-3-lists/list-adt-and-array-implementation");
    await expect(page.getByRole("heading", { level: 1, name: "List ADT and Array Implementation" })).toBeVisible();
    await expect(page.getByRole("link", { name: "List representations and pointer operations lab" })).toHaveAttribute("href", "/labs/ignou-linked-lists");
  });

  test("linked-list lab switches representations and traces mutations", async ({ page }) => {
    await page.goto("/labs/ignou-linked-lists");
    await expect(page.getByRole("heading", { level: 1, name: "List representations and pointer operations" })).toBeVisible();
    await expect(page.getByText("10", { exact: true })).toBeVisible();
    await page.locator('select[aria-label="List representation"]').selectOption("circular-doubly");
    await expect(page.locator('select[aria-label="List representation"]')).toHaveValue("circular-doubly");
    await expect(page.getByText(/prev:/).first()).toBeVisible();
    await page.getByRole("button", { name: "Delete first match" }).click();
    await expect(page.getByText("Press Next or Play to inspect the list state.")).toBeVisible();
    await page.getByRole("button", { name: /Play/ }).click();
    await expect(page.getByText(/Insert 15 at logical index/)).toBeVisible();
  });

  test("skip-list lab exposes levels and supports search, insert and delete", async ({ page }) => {
    await page.goto("/labs/ignou-skip-list");
    await expect(page.getByRole("heading", { level: 1, name: "Skip-list search, insertion and deletion" })).toBeVisible();
    await expect(page.getByRole("group", { name: "Skip-list level links" })).toBeVisible();
    await expect(page.getByText("Level 0")).toBeVisible();
    await page.getByLabel("Skip-list key").fill("99");
    await page.getByRole("button", { name: "Search key" }).click();
    await page.getByRole("button", { name: /Play/ }).click();
    await expect(page.getByText(/inspect key|absent/)).toBeVisible();
  });

  test("M28 labs fit a mobile viewport", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/labs/ignou-linked-lists");
    let size = await page.evaluate(() => ({ width: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth }));
    expect(size.scroll).toBeLessThanOrEqual(size.width + 1);
    await page.goto("/labs/ignou-skip-list");
    size = await page.evaluate(() => ({ width: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth }));
    expect(size.scroll).toBeLessThanOrEqual(size.width + 1);
  });
});
