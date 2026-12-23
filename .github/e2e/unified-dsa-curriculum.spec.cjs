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


  test("bit manipulation lesson is published and links to its paired practical", async ({ page }) => {
    await page.goto("/courses/dsa");
    await expect(page.getByRole("link", { name: "Bit Manipulation: Reasoning with Bits and Compact State", exact: true })).toBeVisible();
    await page.goto("/learn/dsa/bitwise-algorithms/bit-manipulation");
    await expect(page.getByRole("heading", { level: 1, name: "Bit Manipulation: Reasoning with Bits and Compact State" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Bit Manipulation lab" })).toHaveAttribute("href", "/labs/bit-manipulation");
  });

  test("bit manipulation lab evaluates fixed-width operations and subset states", async ({ page }) => {
    await page.goto("/labs/bit-manipulation");
    await expect(page.getByRole("heading", { level: 1, name: "Bit Manipulation" })).toBeVisible();
    await page.getByLabel("Operation").selectOption("xor");
    await expect(page.getByText("7 decimal / 00000111 binary")).toBeVisible();
    await page.getByLabel("Word width").selectOption("32");
    await page.getByLabel("Unsigned value").fill("2147483648");
    await page.getByLabel("Operation").selectOption("set-bit");
    await page.getByLabel("Bit position (LSB = 0)").fill("0");
    await expect(page.getByText("2147483649 decimal / 10000000000000000000000000000001 binary")).toBeVisible();
    await expect(page.getByRole("row")).toHaveCount(9);
    await page.setViewportSize({ width: 375, height: 812 });
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      content: document.documentElement.scrollWidth,
    }));
    expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport + 1);
  });

  test("former course and lesson URLs redirect to canonical DSA URLs", async ({ page }) => {
    await page.goto("/courses/ignou-mcs-208");
    await expect(page).toHaveURL(/\/courses\/dsa$/);
    await page.goto("/learn/ignou-mcs-208/unit-3-lists/skip-lists");
    await expect(page).toHaveURL(/\/learn\/dsa\/advanced-ordered-structures\/skip-lists$/);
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
      await expect(page.getByRole("link", { name: "Data Structures and Algorithms curriculum" })).toHaveAttribute("href", "/courses/dsa");
    }
  });

  test("practical URLs use neutral names and old lab links remain compatible", async ({ page }) => {
    await page.goto("/labs/skip-list");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/Skip-list/);
    await expect(page.getByText(/IGNOU|MCSL-209/i)).toHaveCount(0);
    await page.goto("/labs/ignou-skip-list");
    await expect(page).toHaveURL(/\/labs\/skip-list$/);
  });

  test("dynamic programming lab supports step navigation, validation, reconstruction and mobile layout", async ({ page }) => {
    await page.goto("/labs/dynamic-programming");
    await expect(page.getByRole("heading", { level: 1, name: "Dynamic Programming: State, Transition and Table" })).toBeVisible();

    const next = page.getByRole("button", { name: "Next state" });
    const previous = page.getByRole("button", { name: "Previous" });
    const reset = page.getByRole("button", { name: "Reset" });
    await expect(previous).toBeDisabled();
    await expect(page.getByText("0 / 18", { exact: false })).toBeVisible();

    await next.click();
    await expect(page.getByText("1 / 18", { exact: false })).toBeVisible();
    await expect(previous).toBeEnabled();
    await expect(page.getByText(/dp\[1\]\[0\] = 0/)).toBeVisible();

    await next.click();
    await expect(page.getByText("2 / 18", { exact: false })).toBeVisible();
    await previous.click();
    await expect(page.getByText("1 / 18", { exact: false })).toBeVisible();

    const capacity = page.getByRole("spinbutton", { name: "Knapsack capacity" });
    await capacity.fill("13");
    await expect(page.locator("p.lab-error")).toContainText("0 to 12");
    await expect(next).toBeDisabled();
    await capacity.fill("5");
    await expect(page.locator("p.lab-error")).toHaveCount(0);

    for (let i = 0; i < 18; i += 1) await next.click();
    await expect(page.getByText("18 / 18", { exact: false })).toBeVisible();
    await expect(page.getByText(/Optimal value:/)).toContainText("7");
    await expect(page.getByText(/Selected items:/)).toContainText("A, B");

    await reset.click();
    await expect(previous).toBeDisabled();
    await expect(page.getByText("0 / 18", { exact: false })).toBeVisible();

    await page.setViewportSize({ width: 375, height: 812 });
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      content: document.documentElement.scrollWidth,
    }));
    expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport + 1);
  });


  test("all 20 registered practical routes render without runtime errors", async ({ page }) => {
    test.setTimeout(120_000);
    const routes = [
      "/labs/array-memory",
      "/labs/complexity-analysis",
      "/labs/list-representations",
      "/labs/skip-list",
      "/labs/stack-implementations",
      "/labs/queue-implementations",
      "/labs/tree-traversals",
      "/labs/scapegoat-tree",
      "/labs/binary-trie",
      "/labs/linear-search",
      "/labs/quick-sort",
      "/labs/multi-key-sorting",
      "/labs/external-sorting",
      "/labs/hash-table",
      "/labs/breadth-first-search",
      "/labs/dijkstra",
      "/labs/minimum-spanning-tree",
      "/labs/file-organization",
      "/labs/bit-manipulation",
      "/labs/dynamic-programming",
    ];
    const runtimeErrors = [];
    page.on("pageerror", (error) => runtimeErrors.push(error.message));

    for (const route of routes) {
      await page.goto(route);
      const heading = page.locator("main h1").first();
      await expect(heading, `Practical route did not render a main heading: ${route}`).toBeVisible();
      await expect(heading).not.toBeEmpty();
    }

    expect(runtimeErrors, "Registered practical routes must not throw browser runtime errors").toEqual([]);
  });


  test("stack practical covers array, linked and shared-array modes", async ({ page }) => {
    await page.goto("/labs/stack-implementations");
    await expect(page.getByRole("heading", { level: 1, name: "Stack ADT and multiple stacks" })).toBeVisible();

    const representation = page.getByLabel("Stack representation");
    await representation.selectOption("array-stack");
    await expect(page.getByRole("group", { name: "Array stack slots" })).toBeVisible();
    await page.getByRole("button", { name: /^Next/ }).click();
    await expect(page.getByText(/Push 10 onto the top/)).toBeVisible();

    await representation.selectOption("linked-stack");
    await expect(page.getByRole("group", { name: "Linked stack nodes" })).toBeVisible();
    await expect(page.getByLabel("Stack capacity")).toHaveCount(0);

    await representation.selectOption("two-stacks-one-array");
    await expect(page.getByRole("group", { name: "Shared stack storage" })).toBeVisible();
    await page.getByRole("button", { name: /^Next/ }).click();
    await expect(page.getByText(/Push 10 onto the left stack/)).toBeVisible();
    await page.getByRole("button", { name: /^Next/ }).click();
    await expect(page.getByText(/Push 90 onto the right stack/)).toBeVisible();
    await expect(page.getByRole("group", { name: "Shared stack storage" })).toContainText("10");
    await expect(page.getByRole("group", { name: "Shared stack storage" })).toContainText("90");
  });

  test("queue practical covers circular FIFO, deque and priority ordering", async ({ page }) => {
    await page.goto("/labs/queue-implementations");
    await expect(page.getByRole("heading", { level: 1, name: /Queues, circular queues/ })).toBeVisible();

    const representation = page.getByLabel("Queue representation");
    await representation.selectOption("circular-array-queue");
    await expect(page.getByRole("group", { name: "Queue array slots" })).toBeVisible();
    await page.getByRole("button", { name: /^Next/ }).click();
    await expect(page.getByText(/Enqueue 10 at the rear/)).toBeVisible();

    await representation.selectOption("deque");
    await page.getByRole("button", { name: "Push front" }).click();
    const dequeNext = page.getByRole("button", { name: /^Next/ });
    for (let i = 0; i < 5; i += 1) await dequeNext.click();
    await expect(page.getByText(/Insert 40 at the front of the deque/)).toBeVisible();

    await representation.selectOption("priority-queue");
    await expect(page.getByRole("group", { name: "Priority queue contents" })).toBeVisible();
    const next = page.getByRole("button", { name: /^Next/ });
    for (let i = 0; i < 5; i += 1) await next.click();
    const contents = page.getByRole("group", { name: "Priority queue contents" });
    await expect(contents).toContainText("30");
    await expect(contents).toContainText("10");
    await expect(contents).not.toContainText("20");
  });

});
