const { test, expect } = require("@playwright/test");

test.describe("M5 interactive algorithm labs", () => {
  test("labs catalogue exposes sorting and searching algorithms", async ({ page }) => {
    await page.goto("/labs");
    await expect(page.getByRole("heading", { level: 1, name: "Interactive algorithm labs" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Sorting", exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Searching" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Strings" })).toBeVisible();
    await expect(page.getByRole("link", { name: /Naive substring search/ })).toHaveAttribute("href", "/labs/string-search");
    await expect(page.getByRole("link", { name: /Bubble sort/ })).toHaveAttribute("href", "/labs/bubble-sort");
    await expect(page.getByRole("link", { name: /Binary search/ })).toHaveAttribute("href", "/labs/binary-search");
  });

  test("sorting lab supports deterministic stepping, reverse stepping, and replay", async ({ page }) => {
    await page.goto("/labs/bubble-sort");
    await expect(page.getByRole("group", { name: "Array values" })).toBeVisible();
    await page.getByRole("button", { name: "Next" }).click();
    await expect(page.getByText("Step 1 /", { exact: false })).toBeVisible();
    await expect(page.getByRole("button", { name: "Previous" })).toBeEnabled();
    await page.getByRole("button", { name: "Previous" }).click();
    await expect(page.getByText("Step 0 /", { exact: false })).toBeVisible();
    await page.getByLabel("Speed").selectOption("300");
    await page.getByRole("button", { name: "Play", exact: true }).click();
    await expect(page.getByText(/Execution complete\./)).toBeVisible({ timeout: 25000 });
    await expect(page.getByText("Sorted correctly")).toBeVisible();
    await page.getByRole("button", { name: "Replay" }).click();
    await expect(page.getByText("Step 0 /", { exact: false })).toBeVisible();
  });

  test("binary search accepts target changes and exposes sorted-input precondition", async ({ page }) => {
    await page.goto("/labs/binary-search");
    await expect(page.getByText("Ascending input")).toBeVisible();
    const values = (await page.locator(".lab-array-item strong").allTextContents()).map(Number);
    const target = values[Math.floor(values.length / 2)];
    await page.getByLabel("Target value").fill(String(target));
    await page.getByRole("button", { name: "Next" }).click();
    await expect(page.getByText(/Check middle index/)).toBeVisible();
    await page.getByLabel("Speed").selectOption("300");
    await page.getByRole("button", { name: "Play", exact: true }).click();
    await expect(page.getByText("Target found")).toBeVisible({ timeout: 10000 });
  });

  test("labs remain usable on a narrow viewport without horizontal overflow", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/labs/insertion-sort");
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      content: document.documentElement.scrollWidth,
    }));
    expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport + 1);
    await expect(page.getByRole("button", { name: "Next" })).toBeVisible();
  });
});

