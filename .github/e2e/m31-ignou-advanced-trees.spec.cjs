const { test, expect } = require("@playwright/test");

test.describe("M31 IGNOU advanced trees", () => {
  test("Unit 7 publishes the three advanced-tree theory lessons", async ({ page }) => {
    await page.goto("/courses/ignou-mcs-208");
    await expect(page.getByRole("heading", { name: "Unit 7 — Advanced Trees" })).toBeVisible();
    await expect(page.getByRole("link", { name: "AVL Trees: Height Balance, Insertion and Rotations" })).toBeVisible();
    await expect(page.getByRole("link", { name: "B-Trees and Splay Trees" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Red-Black Trees and AA Trees" })).toBeVisible();
  });

  test("M31 theory links to existing AVL and Red-Black practicals", async ({ page }) => {
    await page.goto("/learn/ignou-mcs-208/unit-7-advanced-trees/avl-trees-and-rotations");
    await expect(page.getByRole("heading", { level: 1, name: "AVL Trees: Height Balance, Insertion and Rotations" })).toBeVisible();
    await expect(page.getByRole("link", { name: "AVL insertion lab" })).toHaveAttribute("href", "/labs/avl-tree");
    await page.goto("/learn/ignou-mcs-208/unit-7-advanced-trees/red-black-and-aa-trees");
    await expect(page.getByRole("link", { name: "Red-Black Tree lab" })).toHaveAttribute("href", "/labs/red-black-tree");
  });

  test("course page exposes balanced-tree labs without changing DSA namespace", async ({ page }) => {
    await page.goto("/courses/ignou-mcs-208");
    await expect(page.getByRole("link", { name: "AVL insertion", exact: true })).toHaveAttribute("href", "/labs/avl-tree");
    await expect(page.getByRole("link", { name: "Red-Black insertion", exact: true })).toHaveAttribute("href", "/labs/red-black-tree");
  });
});
