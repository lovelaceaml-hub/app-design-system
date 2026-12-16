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
  const projectName = form.getByRole("textbox", { name: /project name/i });
  await projectName.fill("Prepare weekly schedule");
  await Promise.all([
    expect(page.locator(".toast")).toContainText(/saved/i),
    projectName.press("Enter"),
  ]);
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

test("every live demonstration action gives visible feedback", async ({ page }) => {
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

test("the direction lab shows three structurally distinct concepts with real content", async ({ page }) => {
  const directions = page.locator("[data-direction-signature]");
  await expect(directions).toHaveCount(3);
  await expect(page.getByRole("heading", { name: "Quiet stewardship" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Civic signal" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Warm precision" })).toBeVisible();

  const signatures = await directions.evaluateAll((items) => items.map((item) => item.dataset.directionSignature));
  expect(new Set(signatures).size).toBe(3);
  await expect(page.getByText("Two open roles need attention before Friday evening.")).toBeVisible();
});

test("small visible text in the direction previews meets AA contrast", async ({ page }) => {
  const contrastRatio = await page.locator(".warm-canvas li.is-done em").first().evaluate((element) => {
    const parseRgb = (value) => value.match(/\d+(?:\.\d+)?/g).slice(0, 3).map(Number);
    const luminance = (rgb) => {
      const channels = rgb.map((value) => {
        const normalized = value / 255;
        return normalized <= 0.04045 ? normalized / 12.92 : ((normalized + 0.055) / 1.055) ** 2.4;
      });
      return (0.2126 * channels[0]) + (0.7152 * channels[1]) + (0.0722 * channels[2]);
    };
    const foreground = luminance(parseRgb(getComputedStyle(element).color));
    const background = luminance(parseRgb(getComputedStyle(element.closest(".warm-canvas")).backgroundColor));
    return (Math.max(foreground, background) + 0.05) / (Math.min(foreground, background) + 0.05);
  });

  expect(contrastRatio).toBeGreaterThanOrEqual(4.5);
});

test("long content and 200 percent text size do not cause page-level horizontal scrolling", async ({ page }) => {
  await page.getByRole("textbox", { name: /project name/i }).fill("A long neighborhood project name that must remain usable without widening the entire page");
  await page.evaluate(() => {
    document.documentElement.style.fontSize = "200%";
  });
  for (const width of [320, 390, 608, 609, 640, 820, 832, 833, 900, 1024, 1280, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow, `horizontal overflow at ${width}px with 200% text`).toBeLessThanOrEqual(1);
  }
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