test.describe("M5.2 efficient comparison sorting", () => {
  test("catalogue exposes Merge Sort and Quicksort", async ({ page }) => {
    await page.goto("/labs");
    await expect(page.getByRole("link", { name: /Merge Sort/ })).toHaveAttribute("href", "/labs/merge-sort");
    await expect(page.getByRole("link", { name: /Quicksort/ })).toHaveAttribute("href", "/labs/quick-sort");
  });

  test("Merge Sort replays a deterministic trace and produces sorted output", async ({ page }) => {
    await page.goto("/labs/merge-sort?seed=987&size=12&min=-20&max=20&generator=mulberry32-v1");
    await expect(page.getByRole("heading", { level: 1, name: "Merge Sort" })).toBeVisible();
    await page.getByLabel("Speed").selectOption("300");
    await page.getByRole("button", { name: "Play", exact: true }).click();
    await expect(page.getByText("Sorted correctly", { exact: true })).toBeVisible({ timeout: 45000 });
    await page.getByRole("button", { name: "Replay" }).click();
    await expect(page.getByText("Step 0 /", { exact: false })).toBeVisible();
  });

  test("Quicksort handles duplicate-heavy input and fits narrow viewports", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/labs/quick-sort?seed=12&size=16&min=5&max=5&generator=mulberry32-v1");
    await expect(page.getByRole("heading", { level: 1, name: "Quicksort" })).toBeVisible();
    await page.getByLabel("Speed").selectOption("300");
    await page.getByRole("button", { name: "Play", exact: true }).click();
    await expect(page.getByText("Sorted correctly", { exact: true })).toBeVisible({ timeout: 20000 });
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      content: document.documentElement.scrollWidth,
    }));
    expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport + 1);
  });

  test("published comparison-sorting lesson links to both labs", async ({ page }) => {
    await page.goto("/learn/dsa/algorithmic-foundations/efficient-comparison-sorting");
    await expect(page.getByRole("heading", { level: 1, name: "Efficient Comparison Sorting" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Merge Sort lab" })).toHaveAttribute("href", "/labs/merge-sort");
    await expect(page.getByRole("link", { name: "Quicksort lab" })).toHaveAttribute("href", "/labs/quick-sort");
  });
});

test.describe("M5.1 reproducible seeded input", () => {
  async function readValues(page) {
    return page.locator(".lab-array-item strong").allTextContents();
  }

  test("restores the exact generated input from a shared experiment URL", async ({ page }) => {
    const url = "/labs/bubble-sort?seed=12345&size=10&min=-5&max=25&generator=mulberry32-v1";
    await page.goto(url);
    await expect(page.getByLabel("Seed")).toHaveValue("12345");
    await expect(page.getByLabel("Array size")).toHaveValue("10");
    const firstRun = await readValues(page);
    await page.reload();
    await expect(page.getByLabel("Seed")).toHaveValue("12345");
    await expect.poll(() => readValues(page)).toEqual(firstRun);
    expect(firstRun).toHaveLength(10);
    expect(firstRun.every((value) => Number(value) >= -5 && Number(value) <= 25)).toBe(true);
  });

  test("generates and shares a new reproducible seed", async ({ page }) => {
    await page.goto("/labs/insertion-sort");
    await page.getByLabel("Seed").fill("98765");
    await page.getByLabel("Array size").fill("6");
    await page.getByLabel("Minimum value").fill("1");
    await page.getByLabel("Maximum value").fill("50");
    await page.getByRole("button", { name: "Generate from seed" }).click();
    await expect(page).toHaveURL(/seed=98765/);
    await expect(page).toHaveURL(/size=6/);
    const generated = await readValues(page);
    await page.reload();
    await expect.poll(() => readValues(page)).toEqual(generated);
  });

  test("keeps binary search input sorted after seeded generation", async ({ page }) => {
    await page.goto("/labs/binary-search?seed=77&size=12&min=-10&max=90&generator=mulberry32-v1");
    const values = (await readValues(page)).map(Number);
    expect(values).toHaveLength(12);
    expect(values).toEqual([...values].sort((a, b) => a - b));
  });

  test("reports invalid generation bounds without replacing the current input", async ({ page }) => {
    await page.goto("/labs/bubble-sort");
    const before = await readValues(page);
    await page.getByLabel("Minimum value").fill("100");
    await page.getByLabel("Maximum value").fill("10");
    await page.getByRole("button", { name: "Generate from seed" }).click();
    await expect(page.locator(".lab-generation-error")).toHaveText("Minimum cannot be greater than maximum.");
    await expect.poll(() => readValues(page)).toEqual(before);
  });

  test("displayed default seed matches the initial generated input", async ({ page }) => {
    await page.goto("/labs/bubble-sort");
    const initial = await readValues(page);
    await expect(page.getByLabel("Seed")).toHaveValue("20261221");
    await page.getByRole("button", { name: "Generate from seed" }).click();
    await expect.poll(() => readValues(page)).toEqual(initial);
  });
});


test.describe("M6 generic visualization and tree lab", () => {
  test("catalogue exposes the tree lab", async ({ page }) => {
    await page.goto("/labs");
    await expect(page.getByRole("heading", { name: "Trees" })).toBeVisible();
    await expect(page.getByRole("link", { name: /Binary Search Tree/ })).toHaveAttribute("href", "/labs/binary-search-tree");
  });

  test("BST lab steps through comparisons and insertions, then replays", async ({ page }) => {
    await page.goto("/labs/binary-search-tree");
    await expect(page.getByRole("heading", { level: 1, name: "Binary Search Tree" })).toBeVisible();
    await expect(page.getByRole("img", { name: "Binary Search Tree with 0 nodes" })).toHaveCount(0);
    await expect(page.getByText(/The tree is empty/)).toBeVisible();

    await page.getByRole("button", { name: "Next" }).click();
    await expect(page.getByRole("img", { name: "Binary Search Tree with 1 nodes" })).toBeVisible();
    await expect(page.getByText(/Insert 50 as the root node/)).toBeVisible();

    await page.getByRole("button", { name: "Next" }).click();
    await expect(page.getByText(/Compare 30 with node 50/)).toBeVisible();

    await page.getByLabel("Speed").selectOption("300");
    await page.getByRole("button", { name: "Play", exact: true }).click();
    await expect(page.getByText("Tree contains 7 nodes")).toBeVisible({ timeout: 15000 });
    await page.getByRole("button", { name: "Replay" }).click();
    await expect(page.getByText("Step 0 /", { exact: false })).toBeVisible();
  });

  test("BST lab supports user insertions and reports duplicates", async ({ page }) => {
    await page.goto("/labs/binary-search-tree");
    await page.getByLabel("Value to insert").fill("55");
    await page.getByRole("button", { name: "Insert value" }).click();
    await expect(page.getByText("Insertion order: 50 → 30 → 70 → 20 → 40 → 60 → 80 → 55")).toBeVisible();
    await page.getByRole("button", { name: "Play", exact: true }).click();
    await expect(page.getByText("Tree contains 8 nodes")).toBeVisible({ timeout: 15000 });

    await page.getByLabel("Value to insert").fill("55");
    await page.getByRole("button", { name: "Insert value" }).click();
    await page.getByLabel("Speed").selectOption("300");
    await page.getByRole("button", { name: "Play", exact: true }).click();
    await expect(page.getByText(/already exists\. Duplicate insertion is ignored/)).toBeVisible({ timeout: 10000 });
    await expect(page.getByText("Tree contains 8 nodes")).toBeVisible({ timeout: 10000 });
  });

  test("BST lab traces leaf, one-child, and two-child deletion", async ({ page }) => {
    await page.goto("/labs/binary-search-tree");
    await page.getByLabel("Value to delete").fill("30");
    await page.getByRole("button", { name: "Delete value" }).click();
    const successorMessage = page.getByText(/Replace 30 with inorder successor 40/);
    for (let step = 0; step < 40 && await successorMessage.count() === 0; step += 1) {
      await page.getByRole("button", { name: "Next" }).click();
    }
    await expect(successorMessage).toBeVisible();
    for (let step = 0; step < 40 && await page.getByText("Tree contains 6 nodes").count() === 0; step += 1) {
      await page.getByRole("button", { name: "Next" }).click();
    }
    await expect(page.getByText("Tree contains 6 nodes")).toBeVisible();
  });

  test("tree lab remains within a narrow viewport", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/labs/binary-search-tree");
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      content: document.documentElement.scrollWidth,
    }));
    expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport + 1);
    await expect(page.getByRole("button", { name: "Next" })).toBeVisible();
  });
});


