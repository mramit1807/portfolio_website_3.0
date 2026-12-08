import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("Portfolio accessibility & navigation", () => {
  test("home page passes axe WCAG 2.2 AA checks and has one h1", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.locator("h1")).toHaveCount(1);

    const results = await new AxeBuilder({
      page: page as unknown as ConstructorParameters<typeof AxeBuilder>[0]["page"],
    })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();

    expect(results.violations).toEqual([]);
  });

  test("case study page loads within two clicks and passes axe checks", async ({
    page,
  }) => {
    await page.goto("/");
    await page.getByRole("link", { name: /Read Case Study/i }).first().click();
    await expect(page).toHaveURL(/\/case-studies\//);
    await expect(page.locator("h1")).toHaveCount(1);

    const results = await new AxeBuilder({
      page: page as unknown as ConstructorParameters<typeof AxeBuilder>[0]["page"],
    })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();

    expect(results.violations).toEqual([]);
  });

  test("work archive page displays all 6 projects and passes axe checks", async ({
    page,
  }) => {
    await page.goto("/work");
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("article")).toHaveCount(6);

    const results = await new AxeBuilder({
      page: page as unknown as ConstructorParameters<typeof AxeBuilder>[0]["page"],
    })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();

    expect(results.violations).toEqual([]);
  });

  test("about page renders bio and passes axe checks", async ({ page }) => {
    await page.goto("/about");
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.getByText(/Get to Know Me/i)).toBeVisible();

    const results = await new AxeBuilder({
      page: page as unknown as ConstructorParameters<typeof AxeBuilder>[0]["page"],
    })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();

    expect(results.violations).toEqual([]);
  });

  test("certificate page displays all 7 certificates and passes axe checks", async ({
    page,
  }) => {
    await page.goto("/certificate");
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("article")).toHaveCount(7);

    const results = await new AxeBuilder({
      page: page as unknown as ConstructorParameters<typeof AxeBuilder>[0]["page"],
    })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();

    expect(results.violations).toEqual([]);
  });
});

