const { test, expect } = require("@playwright/test");

const routes = [
  "/courses/statistical-techniques",
  "/courses/statistical-techniques/formula-reference",
  "/courses/statistical-techniques/calculators",
  "/courses/statistical-techniques/question-bank",
  "/learn/statistical-techniques/unit-01-descriptive-statistics/u01-data-and-frequency-distributions",
];

test.describe("Statistical Techniques accessibility and responsive route audit", () => {
  for (const route of routes) {
    test(`has accessible page structure and no horizontal overflow: ${route}`, async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 812 });
      await page.goto(route);
      await expect(page.locator("main")).toBeVisible();
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("h1")).toBeVisible();

      const audit = await page.evaluate(() => {
        const controls = Array.from(document.querySelectorAll("button, input, select, textarea"));
        const unnamedControls = controls.filter((element) => {
          const id = element.getAttribute("id");
          const associatedLabel = (id ? document.querySelector(`label[for="${CSS.escape(id)}"]`) : null) || element.closest("label");
          const labelledBy = element.getAttribute("aria-labelledby");
          const referencedLabelText = labelledBy ? labelledBy.split(/\\s+/).map((labelId) => document.getElementById(labelId)?.textContent || "").join(" ").trim() : "";
          return !(
            element.getAttribute("aria-label")?.trim()
            || associatedLabel?.textContent?.trim()
            || referencedLabelText
            || element.getAttribute("title")?.trim()
            || element.textContent?.trim()
          );
        });
        const unnamedLinks = Array.from(document.querySelectorAll("a")).filter((link) => (
          !(
            link.getAttribute("aria-label")?.trim()
            || link.textContent?.trim()
            || link.getAttribute("title")?.trim()
            || link.querySelector("img[alt]:not([alt=''])")
          )
        ));
        const imagesWithoutAlt = Array.from(document.querySelectorAll("img:not([alt])"));
        return {
          language: document.documentElement.getAttribute("lang"),
          viewportWidth: document.documentElement.clientWidth,
          documentWidth: document.documentElement.scrollWidth,
          unnamedControls: unnamedControls.map((element) => element.outerHTML.slice(0, 180)),
          unnamedLinks: unnamedLinks.map((element) => element.outerHTML.slice(0, 180)),
          imagesWithoutAlt: imagesWithoutAlt.length,
        };
      });

      expect(audit.language).toBeTruthy();
      expect(audit.documentWidth).toBeLessThanOrEqual(audit.viewportWidth + 1);
      expect(audit.unnamedControls).toEqual([]);
      expect(audit.unnamedLinks).toEqual([]);
      expect(audit.imagesWithoutAlt).toBe(0);
    });
  }
});