test.describe("M16 balanced search tree fundamentals", () => {
  test("TR06 teaches height bounds and links to the BST height explorer", async ({ page }) => {
    await page.goto("/learn/dsa/trees-and-hierarchical-structures/balanced-search-tree-fundamentals");
    await expect(page.getByRole("heading", { level: 1, name: "Balanced Search Tree Fundamentals", exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Derive the height bounds" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Major balancing strategies" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Binary Search Tree lab" })).toHaveAttribute("href", "/labs/binary-search-tree");
  });

  test("BST explorer contrasts balanced and sorted insertion heights", async ({ page }) => {
    await page.goto("/labs/binary-search-tree");
    for (let step = 0; step < 100 && await page.getByText("Tree contains 7 nodes").count() === 0; step += 1) {
      await page.getByRole("button", { name: "Next" }).click();
    }
    await expect(page.getByText("Tree contains 7 nodes")).toBeVisible();
    await expect(page.locator(".lab-metrics").getByText("2", { exact: true })).toHaveCount(2);
    await expect(page.getByText("actual height (edges)")).toBeVisible();
    await page.getByRole("button", { name: "Load sorted order" }).click();
    for (let step = 0; step < 100 && await page.getByText("Tree contains 7 nodes").count() === 0; step += 1) {
      await page.getByRole("button", { name: "Next" }).click();
    }
    await expect(page.getByText("Tree contains 7 nodes")).toBeVisible();
    await expect(page.locator(".lab-metrics").getByText("6", { exact: true })).toBeVisible();
    await expect(page.getByText("minimum possible height")).toBeVisible();
    await page.getByRole("button", { name: "Load balanced order" }).click();
    await expect(page.getByText("Insertion order: 50 → 30 → 70 → 20 → 40 → 60 → 80")).toBeVisible();
  });
});

test.describe("M17 AVL trees and rotations", () => {
  test("TR07 teaches the AVL invariant and links to the AVL lab", async ({ page }) => {
    await page.goto("/learn/dsa/trees-and-hierarchical-structures/avl-trees");
    await expect(page.getByRole("heading", { level: 1, name: "AVL Trees", exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Why the invariant guarantees logarithmic height" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "The four rotation cases" })).toBeVisible();
    await expect(page.getByRole("link", { name: "AVL Tree lab" })).toHaveAttribute("href", "/labs/avl-tree");
  });

  test("catalogue exposes AVL Tree under Trees", async ({ page }) => {
    await page.goto("/labs");
    await expect(page.getByRole("link", { name: "AVL Tree" })).toHaveAttribute("href", "/labs/avl-tree");
  });

  test("all four insertion cases restore BST ordering and AVL balance", async ({ page }) => {
    await page.goto("/labs/avl-tree");
    const cases = [
      { button: "Load LL case", rotations: ["Right rotation at"] },
      { button: "Load RR case", rotations: ["Left rotation at"] },
      { button: "Load LR case", rotations: ["Left rotation at", "Right rotation at"] },
      { button: "Load RL case", rotations: ["Right rotation at", "Left rotation at"] },
    ];

    for (const item of cases) {
      await page.getByRole("button", { name: item.button }).click();
      const messages = [];
      for (let step = 0; step < 40; step += 1) {
        const message = await page.locator(".lab-event-message").innerText();
        messages.push(message);
        if (await page.locator(".lab-result-found").count()) break;
        await page.getByRole("button", { name: "Next" }).click();
      }
      await expect(page.locator(".lab-result-found")).toHaveText("AVL insertion complete · 3 nodes");
      for (const rotation of item.rotations) {
        expect(messages.some((message) => message.includes(rotation))).toBe(true);
      }
      const factors = (await page.locator(".tree-node-meta").allTextContents()).map((text) => Number(text.replace("BF ", "")));
      expect(factors).toHaveLength(3);
      expect(factors.every((factor) => Math.abs(factor) <= 1)).toBe(true);
      await expect(page.getByRole("img", { name: "AVL tree with 3 nodes" })).toBeVisible();
    }
  });

  test("AVL lab rejects invalid values and supports custom insertions", async ({ page }) => {
    await page.goto("/labs/avl-tree");
    await page.getByLabel("AVL value to insert").fill("");
    await page.getByRole("button", { name: "Insert value" }).click();
    await expect(page.locator(".lab-generation-error")).toHaveText("Enter a finite numeric value.");
    await page.getByLabel("AVL value to insert").fill("25");
    await page.getByRole("button", { name: "Insert value" }).click();
    await expect(page.getByText("Insertion order: 30 → 20 → 10 → 25")).toBeVisible();
  });
});

test.describe("M18 red-black trees and insertion repair", () => {
  test("TR08 teaches colour invariants and links to the red-black lab", async ({ page }) => {
    await page.goto("/learn/dsa/trees-and-hierarchical-structures/red-black-trees");
    await expect(page.getByRole("heading", { level: 1, name: "Red-Black Trees", exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { name: "The five red-black properties" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Insertion repair: the uncle determines the case" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Red-Black Tree lab" })).toHaveAttribute("href", "/labs/red-black-tree");
  });

  test("catalogue exposes Red-Black Tree under Trees", async ({ page }) => {
    await page.goto("/labs");
    await expect(page.getByRole("link", { name: "Red-Black Tree" })).toHaveAttribute("href", "/labs/red-black-tree");
  });

  test("recolouring, line, and triangle cases restore the red-black invariants", async ({ page }) => {
    await page.goto("/labs/red-black-tree");
    const cases = [
      { button: "Load red-uncle case", expected: ["red uncle"], nodes: 4 },
      { button: "Load left-line case", expected: ["Right rotation at"], nodes: 3 },
      { button: "Load right-line case", expected: ["Left rotation at"], nodes: 3 },
      { button: "Load left-triangle case", expected: ["Left rotation at", "Right rotation at"], nodes: 3 },
      { button: "Load right-triangle case", expected: ["Right rotation at", "Left rotation at"], nodes: 3 },
    ];

    for (const item of cases) {
      await page.getByRole("button", { name: item.button }).click();
      const messages = [];
      for (let step = 0; step < 60; step += 1) {
        messages.push(await page.locator(".lab-event-message").innerText());
        if (await page.locator(".lab-result-found").count()) break;
        await page.getByRole("button", { name: "Next" }).click();
      }
      await expect(page.locator(".lab-result-found")).toHaveText(`Red-black insertion complete · ${item.nodes} nodes`);
      for (const expected of item.expected) {
        expect(messages.some((message) => message.includes(expected))).toBe(true);
      }
      await expect(page.locator(".lab-metrics span").filter({ hasText: "root colour" })).toHaveText("BLACK root colour");
      const colours = await page.locator(".tree-node-meta").allTextContents();
      expect(colours).toHaveLength(item.nodes);
      expect(colours.every((colour) => colour === "RED" || colour === "BLACK")).toBe(true);
      await expect(page.getByRole("img", { name: `Red-black tree with ${item.nodes} nodes` })).toBeVisible();
    }
  });

  test("red-black lab validates custom insertion and fits a narrow viewport", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/labs/red-black-tree");
    await page.getByLabel("Red-black value to insert").fill("");
    await page.getByRole("button", { name: "Insert value" }).click();
    await expect(page.locator(".lab-generation-error")).toHaveText("Enter a finite numeric value.");
    await page.getByLabel("Red-black value to insert").fill("7");
    await page.getByRole("button", { name: "Insert value" }).click();
    await expect(page.getByText("Insertion order: 10 → 5 → 15 → 1 → 7")).toBeVisible();
    const dimensions = await page.evaluate(() => ({ viewport: document.documentElement.clientWidth, content: document.documentElement.scrollWidth }));
    expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport + 1);
  });
});

test.describe("M19 binary heap structure fundamentals", () => {
  test("TR09 teaches complete shape, heap order, and links to the heap lab", async ({ page }) => {
    await page.goto("/learn/dsa/trees-and-hierarchical-structures/binary-heaps");
    await expect(page.getByRole("heading", { level: 1, name: "Binary Heaps", exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { name: "The complete binary-tree shape invariant" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "The heap-order invariant" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Binary Heap & Priority Queue lab" })).toHaveAttribute("href", "/labs/binary-heap");
  });

  test("structure preset exposes complete-tree array indices for min and max heaps", async ({ page }) => {
    await page.goto("/labs/binary-heap");
    await page.getByRole("button", { name: "Load valid heap structure" }).click();
    await page.getByRole("button", { name: "Next" }).click();
    await page.getByRole("button", { name: "Next" }).click();
    await expect(page.getByRole("group", { name: "min heap tree" })).toBeVisible();
    await expect(page.locator(".heap-node").first().getByText("7", { exact: true })).toBeVisible();
    await expect(page.locator(".heap-array").getByText("0: 7")).toBeVisible();
    await expect(page.getByText(/parent = ⌊\(i − 1\) \/ 2⌋, left = 2i \+ 1, right = 2i \+ 2/)).toBeVisible();

    await page.locator("#heap-mode").selectOption("max");
    await expect(page.getByRole("heading", { name: "Parent ≥ children" })).toBeVisible();
    await page.getByRole("button", { name: "Next" }).click();
    await page.getByRole("button", { name: "Next" }).click();
    await expect(page.locator(".heap-node").first().getByText("42", { exact: true })).toBeVisible();
    await expect(page.locator(".heap-array").getByText("0: 42")).toBeVisible();
  });
});

test.describe("M20 heap operations and bottom-up build", () => {
  test("TR10 derives sift-up, sift-down, and linear-time build-heap", async ({ page }) => {
    await page.goto("/learn/dsa/trees-and-hierarchical-structures/heap-operations-and-build-heap");
    await expect(page.getByRole("heading", { level: 1, name: "Heap Operations and Build-Heap", exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Insert: append, then sift-up" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Extract-root: replace, then sift-down" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Build-heap: why bottom-up is O(n)" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Binary Heap & Priority Queue lab" })).toHaveAttribute("href", "/labs/binary-heap");
  });

  test("bottom-up build preset heapifies min and max arrays deterministically", async ({ page }) => {
    await page.goto("/labs/binary-heap");
    await page.getByRole("button", { name: "Load bottom-up build example" }).click();
    await page.getByRole("button", { name: "Next" }).click();
    await page.getByRole("button", { name: "Next" }).click();
    await expect(page.getByText(/Bottom-up heap construction begins at the last non-leaf node/)).toBeVisible();

    for (let step = 0; step < 50 && await page.getByText("Operation complete. The heap property is restored.", { exact: true }).count() === 0; step += 1) {
      await page.getByRole("button", { name: "Next" }).click();
    }
    await expect(page.getByText("Operation complete. The heap property is restored.", { exact: true })).toBeVisible();
    const minValues = (await page.locator(".heap-array span").allTextContents()).map((value) => Number(value.split(": ")[1]));
    expect(minValues).toEqual([7, 18, 12, 42, 26, 35]);

    await page.locator("#heap-mode").selectOption("max");
    await page.getByRole("button", { name: "Next" }).click();
    await page.getByRole("button", { name: "Next" }).click();
    for (let step = 0; step < 50 && await page.getByText("Operation complete. The heap property is restored.", { exact: true }).count() === 0; step += 1) {
      await page.getByRole("button", { name: "Next" }).click();
    }
    await expect(page.getByText("Operation complete. The heap property is restored.", { exact: true })).toBeVisible();
    const maxValues = (await page.locator(".heap-array span").allTextContents()).map((value) => Number(value.split(": ")[1]));
    expect(maxValues).toEqual([42, 26, 35, 18, 7, 12]);
  });
});

test.describe("M21 priority queue ADT and workload", () => {
  test("TR11 distinguishes the priority queue ADT from its heap implementation", async ({ page }) => {
    await page.goto("/learn/dsa/trees-and-hierarchical-structures/priority-queues");
    await expect(page.getByRole("heading", { level: 1, name: "Priority Queues", exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { name: "The priority queue contract" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Priority queue is an ADT, heap is an implementation" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Binary Heap & Priority Queue lab" })).toHaveAttribute("href", "/labs/binary-heap");
  });

  test("priority queue workload exposes peek and extract semantics", async ({ page }) => {
    await page.goto("/labs/binary-heap");
    await page.getByRole("button", { name: "Load priority queue workload" }).click();
    const messages = [];
    let extractedFive = false;
    for (let step = 0; step < 100; step += 1) {
      const message = await page.locator(".lab-event-message").innerText();
      messages.push(message);
      if (message.includes("Remove root 5")) extractedFive = true;
      if (extractedFive && message === "Operation complete. The heap property is restored.") break;
      await page.getByRole("button", { name: "Next" }).click();
    }
    expect(messages.some((message) => message.includes("Peek returns root 10"))).toBe(true);
    expect(messages.some((message) => message.includes("Peek returns root 5"))).toBe(true);
    await expect(page.locator(".heap-result")).toContainText("Last result: 5");
    const values = (await page.locator(".heap-array span").allTextContents()).map((value) => Number(value.split(": ")[1]));
    expect(values).toEqual([30, 40]);
  });
});

test.describe("M7 graph traversal labs", () => {
  test("catalogue exposes BFS and DFS under Graphs", async ({ page }) => {
    await page.goto("/labs");
    await expect(page.getByRole("heading", { name: "Graphs" })).toBeVisible();
    await expect(page.getByRole("link", { name: /Breadth-First Search/ })).toHaveAttribute("href", "/labs/breadth-first-search");
    await expect(page.getByRole("link", { name: /Depth-First Search/ })).toHaveAttribute("href", "/labs/depth-first-search");
  });

  test("BFS exposes queue state and visits level by level", async ({ page }) => {
    await page.goto("/labs/breadth-first-search");
    await expect(page.getByRole("heading", { level: 1, name: "Breadth-First Search" })).toBeVisible();
    await expect(page.getByRole("region", { name: "Queue (FIFO)" })).toBeVisible();
    await page.getByRole("button", { name: "Next" }).click();
    await expect(page.getByText(/Enqueue A into the queue/)).toBeVisible();
    await page.getByLabel("Speed").selectOption("300");
    await page.getByRole("button", { name: "Play", exact: true }).click();
    await expect(page.getByText("A → B → C → D → E → F → G", { exact: true })).toBeVisible({ timeout: 15000 });
    await expect(page.getByText("Visited 7 of 7 nodes", { exact: true })).toBeVisible();
  });

  test("DFS exposes stack state and has a different deterministic order", async ({ page }) => {
    await page.goto("/labs/depth-first-search");
    await expect(page.getByRole("heading", { level: 1, name: "Depth-First Search" })).toBeVisible();
    await expect(page.getByRole("region", { name: "Stack (LIFO)" })).toBeVisible();
    await page.getByLabel("Speed").selectOption("300");
    await page.getByRole("button", { name: "Play", exact: true }).click();
    await expect(page.getByText("A → B → D → E → F → C → G", { exact: true })).toBeVisible({ timeout: 15000 });
  });

  test("start node can be changed and resets the trace", async ({ page }) => {
    await page.goto("/labs/breadth-first-search");
    await page.getByRole("button", { name: "Next" }).click();
    await page.getByLabel("Start node").selectOption("C");
    await expect(page.getByText("Step 0 /", { exact: false })).toBeVisible();
    await page.getByLabel("Speed").selectOption("300");
    await page.getByRole("button", { name: "Play", exact: true }).click();
    await expect(page.getByText("C → A → F → B → E → G → D", { exact: true })).toBeVisible({ timeout: 15000 });
  });

  test("graph lab fits narrow viewports", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/labs/breadth-first-search");
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      content: document.documentElement.scrollWidth,
    }));
    expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport + 1);
    await expect(page.getByRole("button", { name: "Next" })).toBeVisible();
  });
});


test.describe("M9 Bellman-Ford shortest-path lab", () => {
  test("catalogue exposes Bellman-Ford alongside weighted graph algorithms", async ({ page }) => {
    await page.goto("/labs");
    await expect(page.getByRole("link", { name: /Bellman-Ford shortest path/ })).toHaveAttribute("href", "/labs/bellman-ford");
  });

  test("shows negative edge relaxation and final shortest route", async ({ page }) => {
    await page.goto("/labs/bellman-ford");
    await expect(page.getByRole("heading", { level: 1, name: "Bellman-Ford shortest paths" })).toBeVisible();
    await expect(page.getByText("Supports", { exact: true })).toBeVisible();
    await page.getByRole("button", { name: "Next" }).click();
    await expect(page.getByText(/Set the source distance to 0/)).toBeVisible();
    await page.getByLabel("Speed").selectOption("300");
    await page.getByRole("button", { name: "Play", exact: true }).click();
    await expect(page.getByText("Shortest path: A → C → D → B → E · total cost -2", { exact: true })).toBeVisible({ timeout: 20000 });
    await expect(page.getByText("No reachable negative cycle", { exact: true })).toBeVisible();
  });

  test("source changes reset the trace and the lab fits narrow viewports", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/labs/bellman-ford");
    await page.getByRole("button", { name: "Next" }).click();
    await page.getByLabel("Source").selectOption("B");
    await expect(page.getByText("Step 0 /", { exact: false })).toBeVisible();
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      content: document.documentElement.scrollWidth,
    }));
    expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport + 1);
  });
});


