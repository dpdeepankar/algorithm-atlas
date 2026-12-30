const { test, expect } = require("@playwright/test");

test.describe("M1 homepage and course navigation", () => {
  test("homepage presents all learning paths and the DSA path opens correctly", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(/Learn the ideas\.\\s*Understand the systems\./);
    await expect(page.getByRole("link", { name: /Explore DSA/i })).toHaveAttribute("href", "/courses/dsa");
    await expect(page.getByRole("link", { name: /Explore DBMS/i })).toHaveAttribute("href", "/courses/dbms");
    await expect(page.getByRole("link", { name: /Explore statistics/i })).toHaveAttribute("href", "/courses/statistical-techniques");

    await page.getByRole("link", { name: /Explore DSA/i }).click();
    await expect(page).toHaveURL((url) => url.pathname === "/courses/dsa");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Data Structures");
    await expect(page.getByRole("heading", { name: "A deliberate progression" })).toBeVisible();
    await expect(page.locator("#curriculum-title").locator("xpath=..").locator(".module-card")).toHaveCount(11);
    await expect(page.locator("#domains-title").locator("xpath=..").locator(".module-card")).toHaveCount(5);
  });

  test("primary navigation links work and the brand returns home", async ({ page }) => {
    await page.goto("/");
    const navigation = page.getByRole("navigation", { name: "Primary navigation" });

    await navigation.getByText("Courses", { exact: true }).click();
    await navigation.getByRole("link", { name: /Data Structures & Algorithms/ }).click();
    await expect(page).toHaveURL((url) => url.pathname === "/courses/dsa");

    await page.getByRole("link", { name: "Algorithm Atlas home" }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("mobile menu opens, exposes navigation links, and closes after navigation", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");

    const menuButton = page.getByRole("button", { name: "Open navigation menu" });
    const navigation = page.getByRole("navigation", { name: "Primary navigation" });

    await expect(menuButton).toBeVisible();
    await menuButton.click();
    await expect(page.getByRole("button", { name: "Close navigation menu" })).toHaveAttribute("aria-expanded", "true");
    await expect(navigation.getByText("Courses", { exact: true })).toBeVisible();
    await navigation.getByText("Courses", { exact: true }).click();
    await expect(navigation.getByRole("link", { name: /Data Structures & Algorithms/ })).toBeVisible();

    await navigation.getByRole("link", { name: /Data Structures & Algorithms/ }).click();
    await expect(page).toHaveURL(/\/courses\/dsa$/);
    await expect(page.getByRole("button", { name: "Open navigation menu" })).toHaveAttribute("aria-expanded", "false");
  });

  test("theme toggle applies dark mode and persists it after reload", async ({ page }) => {
    await page.goto("/");
    const themeButton = page.getByRole("button", { name: "Switch to dark theme" });

    await themeButton.click();
    await expect(page.locator("html")).toHaveClass(/dark/);
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await expect(page.getByRole("button", { name: "Switch to light theme" })).toBeVisible();

    await page.reload();
    await expect(page.locator("html")).toHaveClass(/dark/);
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

    await page.getByRole("button", { name: "Switch to light theme" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  });

  test("layout has no horizontal overflow at supported viewport widths", async ({ page }) => {
    for (const width of [375, 390, 680, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");
      const dimensions = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        content: document.documentElement.scrollWidth,
      }));

      expect(
        dimensions.content,
        `Unexpected horizontal overflow at viewport width ${width}px`,
      ).toBeLessThanOrEqual(dimensions.viewport + 1);
    }
  });

  test("keyboard can reach the skip link and primary navigation", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    await expect(page.locator("a.skip-link")).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "Algorithm Atlas home" })).toBeFocused();
  });

  test("homepage and course page do not emit uncaught page errors", async ({ page }) => {
    const pageErrors = [];
    page.on("pageerror", (error) => pageErrors.push(error.message));

    await page.goto("/");
    await page.goto("/courses/dsa");

    expect(pageErrors).toEqual([]);
  });
});


test.describe("M3 learner progress and bookmarks", () => {
  test("lesson completion persists and updates the course progress summary", async ({ page }) => {
    await page.goto("/learn/dsa/algorithmic-foundations/problem-modelling");
    await page.getByRole("button", { name: "Mark lesson as complete" }).click();
    await expect(page.getByRole("button", { name: "Mark lesson as incomplete" })).toHaveAttribute("aria-pressed", "true");

    await page.reload();
    await expect(page.getByRole("button", { name: "Mark lesson as incomplete" })).toHaveAttribute("aria-pressed", "true");

    await page.goto("/courses/dsa");
    await expect(page.getByText("1 of 76 lessons completed")).toBeVisible();
    await expect(page.getByRole("progressbar", { name: "Published lessons completed" })).toHaveAttribute("aria-valuenow", "1");
  });

  test("bookmarks persist, appear in the saved lessons page, and can be removed", async ({ page }) => {
    await page.goto("/learn/dsa/algorithmic-foundations/problem-modelling");
    await page.getByRole("button", { name: "Save lesson" }).click();
    await expect(page.getByRole("button", { name: "Remove saved lesson" })).toHaveAttribute("aria-pressed", "true");

    await page.goto("/bookmarks");
    await expect(page.getByRole("heading", { name: "Modelling a computational problem" })).toBeVisible();
    await page.getByRole("button", { name: "Remove" }).click();
    await expect(page.getByRole("heading", { name: "No saved lessons yet" })).toBeVisible();
  });
});

