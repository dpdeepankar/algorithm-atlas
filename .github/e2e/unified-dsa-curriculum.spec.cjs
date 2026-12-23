const { test, expect } = require("@playwright/test");

test.describe("Unified DSA curriculum", () => {
  test("course page presents all academic additions in one sequence", async ({ page }) => {
    await page.goto("/courses/dsa");
    await expect(page.getByRole("heading", { level: 1, name: /Data Structures.*Algorithms/ })).toBeVisible();
    for (const title of [
      "Skip Lists",
      "B-Trees and Splay Trees",
      "Scapegoat Trees: Height Guarantees Through Rebuilding",
      "Binary Tries: Indexing Fixed-Width Keys by Bits",
      "X-Fast and Y-Fast Tries: Fast Ordered Queries over Integer Universes",
      "Strongly Connected Components",
      "Sorting on Several Keys",
      "External Sorting Algorithms",
      "File Concepts and Organisation",
      "Sequential and Direct Files",
      "Indexed-Sequential Files",
    ]) {
      await expect(page.getByRole("link", { name: title, exact: true })).toBeVisible();
    }
    await expect(page.getByText(/IGNOU|MCS-208|MCSL-209/i)).toHaveCount(0);
    await expect(page.getByRole("link", { name: /Explore the 20 algorithmic patterns/ })).toBeVisible();
  });

  test("former course and lesson URLs redirect to canonical DSA URLs", async ({ page }) => {
    await page.goto("/courses/ignou-mcs-208");
    await expect(page).toHaveURL(/\\/courses\\/dsa$/);
    await page.goto("/learn/ignou-mcs-208/unit-3-lists/skip-lists");
    await expect(page).toHaveURL(/\\/learn\\/dsa\\/advanced-ordered-structures\\/skip-lists$/);
    await expect(page.getByRole("heading", { level: 1, name: "Skip Lists" })).toBeVisible();
  });

  test("new advanced and external-storage lessons render from the canonical registry", async ({ page }) => {
    const routes = [
      "/learn/dsa/advanced-ordered-structures/b-trees-and-splay-trees",
      "/learn/dsa/advanced-ordered-structures/scapegoat-trees",
      "/learn/dsa/integer-and-prefix-tries/binary-tries",
      "/learn/dsa/integer-and-prefix-tries/x-fast-and-y-fast-tries",
      "/learn/dsa/graph-theory-and-traversal/strongly-connected-components",
      "/learn/dsa/sorting-at-scale/external-sorting-algorithms",
      "/learn/dsa/file-organization-and-indexing/indexed-sequential-files",
    ];
    for (const route of routes) {
      await page.goto(route);
      await expect(page.locator("h1.lesson-title"), `Lesson route did not render: ${route}`).toBeVisible();
      await expect(page.getByRole("link", { name: "DSA curriculum" })).toHaveAttribute("href", "/courses/dsa");
    }
  });

  test("practical URLs use neutral names and old lab links remain compatible", async ({ page }) => {
    await page.goto("/labs/skip-list");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/Skip-list/);
    await expect(page.getByText(/IGNOU|MCSL-209/i)).toHaveCount(0);
    await page.goto("/labs/ignou-skip-list");
    await expect(page).toHaveURL(/\\/labs\\/skip-list$/);
  });
});