test.describe("M10 Floyd-Warshall all-pairs shortest-path lab", () => {
  test("catalogue exposes the all-pairs lab", async ({ page }) => {
    await page.goto("/labs");
    await expect(page.getByRole("link", { name: /Floyd-Warshall all-pairs shortest paths/ })).toHaveAttribute("href", "/labs/floyd-warshall");
  });

  test("shows the distance matrix and reconstructs a selected route", async ({ page }) => {
    await page.goto("/labs/floyd-warshall");
    await expect(page.getByRole("heading", { level: 1, name: "Floyd-Warshall all-pairs shortest paths" })).toBeVisible();
    await expect(page.getByRole("table", { name: "All-pairs shortest-path distance matrix" })).toBeVisible();
    await page.getByRole("button", { name: "Next" }).click();
    await expect(page.getByText(/Initialize D\[i\]\[i\] = 0/)).toBeVisible();
    await page.getByLabel("Speed").selectOption("100");
    await page.getByRole("button", { name: "Play", exact: true }).click();
    await expect(page.getByText("Shortest route: A → B → C → D · total cost 3", { exact: true })).toBeVisible({ timeout: 25000 });
  });

  test("supports pair selection and narrow screens without page overflow", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/labs/floyd-warshall");
    await page.getByLabel("Source").selectOption("B");
    await page.getByLabel("Destination").selectOption("D");
    await page.getByLabel("Speed").selectOption("100");
    await page.getByRole("button", { name: "Play", exact: true }).click();
    await expect(page.getByText("Shortest route: B → C → D · total cost 0", { exact: true })).toBeVisible({ timeout: 25000 });
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      content: document.documentElement.scrollWidth,
    }));
    expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport + 1);
  });
});


