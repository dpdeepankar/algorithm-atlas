const { test, expect } = require("@playwright/test");

test.describe("M32 IGNOU graph algorithms", () => {
  test("Unit 8 publishes graph, shortest-path, MST and SCC theory", async ({ page }) => {
    await page.goto("/courses/ignou-mcs-208");
    await expect(page.getByRole("heading", { name: "Unit 8 — Graphs" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Graph Models, Traversal and Connectivity" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Shortest-Path Algorithms" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Minimum-Cost Spanning Trees" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Strongly Connected Components", exact: true })).toBeVisible();
  });

  test("graph lessons link to reused traversal, shortest-path and MST labs", async ({ page }) => {
    await page.goto("/learn/ignou-mcs-208/unit-8-graphs/graph-models-traversal-and-connectivity");
    await expect(page.getByRole("link", { name: "Breadth-First Search lab" })).toHaveAttribute("href", "/labs/breadth-first-search");
    await expect(page.getByRole("link", { name: "Depth-First Search lab" })).toHaveAttribute("href", "/labs/depth-first-search");
    await page.goto("/learn/ignou-mcs-208/unit-8-graphs/shortest-path-algorithms");
    await expect(page.getByRole("link", { name: "Dijkstra shortest-path lab" })).toHaveAttribute("href", "/labs/dijkstra");
    await expect(page.getByRole("link", { name: "Bellman-Ford shortest-path lab" })).toHaveAttribute("href", "/labs/bellman-ford");
    await expect(page.getByRole("link", { name: "Floyd-Warshall all-pairs lab" })).toHaveAttribute("href", "/labs/floyd-warshall");
    await page.goto("/learn/ignou-mcs-208/unit-8-graphs/minimum-cost-spanning-trees");
    await expect(page.getByRole("link", { name: "Minimum Spanning Tree lab" })).toHaveAttribute("href", "/labs/minimum-spanning-tree");
  });

  test("Kosaraju lab exposes both passes and computes the three expected SCCs", async ({ page }) => {
    await page.goto("/labs/strongly-connected-components");
    await expect(page.getByRole("heading", { level: 1, name: "Strongly Connected Components" })).toBeVisible();
    await expect(page.getByText("Pass 1 / Original graph")).toBeVisible();
    await page.getByRole("button", { name: "Next" }).click();
    await expect(page.getByText(/First pass: enter/)).toBeVisible();
    await page.getByRole("combobox", { name: "Playback speed" }).selectOption("300");
    await page.getByRole("button", { name: "Play" }).click();
    await expect(page.getByText("Found 3 strongly connected components", { exact: true })).toBeVisible({ timeout: 30000 });
    await expect(page.getByText("SCC-1")).toBeVisible();
    await expect(page.getByText("SCC-2")).toBeVisible();
    await expect(page.getByText("SCC-3")).toBeVisible();
    await expect(page.getByText("Pass 2 / Transposed graph")).toBeVisible();
  });

  test("course page exposes all M32 graph practicals", async ({ page }) => {
    await page.goto("/courses/ignou-mcs-208");
    await expect(page.getByRole("link", { name: "BFS" })).toHaveAttribute("href", "/labs/breadth-first-search");
    await expect(page.getByRole("link", { name: "Strongly connected components", exact: true })).toHaveAttribute("href", "/labs/strongly-connected-components");
    await expect(page.getByRole("link", { name: "Prim/Kruskal" })).toHaveAttribute("href", "/labs/minimum-spanning-tree");
  });
});
