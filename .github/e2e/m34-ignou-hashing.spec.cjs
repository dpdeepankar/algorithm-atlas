const { test, expect } = require("@playwright/test");

test.describe("M34 IGNOU hashing", () => {
  test("Unit 10 publishes hash functions, collision resolution and maintenance theory", async ({ page }) => {
    await page.goto("/courses/ignou-mcs-208");
    await expect(page.getByRole("heading", { name: "Unit 10 — Hashing" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Hash Functions and Index Mapping" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Collision Resolution and Double Hashing" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Load Factor and Rehashing" })).toBeVisible();
  });

  test("all Unit 10 lessons link to the hash table practical", async ({ page }) => {
    for (const route of [
      "/learn/ignou-mcs-208/unit-10-hashing/hash-functions-and-index-mapping",
      "/learn/ignou-mcs-208/unit-10-hashing/collision-resolution-and-double-hashing",
      "/learn/ignou-mcs-208/unit-10-hashing/load-factor-and-rehashing",
    ]) {
      await page.goto(route);
      await expect(page.getByRole("link", { name: /Hash Table .* lab/ })).toHaveAttribute("href", "/labs/hash-table");
    }
  });

  test("double hashing exposes the home index and key-specific probe step", async ({ page }) => {
    await page.goto("/labs/hash-table");
    await page.getByLabel("Collision strategy").selectOption("double-hashing");
    await page.getByRole("button", { name: "Next" }).click();
    await page.getByRole("button", { name: "Next" }).click();
    await expect(page.getByRole("heading", { name: "hash index", exact: true })).toBeVisible();
    await expect(page.getByText(/secondary step/)).toBeVisible();
    await page.getByRole("combobox", { name: "Playback speed" }).selectOption("300");
    await page.getByRole("button", { name: "Play" }).click();
    await expect(page.getByRole("heading", { name: "complete", exact: true })).toBeVisible({ timeout: 30000 });
    await expect(page.getByText("tac", { exact: true })).toBeVisible();
    await expect(page.getByText("act", { exact: true })).toBeVisible();
    await expect(page.getByText("dog", { exact: true })).toBeVisible();
    await expect(page.getByText("cat", { exact: true })).toHaveCount(0);
  });

  test("course page exposes hashing practical", async ({ page }) => {
    await page.goto("/courses/ignou-mcs-208");
    await expect(page.getByRole("link", { name: "Hash tables and collision strategies", exact: true })).toHaveAttribute("href", "/labs/hash-table");
  });
});