test.describe("M11 minimum spanning tree lab", () => {
  test("catalogue exposes the MST lab", async ({ page }) => {
    await page.goto("/labs");
    await expect(page.getByRole("link", { name: /Minimum Spanning Tree/ })).toHaveAttribute("href", "/labs/minimum-spanning-tree");
  });

  test("Prim grows a tree and reaches the minimum total weight", async ({ page }) => {
    await page.goto("/labs/minimum-spanning-tree");
    await expect(page.getByRole("heading", { level: 1, name: "Minimum Spanning Tree" })).toBeVisible();
    await page.getByLabel("Speed").selectOption("100");
    await page.getByRole("button", { name: "Play", exact: true }).click();
    await expect(page.getByText("Minimum spanning forest: 5 edges · total weight 11 · 1 component(s)", { exact: true })).toBeVisible({ timeout: 20000 });
  });

  test("Kruskal processes edges and also reaches the minimum total weight", async ({ page }) => {
    await page.goto("/labs/minimum-spanning-tree");
    await page.locator("#mst-algorithm").selectOption("kruskal");
    await page.getByLabel("Speed").selectOption("100");
    await page.getByRole("button", { name: "Play", exact: true }).click();
    await expect(page.getByText("Minimum spanning forest: 5 edges · total weight 11 · 1 component(s)", { exact: true })).toBeVisible({ timeout: 20000 });
  });

  test("MST lab fits a narrow viewport", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/labs/minimum-spanning-tree");
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      content: document.documentElement.scrollWidth,
    }));
    expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport + 1);
    await expect(page.getByRole("button", { name: "Next" })).toBeVisible();
  });
});


