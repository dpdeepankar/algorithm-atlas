const { test, expect } = require("@playwright/test");

test.describe("M27 IGNOU BCA_NEW paired theory and lab", () => {
  test("course overview exposes MCS-208 and MCSL-209 with published units", async ({ page }) => {
    await page.goto("/courses/ignou-mcs-208");
    await expect(page.getByRole("heading", { level: 1, name: /Data Structures/ })).toBeVisible();
    await expect(page.getByText("MCS-208 · 4 credits")).toBeVisible();
    await expect(page.getByText("MCSL-209 · 2 credits")).toBeVisible();
    await expect(page.getByRole("heading", { name: "Unit 1 — Analysis of Algorithms" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Unit 2 — Arrays, Pointers and Structures" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Arrays, Pointers and Structures" })).toHaveAttribute(
      "href",
      "/learn/ignou-mcs-208/unit-2-arrays-pointers-and-structures/arrays-pointers-and-structures",
    );
  });

  test("Unit 2 lesson renders syllabus concepts and links to its paired lab", async ({ page }) => {
    await page.goto("/learn/ignou-mcs-208/unit-2-arrays-pointers-and-structures/arrays-pointers-and-structures");
    await expect(page.getByRole("heading", { level: 1, name: "Arrays, Pointers and Structures" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Two-dimensional arrays" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Sparse matrices" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Polynomial representation" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Array memory and sparse representation lab" })).toHaveAttribute("href", "/labs/ignou-array-memory");
  });

  test("array memory lab calculates addresses, sparse triplets and polynomial values", async ({ page }) => {
    await page.goto("/labs/ignou-array-memory");
    await expect(page.getByRole("heading", { level: 1, name: "Array memory and sparse representation" })).toBeVisible();
    await expect(page.getByText("1020", { exact: true })).toBeVisible();
    await expect(page.getByText("1028", { exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Sparse triplet representation" })).toBeVisible();
    await expect(page.getByText("3 non-zero values", { exact: false })).toBeVisible();
    await expect(page.getByText("P(2) = -15", { exact: false })).toBeVisible();
    await page.getByLabel("Row index").fill("0");
    await page.getByLabel("Column index").fill("0");
    await expect(page.getByText("1000", { exact: true })).toHaveCount(2);
  });

  test("lab validates malformed matrices and handles all-zero sparse input", async ({ page }) => {
    await page.goto("/labs/ignou-array-memory");
    await page.getByLabel("Matrix values").fill("1 2\n3");
    await expect(page.getByText(/Use a rectangular matrix/)).toBeVisible();
    await page.getByLabel("Matrix values").fill("0 0\n0 0");
    await page.getByLabel("Column index").fill("1");
    await expect(page.getByRole("heading", { name: "Sparse triplet representation" })).toBeVisible();
    await expect(page.getByText(/0 non-zero values/)).toBeVisible();
  });

  test("IGNOU content is searchable and search opens the correct course route", async ({ page }) => {
    await page.goto("/search");
    await page.getByRole("searchbox", { name: "Search courses, lessons, concepts, and algorithms" }).fill("sparse matrices");
    await page.locator("a[href=\"/learn/ignou-mcs-208/unit-2-arrays-pointers-and-structures/arrays-pointers-and-structures\"]").click();
    await expect(page).toHaveURL(/\/learn\/ignou-mcs-208\/unit-2-arrays-pointers-and-structures\/arrays-pointers-and-structures$/);
  });


  test("Unit 1 analysis lesson links to its paired complexity lab", async ({ page }) => {
    await page.goto("/learn/ignou-mcs-208/unit-1-analysis-of-algorithms/analysis-of-algorithms");
    await expect(page.getByRole("heading", { level: 1, name: "Analysis of Algorithms" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Algorithm analysis and operation counts lab" })).toHaveAttribute("href", "/labs/ignou-complexity-analysis");
  });

  test("complexity lab compares exact counts and doubled-input growth", async ({ page }) => {
    await page.goto("/labs/ignou-complexity-analysis");
    await expect(page.getByRole("heading", { level: 1, name: "Algorithm analysis and operation counts" })).toBeVisible();
    await expect(page.getByText("36", { exact: true })).toBeVisible();
    await expect(page.getByText("136", { exact: true })).toBeVisible();
    await page.getByLabel("Growth model").selectOption("linear");
    await expect(page.getByText("8", { exact: true })).toBeVisible();
    await expect(page.getByText("16", { exact: true })).toBeVisible();
    await page.getByLabel("Input size n").fill("0");
    await expect(page.getByText(/Input size must be an integer/)).toBeVisible();
  });

  test("course and lab remain usable on a narrow viewport", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/courses/ignou-mcs-208");
    let dimensions = await page.evaluate(() => ({ viewport: document.documentElement.clientWidth, content: document.documentElement.scrollWidth }));
    expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport + 1);
    await page.goto("/labs/ignou-array-memory");
    dimensions = await page.evaluate(() => ({ viewport: document.documentElement.clientWidth, content: document.documentElement.scrollWidth }));
    expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport + 1);
  });
});
