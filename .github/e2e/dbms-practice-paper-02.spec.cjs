const { test, expect } = require("@playwright/test");

test.describe("DBMS full practice paper 2", () => {
  test("enforces compulsory and optional selection and reveals all solutions", async ({page}) => {
    await page.setViewportSize({width:1280,height:900});
    await page.goto("/courses/dbms/practice-papers");
    await expect(page.getByRole("link",{name:"Open full practice paper 2"})).toBeVisible();
    await page.getByRole("link",{name:"Open full practice paper 2"}).click();
    await expect(page.getByRole("heading",{level:1})).toContainText("Full Practice Paper 2");
    const submit=page.getByRole("button",{name:"Submit paper and reveal worked solutions"});
    await expect(submit).toBeDisabled();
    const choices=page.getByRole("checkbox",{name:"Attempt this question"});
    await expect(choices).toHaveCount(4);
    await choices.nth(0).check(); await choices.nth(1).check(); await choices.nth(2).check();
    await expect(submit).toBeEnabled(); await expect(choices.nth(3)).toBeDisabled();
    await submit.click();
    await expect(page.getByRole("status")).toContainText("Practice attempt complete");
    await expect(page.locator(".dbms-assessment-solution h4")).toHaveCount(24);
  });
  test("has no horizontal overflow at mobile width", async ({page}) => {
    await page.setViewportSize({width:390,height:844});
    await page.goto("/courses/dbms/practice-papers/paper-02");
    const size=await page.evaluate(()=>({viewport:document.documentElement.clientWidth,content:document.documentElement.scrollWidth}));
    expect(size.content).toBeLessThanOrEqual(size.viewport);
  });
});
