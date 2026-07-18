const { test, expect } = require("@playwright/test");
const AxeBuilder = require("@axe-core/playwright").default;
const path = require("node:path");
const { pathToFileURL } = require("node:url");

const starterKitUrl = pathToFileURL(path.join(__dirname, "..", "starter-kit", "index.html")).href;

test.beforeEach(async ({ page }) => {
  await page.goto(starterKitUrl);
});

test("the primary journey is understandable and interactive", async ({ page }) => {
  await expect(page).toHaveTitle(/Quiet Current/i);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  const form = page.locator("[data-example-form]");
  await form.getByRole("textbox", { name: /project name/i }).fill("Prepare weekly schedule");
  await form.getByRole("button", { name: /continue/i }).click();
  await expect(page.locator(".toast")).toContainText(/saved/i);
});

test("the page has no automatically detectable accessibility violations", async ({ page }) => {
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);

  if (await page.getByRole("button", { name: /preview dialog/i }).isVisible()) {
    await page.getByRole("button", { name: /preview dialog/i }).click();
    const dialogResults = await new AxeBuilder({ page }).include("dialog").analyze();
    expect(dialogResults.violations).toEqual([]);
  }
});

test("every demonstration action gives visible feedback", async ({ page }) => {
  const actions = page.locator("[data-demo-message]");
  const count = await actions.count();
  expect(count).toBeGreaterThan(0);

  for (let index = 0; index < count; index += 1) {
    await actions.nth(index).click();
    await expect(page.locator(".toast").last()).toBeVisible();
  }
});

test("tabs expose matching content and support arrow keys", async ({ page }) => {
  const activityTab = page.getByRole("tab", { name: "Activity" });
  await activityTab.focus();
  await page.keyboard.press("Enter");
  await expect(activityTab).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("tabpanel", { name: "Activity" })).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("tab", { name: "Settings" })).toBeFocused();
  await expect(page.getByRole("tabpanel", { name: "Settings" })).toBeVisible();
});

test("empty, loading, error, and success examples are all visible", async ({ page }) => {
  await expect(page.getByRole("heading", { name: "Nothing here yet" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Putting things in order" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "We lost the connection" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Invitation sent" })).toBeVisible();
});

test("long content and 200 percent text size do not cause page-level horizontal scrolling", async ({ page }) => {
  await page.getByRole("textbox", { name: /project name/i }).fill("A long neighborhood project name that must remain usable without widening the entire page");
  await page.evaluate(() => {
    document.documentElement.style.fontSize = "200%";
  });
  const hasPageOverflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
  expect(hasPageOverflow).toBe(false);
});

test("keyboard users can operate the responsive controls", async ({ page }, testInfo) => {
  if (testInfo.project.name.includes("mobile")) {
    const navigationButton = page.locator(".nav-toggle");
    await navigationButton.focus();
    await page.keyboard.press("Enter");
    await expect(navigationButton).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Escape");
    await expect(navigationButton).toHaveAttribute("aria-expanded", "false");
    await expect(navigationButton).toBeFocused();
    return;
  }

  await page.getByRole("button", { name: /preview dialog/i }).focus();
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
