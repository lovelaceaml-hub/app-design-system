const { test, expect } = require("@playwright/test");
const AxeBuilder = require("@axe-core/playwright").default;

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("the primary journey is understandable and interactive", async ({ page }) => {
  await expect(page).toHaveTitle(/Polished App Starter Kit/i);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByRole("button", { name: /create task/i })).toBeVisible();

  await page.getByRole("button", { name: /create task/i }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("textbox", { name: /task name/i })).toBeFocused();

  await dialog.getByRole("textbox", { name: /task name/i }).fill("Prepare weekly schedule");
  await dialog.getByRole("button", { name: /save task/i }).click();
  await expect(page.getByRole("status")).toContainText(/saved/i);
});

test("the page has no automatically detectable accessibility violations", async ({ page }) => {
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});

test("keyboard users can reach and close the dialog", async ({ page }) => {
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
});

test("approved component gallery remains visually stable", async ({ page }) => {
  await expect(page).toHaveScreenshot("component-gallery.png", {
    fullPage: true,
    animations: "disabled",
  });
});

