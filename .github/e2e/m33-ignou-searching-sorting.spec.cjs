const { test, expect } = require("@playwright/test");

test.describe("M33 IGNOU searching and sorting", () => {
  test("Unit 9 publishes search, internal sort, multi-key and external sort theory", async ({ page }) => {
    await page.goto("/courses/ignou-mcs-208");
    await expect(page.getByRole("heading", { name: "Unit 9 — Searching and Sorting" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Searching Algorithms" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Internal Sorting Algorithms" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Sorting on Several Keys" })).toBeVisible();
    await expect(page.getByRole("link", { name: "External Sorting Algorithms" })).toBeVisible();
  });

  test("search and internal sorting lessons link to existing and new practicals", async ({ page }) => {
    await page.goto("/learn/ignou-mcs-208/unit-9-searching-and-sorting/searching-algorithms");
    await expect(page.getByRole("link", { name: "Linear Search lab" })).toHaveAttribute("href", "/labs/linear-search");
    await expect(page.getByRole("link", { name: "Binary Search lab" })).toHaveAttribute("href", "/labs/binary-search");
    await page.goto("/learn/ignou-mcs-208/unit-9-searching-and-sorting/internal-sorting-algorithms");
    await expect(page.getByRole("link", { name: "Bubble Sort lab" })).toHaveAttribute("href", "/labs/bubble-sort");
    await expect(page.getByRole("link", { name: "Heap Sort lab" })).toHaveAttribute("href", "/labs/heap-sort");
    await page.goto("/learn/ignou-mcs-208/unit-9-searching-and-sorting/sorting-on-several-keys");
    await expect(page.getByRole("link", { name: "Stable Multi-Key Sorting lab" })).toHaveAttribute("href", "/labs/multi-key-sorting");
    await page.goto("/learn/ignou-mcs-208/unit-9-searching-and-sorting/external-sorting-algorithms");
    await expect(page.getByRole("link", { name: "External Merge Sort lab" })).toHaveAttribute("href", "/labs/external-sorting");
  });

  test("heap sort lab produces a correct in-place sorting trace", async ({ page }) => {
    await page.goto("/labs/heap-sort");
    await expect(page.getByRole("heading", { level: 1, name: "Heap sort" })).toBeVisible();
    await page.getByRole("combobox", { name: "Playback speed" }).selectOption("300");
    await page.getByRole("button", { name: "Play" }).click();
    await expect(page.getByText("Sorted correctly", { exact: true })).toBeVisible({ timeout: 30000 });
  });

  test("multi-key lab preserves the order of records tied on all selected keys", async ({ page }) => {
    await page.goto("/labs/multi-key-sorting");
    await expect(page.getByRole("heading", { level: 1, name: "Stable Multi-Key Sorting" })).toBeVisible();
    await page.getByRole("combobox", { name: "Playback speed" }).selectOption("300");
    await page.getByRole("button", { name: "Play" }).click();
    await expect(page.getByText("Stable ordering complete", { exact: true })).toBeVisible({ timeout: 30000 });
    const rows = await page.locator(".multi-key-table tbody tr").evaluateAll((items) => items.map((row) => Array.from(row.querySelectorAll("td"), (cell) => cell.textContent?.trim() ?? "").join(" ")));
    expect(rows).toEqual([
      "R1 Asha Engineering 91",
      "R3 Chloe Engineering 91",
      "R7 Gabe Engineering 91",
      "R4 Dev Engineering 82",
      "R2 Ben Finance 82",
      "R5 Eli Finance 82",
      "R6 Farah Sales 91",
      "R8 Hana Sales 91",
    ]);
  });

  test("external sort respects memory capacity and merge fan-in", async ({ page }) => {
    await page.goto("/labs/external-sorting");
    await expect(page.getByRole("heading", { level: 1, name: "External Merge Sort" })).toBeVisible();
    await page.getByRole("combobox", { name: "Memory capacity" }).selectOption("6");
    await page.getByRole("combobox", { name: "Merge fan-in" }).selectOption("3");
    await page.getByRole("combobox", { name: "Playback speed" }).selectOption("300");
    await page.getByRole("button", { name: "Play" }).click();
    await expect(page.locator(".lab-result-found")).toContainText("Final output: 1, 3, 5, 7, 9, 12, 14, 16, 19, 22, 25, 29, 31, 34, 38, 42", { timeout: 30000 });
  });

  test("course page exposes the complete Unit 9 practical set", async ({ page }) => {
    await page.goto("/courses/ignou-mcs-208");
    await expect(page.getByRole("link", { name: "Linear search" })).toHaveAttribute("href", "/labs/linear-search");
    await expect(page.getByRole("link", { name: "Heap sort" })).toHaveAttribute("href", "/labs/heap-sort");
    await expect(page.getByRole("link", { name: "Multi-key sorting" })).toHaveAttribute("href", "/labs/multi-key-sorting");
    await expect(page.getByRole("link", { name: "External sorting", exact: true })).toHaveAttribute("href", "/labs/external-sorting");
  });
});