test.describe("M12 topological sort lab", () => {
  test("catalogue exposes topological sorting", async ({ page }) => {
    await page.goto("/labs");
    await expect(page.getByRole("link", { name: /Topological Sort/ })).toHaveAttribute("href", "/labs/topological-sort");
  });

  test("Kahn's algorithm emits a valid order", async ({ page }) => {
    await page.goto("/labs/topological-sort");
    await expect(page.getByRole("heading", { level: 1, name: "Topological Sort" })).toBeVisible();
    await page.getByLabel("Speed").selectOption("100");
    await page.getByRole("button", { name: "Play", exact: true }).click();
    await expect(page.getByText("Valid topological order: A → B → C → D → E → F", { exact: true })).toBeVisible({ timeout: 20000 });
  });

  test("DFS reverse finishing order also produces a valid order", async ({ page }) => {
    await page.goto("/labs/topological-sort");
    await page.locator("#topology-algorithm").selectOption("dfs");
    await page.getByLabel("Speed").selectOption("100");
    await page.getByRole("button", { name: "Play", exact: true }).click();
    await expect(page.getByText("Valid topological order: B → D → A → C → E → F", { exact: true })).toBeVisible({ timeout: 20000 });
  });

  test("topological sort lab fits a narrow viewport", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/labs/topological-sort");
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      content: document.documentElement.scrollWidth,
    }));
    expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport + 1);
  });
});


test.describe("M13 binary heap lab", () => {
  test("catalogue exposes the binary heap lab", async ({ page }) => {
    await page.goto("/labs");
    await expect(page.getByRole("link", { name: /Binary Heap/ })).toHaveAttribute("href", "/labs/binary-heap");
  });

  test("min-heap playback exposes root extraction", async ({ page }) => {
    await page.goto("/labs/binary-heap");
    await expect(page.getByRole("heading", { level: 1, name: /Binary Heap/ })).toBeVisible();
    await page.getByLabel("Speed").selectOption("100");
    await page.getByRole("button", { name: "Play", exact: true }).click();
    await expect(page.getByText("Last result: 7", { exact: true })).toBeVisible({ timeout: 20000 });
  });

  test("switching to max-heap resets the trace and changes the invariant", async ({ page }) => {
    await page.goto("/labs/binary-heap");
    await page.locator("#heap-mode").selectOption("max");
    await expect(page.getByRole("heading", { name: "Parent ≥ children" })).toBeVisible();
    await expect(page.getByText("Step 0 /")).toBeVisible();
  });

  test("heap visualizer fits a narrow viewport", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/labs/binary-heap");
    const dimensions = await page.evaluate(() => ({ viewport: document.documentElement.clientWidth, content: document.documentElement.scrollWidth }));
    expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport + 1);
  });
});


test.describe("M6 tree lessons and BST lab", () => {
  test("BST lesson links to its interactive lab", async ({page}) => {
    await page.goto("/learn/dsa/trees-and-hierarchical-structures/binary-search-trees");
    await expect(page.getByRole("heading",{level:1,name:"Binary Search Trees",exact:true})).toBeVisible();
    await expect(page.getByRole("link",{name:"Binary Search Tree lab"})).toHaveAttribute("href","/labs/binary-search-tree");
  });
  test("BST lab steps, handles duplicates, and fits narrow viewports", async ({page}) => {
    await page.setViewportSize({width:375,height:812});
    await page.goto("/labs/binary-search-tree");
    await expect(page.getByRole("heading",{level:1,name:"Binary Search Tree"})).toBeVisible();
    await page.getByRole("button",{name:"Next"}).click();
    await expect(page.getByText("Step 1 /",{exact:false})).toBeVisible();
    await page.getByLabel("Value to insert").fill("50");
    await page.getByRole("button",{name:"Insert value"}).click();
    await page.getByLabel("Speed").selectOption("300");
    await page.getByRole("button",{name:"Play",exact:true}).click();
    await expect(page.getByText(/already exists\. Duplicate insertion is ignored\./)).toBeVisible({timeout:10000});
    const dimensions=await page.evaluate(()=>({viewport:document.documentElement.clientWidth,content:document.documentElement.scrollWidth}));
    expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport+1);
  });
});


