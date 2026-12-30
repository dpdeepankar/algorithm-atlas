const { test, expect } = require("@playwright/test");
const manifest = require("../../content/courses/dbms/manifest.json");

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
    await expect(page.getByText(/162 worked practice questions \(128 original and 34 past-paper-derived\)/)).toBeVisible();
    await expect(page.getByText(/Route and responsive smoke checks have passed/)).toBeVisible();
    await expect(page.getByText(/128 original curriculum-practice items and 34 paraphrased past-paper-derived items/)).toBeVisible();
    await page.keyboard.press("Tab");
    await expect(page.locator(":focus")).toBeVisible();

    await page.goto(unitSixLesson);
    await expect(page.getByRole("main")).toBeVisible();
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Multivalued Dependencies");
  });

  test("question bank distinguishes original practice from sourced past-paper-derived practice", async ({ page }) => {
    await page.goto("/courses/dbms/question-bank");
    await expect(page.getByRole("main")).toBeVisible();
    await expect(page.getByText("Past-paper-derived", { exact: true }).first()).toBeVisible();
    await expect(page.getByRole("link", { name: "Source paper" })).toHaveCount(34);
    await expect(page.getByText("162 questions", { exact: true })).toBeVisible();
    await expect(page.getByText("128 original · 34 past-paper-derived", { exact: true })).toBeVisible();
    await expect(page.getByText(/34 past-paper-derived/).first()).toBeVisible();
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

  test("all 77 published lesson routes render with named navigation controls", async ({ page }) => {
    test.setTimeout(90_000);
    const modules = new Map(manifest.modules.map((module) => [module.id, module]));
    const lessons = manifest.lessons.filter((lesson) => lesson.status === "published");
    expect(lessons).toHaveLength(77);
    const pageErrors = [];
    page.on("pageerror", (error) => pageErrors.push(error.message));

    for (const lesson of lessons) {
      const module = modules.get(lesson.moduleId);
      expect(module, lesson.id).toBeTruthy();
      const route = `/learn/dbms/${module.slug}/${lesson.slug}`;
      const response = await page.goto(route);
      expect(response?.status(), route).toBe(200);
      await expect(page.getByRole("main"), route).toBeVisible();
      const pageHeadings = page.getByRole("heading", { level: 1 });
      await expect(pageHeadings, route).toHaveCount(1);
      await expect(pageHeadings, route).toBeVisible();

      const unnamedControls = await page.locator("a[href], button").evaluateAll((elements) =>
        elements.filter((element) => {
          // Ignore controls in collapsed/hidden navigation; they are not exposed to users yet.
          if (!element.checkVisibility()) return false;
          const text = element.textContent?.trim();
          const label = element.getAttribute("aria-label")?.trim();
          const title = element.getAttribute("title")?.trim();
          const labelledBy = element.getAttribute("aria-labelledby")?.trim();
          return !(text || label || title || labelledBy);
        }).map((element) => element.outerHTML.slice(0, 180)),
      );
      expect(unnamedControls, `Unnamed visible interactive controls on ${route}`).toEqual([]);

      const imagesWithoutAlt = await page.locator("img:not([alt])").count();
      expect(imagesWithoutAlt, `Images without alt text on ${route}`).toBe(0);
    }
    expect(pageErrors).toEqual([]);
  });

  test("one lesson per unit and every DBMS companion remain usable at 390px", async ({ page }) => {
    const modules = [...manifest.modules].sort((a, b) => a.sequence - b.sequence);
    const firstLessons = modules.map((module) => {
      const lesson = manifest.lessons.find((entry) => entry.moduleId === module.id && entry.status === "published");
      return `/learn/dbms/${module.slug}/${lesson.slug}`;
    });
    const companionRoutes = [
      "/courses/dbms",
      "/courses/dbms/question-bank",
      "/courses/dbms/assessments",
      "/courses/dbms/assessments/blocks",
      "/courses/dbms/practice-papers",
      "/courses/dbms/practicals",
      "/courses/dbms/revision",
    ];

    await page.setViewportSize({ width: 390, height: 844 });
    for (const route of [...firstLessons, ...companionRoutes]) {
      const response = await page.goto(route);
      expect(response?.status(), route).toBe(200);
      await expect(page.getByRole("main"), route).toBeVisible();
      const dimensions = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        content: document.documentElement.scrollWidth,
      }));
      expect(dimensions.content, `Horizontal overflow on ${route}`).toBeLessThanOrEqual(dimensions.viewport);
    }
  });
});
