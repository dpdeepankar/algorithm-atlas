const { test, expect } = require("@playwright/test");

const unitSixLesson =
  "/learn/dbms/unit-06-higher-normal-forms/multivalued-dependencies-and-independent-multivalued-facts";

test.describe("DBMS accessibility and responsive smoke checks", () => {
  test("course and Unit 6 lesson expose semantic landmarks and keyboard-accessible navigation", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/courses/dbms");

    await expect(page.getByRole("main")).toBeVisible();
    const courseHeading = page.getByRole("heading", { level: 1 });
    await expect(courseHeading).toContainText("Database");
    await expect(courseHeading).toContainText("Management Systems");
    await expect(page.getByText(/162 worked practice questions \(128 original and 34 current-code-derived\)/)).toBeVisible();
    await page.keyboard.press("Tab");
    await expect(page.locator(":focus")).toBeVisible();

    await page.goto(unitSixLesson);
    await expect(page.getByRole("main")).toBeVisible();
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Multivalued Dependencies");
  });

  test("question bank distinguishes original practice from sourced MCS-207-derived practice", async ({ page }) => {
    await page.goto("/courses/dbms/question-bank");
    await expect(page.getByRole("main")).toBeVisible();
    await expect(page.getByText("MCS-207 past-paper-derived", { exact: true }).first()).toBeVisible();
    await expect(page.getByRole("link", { name: "Official paper" })).toHaveCount(34);
    await expect(page.getByText("162 questions", { exact: true })).toBeVisible();
    await expect(page.getByText(/34 MCS-207-derived/).first()).toBeVisible();
  });

  test("DBMS course and lesson fit a narrow mobile viewport without horizontal overflow", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });

    for (const route of ["/courses/dbms", unitSixLesson]) {
      await page.goto(route);
      await expect(page.getByRole("main")).toBeVisible();
      const dimensions = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        content: document.documentElement.scrollWidth,
      }));
      expect(dimensions.content, `Horizontal overflow on ${route}`).toBeLessThanOrEqual(dimensions.viewport);
    }
  });

  test("course landing exposes the correct companion destinations", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/courses/dbms");

    const destinations = [
      { name: "Unit-wise worked practice", href: "/courses/dbms/question-bank" },
      { name: "16 timed unit assessments", href: "/courses/dbms/assessments" },
      { name: "4 timed block assessments", href: "/courses/dbms/assessments/blocks" },
      { name: "Full-length practice papers, including three complete papers", href: "/courses/dbms/practice-papers" },
      { name: "Ten DBMS practical sessions", href: "/courses/dbms/practicals" },
      { name: "DBMS revision and quick reference", href: "/courses/dbms/revision" },
    ];

    for (const destination of destinations) {
      const link = page.getByRole("link", { name: destination.name, exact: true });
      await expect(link).toBeVisible();
      await expect(link).toHaveAttribute("href", destination.href);
      const response = await page.goto(destination.href);
      expect(response?.status(), destination.href).toBe(200);
      await expect(page.getByRole("main")).toBeVisible();
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await page.goto("/courses/dbms");
    }
  });
});