test.describe("DS04 strings and naive substring search", () => {
  test("published Strings lesson links to its interactive search lab", async ({ page }) => {
    await page.goto("/learn/dsa/linear-data-structures/strings");
    await expect(page.getByRole("heading", { level: 1, name: "Strings" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Naive substring search lab" })).toHaveAttribute("href", "/labs/string-search");
  });

  test("string lab steps through comparisons and reports the first match", async ({ page }) => {
    await page.goto("/labs/string-search");
    await expect(page.getByRole("heading", { level: 1, name: "Naive substring search" })).toBeVisible();
    await expect(page.getByRole("group", { name: "Text code points" })).toBeVisible();
    await page.getByRole("button", { name: "Next" }).click();
    await expect(page.getByText("Step 1 /", { exact: false })).toBeVisible();
    await page.getByLabel("Search text").fill("AAAAAB");
    await page.getByLabel("Search pattern").fill("AAAB");
    await page.getByRole("button", { name: "Apply input" }).click();
    await page.getByLabel("Playback speed").selectOption("300");
    await page.getByRole("button", { name: "Play", exact: true }).click();
    await expect(page.getByText("Pattern found at code-point index 2")).toBeVisible({ timeout: 10000 });
    await page.getByRole("button", { name: "Replay" }).click();
    await expect(page.getByText("Step 0 /", { exact: false })).toBeVisible();
  });

  test("string lab validates empty pattern input without replacing the active trace", async ({ page }) => {
    await page.goto("/labs/string-search");
    await page.getByLabel("Search pattern").fill("");
    await page.getByRole("button", { name: "Apply input" }).click();
    await expect(page.locator(".lab-generation-error")).toContainText("Pattern must contain");
    await expect(page.getByRole("heading", { level: 1, name: "Naive substring search" })).toBeVisible();
  });
});


test.describe("DS05 linked-list lesson and interactive lab", () => {
  test("published lesson links to the pointer visualizer", async ({ page }) => {
    await page.goto("/learn/dsa/linear-data-structures/linked-lists");
    await expect(page.getByRole("heading", { level: 1, name: "Linked Lists" })).toBeVisible();
    await expect(page.getByRole("link", { name: /interactive Singly Linked List lab/i })).toHaveAttribute("href", "/labs/linked-list");
  });

  test("lab steps through pointer operations and reverses the final chain", async ({ page }) => {
    await page.goto("/labs/linked-list");
    await expect(page.getByRole("heading", { level: 1, name: "Singly linked list" })).toBeVisible();
    await expect(page.getByRole("group", { name: "Linked list nodes and references" })).toBeVisible();
    await page.getByRole("button", { name: "Next" }).click();
    await expect(page.getByText("Step 1 /", { exact: false })).toBeVisible();
    await page.getByLabel("Speed").selectOption("300");
    await page.getByRole("button", { name: "Play", exact: true }).click();
    await expect(page.getByText("Trace complete. Head, tail, size, and reachability invariants were checked.")).toBeVisible({ timeout: 15000 });
    await expect(page.getByText("25", { exact: true })).toBeVisible();
    await page.getByRole("button", { name: "Replay" }).click();
    await expect(page.getByText("Step 0 /", { exact: false })).toBeVisible();
  });

  test("supports user operations and fits a narrow viewport", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/labs/linked-list");
    await page.getByLabel("Linked list value").fill("42");
    await page.getByRole("button", { name: "Append" }).click();
    await expect(page.getByText("Step 0 /", { exact: false })).toBeVisible();
    const dimensions = await page.evaluate(() => ({ viewport: document.documentElement.clientWidth, content: document.documentElement.scrollWidth }));
    expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport + 1);
  });
});


test.describe("DS08 hashing fundamentals lesson", () => {
  test("published lesson renders the hash-table model, load factor, and assessment", async ({ page }) => {
    await page.goto("/learn/dsa/linear-data-structures/hashing-fundamentals");
    await expect(page.getByRole("heading", { level: 1, name: "Hashing Fundamentals" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "The hash-table model" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Collisions are mathematically unavoidable" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Load factor as a state variable" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Assessment" })).toBeVisible();
    await expect(page.getByRole("link", { name: /Next lesson/ })).toContainText("Collision Resolution");
  });
});


test.describe("DS09 collision resolution lesson", () => {
  test("teaches chaining, probing strategies, deletion markers, and bounded search", async ({ page }) => {
    await page.goto("/learn/dsa/linear-data-structures/collision-resolution");
    await expect(page.getByRole("heading", { level: 1, name: "Collision Resolution" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Separate chaining: let a bucket contain multiple entries" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Linear probing" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Quadratic probing" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Double hashing" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Deletion: why an empty slot is not always empty" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Assessment" })).toBeVisible();
    await expect(page.getByRole("link", { name: /Previous lesson/ })).toContainText("Hashing Fundamentals");
    await expect(page.getByRole("link", { name: /Next lesson/ })).toContainText("Hash Table Engineering");
  });
});


test.describe("DS10 hash table engineering lesson", () => {
  test("teaches resizing, amortized cost, tombstone cleanup, and engineering policy", async ({ page }) => {
    await page.goto("/learn/dsa/linear-data-structures/hash-table-engineering");
    await expect(page.getByRole("heading", { level: 1, name: "Hash Table Engineering" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Two different meanings of occupancy" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Deriving amortized insertion cost" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Shrinking without resize thrashing" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Tombstone cleanup and rebuilding" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Hash quality, adversarial inputs, and security" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Assessment" })).toBeVisible();
    await expect(page.getByRole("link", { name: /Previous lesson/ })).toContainText("Collision Resolution");
    await expect(page.getByRole("link", { name: /Next lesson/ })).toContainText("Tree Fundamentals");
  });
});


test.describe("M14 hash table lab", () => {
  test("catalogue exposes hash tables under data structures", async ({ page }) => {
    await page.goto("/labs");
    await expect(page.getByRole("heading", { name: "Data Structures" })).toBeVisible();
    await expect(page.getByRole("link", { name: /Hash Tables/ })).toHaveAttribute("href", "/labs/hash-table");
  });

  test("separate chaining playback shows collisions and values", async ({ page }) => {
    await page.goto("/labs/hash-table");
    await expect(page.getByRole("heading", { level: 1, name: /Hash Tables/ })).toBeVisible();
    await page.getByLabel("Speed").selectOption("100");
    await page.getByRole("button", { name: "Play", exact: true }).click();
    await expect(page.getByText("updated", { exact: true })).toBeVisible({ timeout: 20000 });
  });

  test("switching to linear probing resets the trace and shows open addressing", async ({ page }) => {
    await page.goto("/labs/hash-table");
    await page.locator("#hash-strategy").selectOption("linear-probing");
    await expect(page.getByText("Step 0 /", { exact: false })).toBeVisible();
    await expect(page.getByRole("group", { name: "Hash slots" })).toBeVisible();
  });

  test("hash table lab fits a narrow viewport", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/labs/hash-table");
    const dimensions = await page.evaluate(() => ({ viewport: document.documentElement.clientWidth, content: document.documentElement.scrollWidth }));
    expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport + 1);
  });
});


test.describe("M22 tries and prefix structures", () => {
  test("TR12 teaches terminal markers, exact search, prefix search, and links to the trie lab", async ({ page }) => {
    await page.goto("/learn/dsa/trees-and-hierarchical-structures/tries-and-prefix-structures");
    await expect(page.getByRole("heading", { level: 1, name: "Tries and Prefix Structures", exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Formal model and invariant" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Exact search versus prefix search" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Delete without breaking shared prefixes" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Trie & Prefix Search lab" })).toHaveAttribute("href", "/labs/trie");
  });

  test("catalogue exposes the trie under Trees", async ({ page }) => {
    await page.goto("/labs");
    await expect(page.getByRole("heading", { name: "Trees" })).toBeVisible();
    await expect(page.getByRole("link", { name: /Trie & Prefix Search/ })).toHaveAttribute("href", "/labs/trie");
  });

  test("trie trace distinguishes exact words, prefixes, and safe deletion", async ({ page }) => {
    await page.goto("/labs/trie");
    await expect(page.getByRole("heading", { level: 1, name: "Trie & Prefix Search" })).toBeVisible();
    const messages = [];
    const next = page.getByRole("button", { name: "Next" });
    for (let step = 0; step < 100 && await next.isEnabled(); step += 1) {
      messages.push(await page.locator(".lab-event-message").innerText());
      await next.click();
    }
    messages.push(await page.locator(".lab-event-message").innerText());
    expect(messages.some((message) => message.includes("matches 3 stored word(s)"))).toBe(true);
    expect(messages.some((message) => message.includes("only a prefix"))).toBe(true);
    expect(messages.some((message) => message.includes("shared prefixes remain"))).toBe(true);
    await expect(page.locator(".lab-metrics")).toContainText("3 stored words");
    await expect(page.getByRole("progressbar", { name: "Trie operation progress" })).toHaveAttribute("aria-valuenow", /.+/);
  });

  test("accepts a custom word operation and remains usable on a narrow viewport", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/labs/trie");
    await page.getByLabel("Trie word").fill("cab");
    await page.getByLabel("Trie operation", { exact: true }).selectOption("insert");
    await page.getByRole("button", { name: "Add operation" }).click();
    await expect(page.getByText(/insert\(cab\)/)).toBeVisible();
    const dimensions = await page.evaluate(() => ({ viewport: document.documentElement.clientWidth, content: document.documentElement.scrollWidth }));
    expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport + 1);
  });
});


