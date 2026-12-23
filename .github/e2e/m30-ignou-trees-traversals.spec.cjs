const { test, expect } = require("@playwright/test");

test.describe("M30 IGNOU BCA_NEW trees and traversals", () => {
  test("Unit 6 publishes tree representation and traversal lessons", async ({ page }) => {
    await page.goto("/courses/ignou-mcs-208");
    await expect(page.getByRole("heading", { name: "Unit 6 — Trees" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Tree ADT and Binary Tree Representation" })).toHaveAttribute("href", "/learn/ignou-mcs-208/unit-6-trees/tree-adt-and-binary-tree-representation");
    await expect(page.getByRole("link", { name: "Recursive and Iterative Binary Tree Traversals" })).toBeVisible();
  });

  test("tree ADT lesson links to the MCSL-209 traversal practical", async ({ page }) => {
    await page.goto("/learn/ignou-mcs-208/unit-6-trees/tree-adt-and-binary-tree-representation");
    await expect(page.getByRole("heading", { level: 1, name: "Tree ADT and Binary Tree Representation" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Binary tree recursive and iterative traversals lab" })).toHaveAttribute("href", "/labs/ignou-tree-traversals");
  });

  test("traversal lab steps through recursive inorder visits", async ({ page }) => {
    await page.goto("/labs/ignou-tree-traversals");
    await expect(page.getByRole("heading", { level: 1, name: "Binary tree recursive and iterative traversals" })).toBeVisible();
    await expect(page.getByRole("group", { name: "Binary tree nodes" })).toBeVisible();
    await page.getByRole("button", { name: /Play/ }).click();
    await expect(page.getByText(/Visit node 10 in inorder order/)).toBeVisible();
    await expect(page.getByRole("group", { name: "Visited node order" })).toContainText("10");
  });

  test("traversal lab supports iterative preorder and level-order queue", async ({ page }) => {
    await page.goto("/labs/ignou-tree-traversals");
    await page.locator('select[aria-label="Traversal order"]').selectOption("preorder");
    await page.locator('select[aria-label="Traversal strategy"]').selectOption("iterative");
    await page.getByRole("button", { name: /Play/ }).click();
    await expect(page.getByText(/Push root onto the DFS stack/)).toBeVisible();
    await page.locator('select[aria-label="Traversal order"]').selectOption("level-order");
    await expect(page.locator('select[aria-label="Traversal strategy"]')).toHaveValue("iterative");
  });

  test("Unit 6 links to the existing BST operations lab for session 9", async ({ page }) => {
    await page.goto("/learn/ignou-mcs-208/unit-6-trees/recursive-and-iterative-tree-traversals");
    await expect(page.getByRole("link", { name: "Binary Search Tree operations lab" })).toHaveAttribute("href", "/labs/binary-search-tree");
  });

  test("M30 traversal lab fits a mobile viewport", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/labs/ignou-tree-traversals");
    const size = await page.evaluate(() => ({ width: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth }));
    expect(size.scroll).toBeLessThanOrEqual(size.width + 1);
  });
});
