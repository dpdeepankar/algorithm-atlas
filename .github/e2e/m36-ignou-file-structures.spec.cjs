const { test, expect } = require("@playwright/test");

test.describe("M36 IGNOU file structures", () => {
  test("Unit 12 publishes all three file-structure lessons", async ({ page }) => {
    await page.goto("/courses/ignou-mcs-208");
    await expect(page.getByRole("heading", { name: "Unit 12 — File Structures" })).toBeVisible();
    await expect(page.getByRole("link", { name: "File Concepts and Organisation", exact: true })).toBeVisible();
    await expect(page.getByRole("link", { name: "Sequential and Direct File Organisation", exact: true })).toBeVisible();
    await expect(page.getByRole("link", { name: "Indexed-Sequential File Organisation", exact: true })).toBeVisible();
  });

  test("all Unit 12 lessons link to the file-organisation simulator", async ({ page }) => {
    for (const route of [
      "/learn/ignou-mcs-208/unit-12-file-structures/file-concepts-and-organization",
      "/learn/ignou-mcs-208/unit-12-file-structures/sequential-and-direct-files",
      "/learn/ignou-mcs-208/unit-12-file-structures/indexed-sequential-files",
    ]) {
      await page.goto(route);
      await expect(page.getByRole("link", { name: /File Organisation .* lab/ })).toHaveAttribute("href", "/labs/file-organization");
    }
  });

  test("file-organisation simulator switches strategies and advances deterministic operations", async ({ page }) => {
    await page.goto("/labs/file-organization");
    await expect(page.getByRole("heading", { name: "File Organisation", exact: true })).toBeVisible();
    await expect(page.getByText(/Block reads/)).toBeVisible();
    await page.getByLabel("Organisation").selectOption("indexed");
    await expect(page.getByText("Sparse index", { exact: true })).toBeVisible();
    await page.getByRole("button", { name: "Next step" }).click();
    await expect(page.getByText(/Step 1 \/ 6/)).toBeVisible();
    await page.getByLabel("Operation").selectOption("insert");
    await page.getByLabel("Key").fill("44");
    await page.getByLabel("Value").fill("Ada Lovelace");
    await page.getByRole("button", { name: "Add operation" }).click();
    await expect(page.getByText("Trace limit is 30 operations.", { exact: false })).toHaveCount(0);
    await expect(page.getByText("Ada Lovelace", { exact: true })).toHaveCount(0);
    const next = page.getByRole("button", { name: "Next step" });
    for (let index = 0; index < 8; index += 1) {
      if (await page.getByText("Ada Lovelace", { exact: true }).isVisible().catch(() => false)) break;
      if (await next.isDisabled()) break;
      await next.click();
    }
    await expect(page.getByText("Ada Lovelace", { exact: true })).toBeVisible();
  });

  test("course page exposes the Unit 12 practical", async ({ page }) => {
    await page.goto("/courses/ignou-mcs-208");
    await expect(page.getByRole("link", { name: "File organisation simulator", exact: true })).toHaveAttribute("href", "/labs/file-organization");
  });
});