test.describe("M23 graph theory and traversal lessons", () => {
  test("graph fundamentals and representations publish with formal graph models", async ({ page }) => {
    await page.goto("/learn/dsa/graph-theory-and-traversal/graph-fundamentals");
    await expect(page.getByRole("heading", { level: 1, name: "Graph Fundamentals" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Formal model" })).toBeVisible();
    await page.goto("/learn/dsa/graph-theory-and-traversal/graph-representations");
    await expect(page.getByRole("heading", { level: 1, name: "Graph Representations" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Adjacency matrix" })).toBeVisible();
  });

  test("BFS and DFS lessons link to their existing interactive traversal labs", async ({ page }) => {
    await page.goto("/learn/dsa/graph-theory-and-traversal/breadth-first-search");
    await expect(page.getByRole("link", { name: "Breadth-First Search lab" })).toHaveAttribute("href", "/labs/breadth-first-search");
    await page.goto("/learn/dsa/graph-theory-and-traversal/depth-first-search");
    await expect(page.getByRole("link", { name: "Depth-First Search lab" })).toHaveAttribute("href", "/labs/depth-first-search");
  });

  test("cycle, DAG, and topological sorting lessons are published and linked", async ({ page }) => {
    await page.goto("/learn/dsa/graph-theory-and-traversal/cycle-detection");
    await expect(page.getByRole("heading", { level: 1, name: "Cycle Detection" })).toBeVisible();
    await page.goto("/learn/dsa/graph-theory-and-traversal/directed-acyclic-graphs");
    await expect(page.getByRole("heading", { level: 1, name: "Directed Acyclic Graphs" })).toBeVisible();
    await page.goto("/learn/dsa/graph-theory-and-traversal/topological-sorting");
    await expect(page.getByRole("heading", { level: 1, name: "Topological Sorting" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Topological Sort lab" })).toHaveAttribute("href", "/labs/topological-sort");
  });
});


test.describe("M24 graph optimisation lessons", () => {
  test("weighted graph and shortest-path lessons publish", async ({ page }) => {
    await page.goto("/learn/dsa/graph-optimisation/weighted-graphs-and-path-costs");
    await expect(page.getByRole("heading", { level: 1, name: "Weighted Graphs and Path Costs" })).toBeVisible();
    await page.goto("/learn/dsa/graph-optimisation/shortest-path-foundations-and-relaxation");
    await expect(page.getByRole("heading", { level: 1, name: "Shortest-Path Foundations and Relaxation" })).toBeVisible();
  });

  test("Dijkstra, Bellman-Ford and Floyd-Warshall link to existing labs", async ({ page }) => {
    await page.goto("/learn/dsa/graph-optimisation/dijkstra-s-algorithm");
    await expect(page.getByRole("link", { name: "Dijkstra lab" })).toHaveAttribute("href", "/labs/dijkstra");
    await page.goto("/learn/dsa/graph-optimisation/bellman-ford");
    await expect(page.getByRole("link", { name: "Bellman-Ford lab" })).toHaveAttribute("href", "/labs/bellman-ford");
    await page.goto("/learn/dsa/graph-optimisation/floyd-warshall");
    await expect(page.getByRole("link", { name: "Floyd-Warshall lab" })).toHaveAttribute("href", "/labs/floyd-warshall");
  });

  test("MST fundamentals, Prim and Kruskal publish and reuse the MST lab", async ({ page }) => {
    await page.goto("/learn/dsa/graph-optimisation/minimum-spanning-tree-fundamentals");
    await expect(page.getByRole("heading", { level: 1, name: "Minimum Spanning Tree Fundamentals" })).toBeVisible();
    await page.goto("/learn/dsa/graph-optimisation/prim-s-algorithm");
    await expect(page.getByRole("link", { name: "Prim and Kruskal lab" })).toHaveAttribute("href", "/labs/minimum-spanning-tree");
    await page.goto("/learn/dsa/graph-optimisation/kruskal-s-algorithm");
    await expect(page.getByRole("link", { name: "Prim and Kruskal lab" })).toHaveAttribute("href", "/labs/minimum-spanning-tree");
  });
});