test.describe("M2 published lesson reading", () => {
  test("published lesson opens from the curriculum with content and navigation", async ({ page }) => {
    await page.goto("/courses/dsa");
    await page.getByRole("link", { name: "Modelling a computational problem" }).click();

    await expect(page).toHaveURL(/\/learn\/dsa\/algorithmic-foundations\/problem-modelling$/);
    await expect(page.getByRole("heading", { level: 1, name: "Modelling a computational problem" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Start with the contract" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "A modelling checklist" })).toBeVisible();
    await expect(page.getByRole("navigation", { name: "On this page" })).toContainText("Why constraints matter");
    await expect(page.getByRole("link", { name: /Next lesson/ })).toBeVisible();
  });

  test("lesson navigation moves to the next published lesson", async ({ page }) => {
    await page.goto("/learn/dsa/algorithmic-foundations/problem-modelling");
    await page.getByRole("link", { name: /Next lesson/ }).click();

    await expect(page).toHaveURL(/\/learn\/dsa\/algorithmic-foundations\/mathematical-foundations-for-dsa$/);
    await expect(page.getByRole("heading", { level: 1, name: "Mathematical foundations for DSA", exact: true }).first()).toBeVisible();
  });
});


test.describe("M4 curriculum search", () => {
  test("search resolves aliases and opens the DSA curriculum", async ({ page }) => {
    await page.goto("/search");
    const input = page.getByRole("searchbox", { name: "Search courses, lessons, concepts, and algorithms" });
    await input.fill("DFS");
    await expect(page.getByText("Depth-first search", { exact: true })).toBeVisible();
    await expect(page.getByText("Matched an alias")).toBeVisible();
    await page.getByRole("link", { name: /Depth-first search/ }).click();
    await expect(page).toHaveURL((url) => url.pathname === "/courses/dsa");
  });

  test("search provides a useful empty state and clear action", async ({ page }) => {
    await page.goto("/search");
    const input = page.getByRole("searchbox", { name: "Search courses, lessons, concepts, and algorithms" });
    await input.fill("unfindable-topic-xyz");
    await expect(page.getByRole("heading", { name: /No results for/ })).toBeVisible();
    await page.getByRole("button", { name: "Clear search" }).click();
    await expect(page.getByText("Explore the curriculum")).toBeVisible();
  });

  test("search is reachable from primary navigation", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Open search" }).click();
    const headerSearch = page.getByRole("searchbox", { name: "Search courses and concepts" });
    await expect(headerSearch).toBeFocused();
    await headerSearch.press("Enter");
    await expect(page).toHaveURL((url) => url.pathname === "/search");
    await expect(page.getByRole("heading", { name: "Find what you need to understand." })).toBeVisible();
  });
});

test.describe("M5 lesson and lab pairing", () => {
  test("searching lesson links to both search labs", async ({ page }) => {
    await page.goto("/learn/dsa/algorithmic-foundations/searching-algorithms");
    await expect(page.getByRole("link", { name: "Linear Search lab" })).toHaveAttribute("href", "/labs/linear-search");
    await expect(page.getByRole("link", { name: "Binary Search lab" })).toHaveAttribute("href", "/labs/binary-search");
  });

  test("sorting lessons link to the three elementary sorting labs", async ({ page }) => {
    await page.goto("/learn/dsa/algorithmic-foundations/sorting-fundamentals");
    await expect(page.getByRole("link", { name: "Bubble Sort lab" })).toHaveAttribute("href", "/labs/bubble-sort");
    await expect(page.getByRole("link", { name: "Selection Sort lab" })).toHaveAttribute("href", "/labs/selection-sort");
    await expect(page.getByRole("link", { name: "Insertion Sort lab" })).toHaveAttribute("href", "/labs/insertion-sort");
  });
});


test.describe("Independent algorithmic patterns curriculum", () => {
  test("pattern index supports search, theory navigation and progress persistence", async ({ page }) => {
    await page.goto("/patterns");
    await expect(page.getByRole("heading", { name: "Algorithmic Patterns Atlas" })).toBeVisible();
    await expect(page.getByText("20 stable pattern records")).toBeVisible();
    const search = page.getByRole("searchbox", { name: "Search patterns" });
    await search.fill("sliding window");
    await expect(page.getByRole("heading", { name: "Sliding windows" })).toBeVisible();
    await page.getByRole("checkbox", { name: "Mastered" }).check();
    await expect(page.getByText("1 of 20 patterns mastered")).toBeVisible();
    await page.reload();
    await expect(page.getByText("1 of 20 patterns mastered")).toBeVisible();
    await page.getByRole("link", { name: "Strings" }).first().click();
    await expect(page).toHaveURL(/\/learn\/dsa\//);
  });
});
