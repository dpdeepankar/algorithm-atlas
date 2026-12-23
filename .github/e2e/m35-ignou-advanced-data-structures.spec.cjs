const { test, expect } = require("@playwright/test");

test.describe("M35 IGNOU advanced data structures", () => {
  test("Unit 11 publishes scapegoat, binary trie and X-fast/Y-fast theory", async ({ page }) => {
    await page.goto("/courses/ignou-mcs-208");
    await expect(page.getByRole("heading", { name: "Unit 11 — Advanced Data Structures" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Scapegoat Trees", exact: true })).toBeVisible();
    await expect(page.getByRole("link", { name: "Binary Tries", exact: true })).toBeVisible();
    await expect(page.getByRole("link", { name: "X-Fast and Y-Fast Tries", exact: true })).toBeVisible();
  });

  test("Unit 11 lessons expose the correct practicals and reused character trie", async ({ page }) => {
    await page.goto("/learn/ignou-mcs-208/unit-11-advanced-data-structures/scapegoat-trees");
    await expect(page.getByRole("link", { name: "Scapegoat Tree visualizer" })).toHaveAttribute("href", "/labs/scapegoat-tree");
    await page.goto("/learn/ignou-mcs-208/unit-11-advanced-data-structures/binary-tries");
    await expect(page.getByRole("link", { name: "Binary Trie visualizer" })).toHaveAttribute("href", "/labs/binary-trie");
    await expect(page.getByRole("link", { name: /Character Trie and Prefix Search/ })).toHaveAttribute("href", "/labs/trie");
    await page.goto("/learn/ignou-mcs-208/unit-11-advanced-data-structures/x-fast-and-y-fast-tries");
    await expect(page.getByRole("heading", { name: "X-Fast and Y-Fast Tries", exact: true })).toBeVisible();
  });

  test("scapegoat lab exposes alpha, size metrics and deterministic rebuild events", async ({ page }) => {
    await page.goto("/labs/scapegoat-tree");
    await expect(page.getByRole("heading", { name: "Scapegoat Tree", exact: true })).toBeVisible();
    await expect(page.getByText("Historical max (q)")).toBeVisible();
    await expect(page.getByLabel("Alpha")).toHaveValue("0.667");
    const next = page.getByRole("button", { name: "Next step" });
    let foundScapegoat = false;
    for (let index = 0; index < 60; index += 1) {
      if (await page.getByText("find-scapegoat", { exact: true }).isVisible().catch(() => false)) {
        foundScapegoat = true;
        break;
      }
      if (await next.isDisabled()) break;
      await next.click();
    }
    expect(foundScapegoat).toBe(true);
  });

  test("binary trie displays leading zeroes and validates the fixed-width universe", async ({ page }) => {
    await page.goto("/labs/binary-trie");
    await expect(page.getByRole("heading", { name: "Binary Trie", exact: true })).toBeVisible();
    const next = page.getByRole("button", { name: "Next step" });
    let reachedLastKey = false;
    for (let index = 0; index < 100; index += 1) {
      if (await page.getByText("00001110", { exact: true }).isVisible().catch(() => false)) {
        reachedLastKey = true;
        break;
      }
      if (await next.isDisabled()) break;
      await next.click();
    }
    expect(reachedLastKey).toBe(true);
    await page.getByLabel("Unsigned key (8-bit)").fill("256");
    await page.getByRole("button", { name: "Add operation" }).click();
    await expect(page.getByText("For an 8-bit trie, enter an integer from 0 to 255.", { exact: true })).toBeVisible();
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(page.locator(".binary-trie-canvas")).toBeVisible();
  });

  test("advanced data structure labs are discoverable from the IGNOU course page", async ({ page }) => {
    await page.goto("/courses/ignou-mcs-208");
    await expect(page.getByRole("link", { name: "Scapegoat trees", exact: true })).toHaveAttribute("href", "/labs/scapegoat-tree");
    await expect(page.getByRole("link", { name: "Binary tries", exact: true })).toHaveAttribute("href", "/labs/binary-trie");
    await expect(page.getByRole("link", { name: "Character trie and prefix search (reused)", exact: true })).toHaveAttribute("href", "/labs/trie");
  });
});
