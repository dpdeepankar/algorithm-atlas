const { test, expect } = require("@playwright/test");

test.describe("M29 IGNOU BCA_NEW stacks and queues", () => {
  test("Units 4 and 5 are published with paired practical links", async ({ page }) => {
    await page.goto("/courses/ignou-mcs-208");
    await expect(page.getByRole("heading", { name: "Unit 4 — Stacks" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Stacks and Multiple Stacks" })).toHaveAttribute("href", "/learn/ignou-mcs-208/unit-4-stacks/stacks-and-multiple-stacks");
    await expect(page.getByRole("heading", { name: "Unit 5 — Queues" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Queues, Circular Queues, Deques and Priority Queues" })).toBeVisible();
  });

  test("stack lesson links to the stack ADT lab", async ({ page }) => {
    await page.goto("/learn/ignou-mcs-208/unit-4-stacks/stacks-and-multiple-stacks");
    await expect(page.getByRole("heading", { level: 1, name: "Stacks and Multiple Stacks" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Stack ADT and multiple stacks lab" })).toHaveAttribute("href", "/labs/ignou-stacks");
  });

  test("stack lab switches to two stacks sharing one array", async ({ page }) => {
    await page.goto("/labs/ignou-stacks");
    await expect(page.getByRole("heading", { level: 1, name: "Stack ADT and multiple stacks" })).toBeVisible();
    await page.locator('select[aria-label="Stack representation"]').selectOption("two-stacks-one-array");
    await expect(page.getByRole("group", { name: "Shared stack storage" })).toBeVisible();
    await page.getByRole("button", { name: "Push left" }).click();
    await page.getByRole("button", { name: /Play/ }).click();
    await expect(page.getByText(/Push 10 onto the left stack/)).toBeVisible();
  });

  test("queue lab compares circular buffers, deque and priority ordering", async ({ page }) => {
    await page.goto("/labs/ignou-queues");
    await expect(page.getByRole("heading", { level: 1, name: "Queues, circular queues, deques and priority queues" })).toBeVisible();
    await expect(page.getByRole("group", { name: "Queue array slots" })).toBeVisible();
    await page.locator('select[aria-label="Queue representation"]').selectOption("priority-queue");
    await expect(page.getByRole("group", { name: "Priority queue contents" })).toBeVisible();
    await page.getByRole("button", { name: "Enqueue by priority" }).click();
    await page.getByRole("button", { name: /Play/ }).click();
    await expect(page.getByText(/Insert 10 by descending priority/)).toBeVisible();
  });

  test("multiple queues expose independent FIFO fronts over shared capacity", async ({ page }) => {
    await page.goto("/labs/ignou-queues");
    await page.locator('select[aria-label="Queue representation"]').selectOption("multiple-queues");
    await expect(page.getByRole("group", { name: "Two queues sharing storage" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Queue 0" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Queue 1" })).toBeVisible();
  });

  test("M29 stack and queue labs fit a mobile viewport", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/labs/ignou-stacks");
    let size = await page.evaluate(() => ({ width: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth }));
    expect(size.scroll).toBeLessThanOrEqual(size.width + 1);
    await page.goto("/labs/ignou-queues");
    size = await page.evaluate(() => ({ width: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth }));
    expect(size.scroll).toBeLessThanOrEqual(size.width + 1);
  });
});
