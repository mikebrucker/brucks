import type { Page } from "@playwright/test";
import { brucks, de, en, expect, main, open, sidebar, test } from "./fixtures";

const readStyle = (page: Page) =>
  page.evaluate(() => {
    const html = document.documentElement;
    return {
      dark: html.classList.contains("dark"),
      light: html.classList.contains("light"),
      highContrast: html.classList.contains("high-contrast"),
      accent: html.dataset.accent,
      zoom: html.style.getPropertyValue("--zoom"),
      roundedPrimary: html.style.getPropertyValue("--rounded-primary"),
      fontSize: getComputedStyle(html).fontSize,
    };
  });

const changed = {
  dark: true,
  light: false,
  highContrast: true,
  accent: "rose",
  zoom: "18px",
  roundedPrimary: "var(--radius-xl)",
  fontSize: "18px",
};

test("settings write <html>, survive a reload and apply on the playground", async ({ page }) => {
  await open(page, "/en/settings");
  const settings = en.settings;
  await page.locator(`[aria-label="${settings.dark}"]`).click();
  await page.getByRole("switch", { name: settings.highContrast }).click();
  await page.locator(`[aria-label^="${en.ariaLabels.accent.split("{{")[0]}"]`).click();
  await page.getByRole("button", { name: settings.rose, exact: true }).click();
  await page.locator('[role="slider"]').focus();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowRight");
  await page.locator(`[aria-label^="${en.ariaLabels.rounded_primary.split("{{")[0]}"]`).click();
  await page.getByRole("button", { name: "XL", exact: true }).click();
  expect(await readStyle(page)).toEqual(changed);

  await page.reload();
  await expect(page.locator("main h1")).toBeVisible();
  expect(await readStyle(page)).toEqual(changed);

  await open(page, "/en");
  expect(await readStyle(page)).toEqual(changed);
});

test.describe("on a dark OS that asks for more contrast", () => {
  test.use({ colorScheme: "dark", contrast: "more" });

  test("invalid stored settings fall back to the defaults, and zoom is clamped", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      for (const [key, value] of Object.entries({
        theme: "purple",
        accent: "nope",
        "rounded-primary": "huge",
        "menu-side": "top",
        zoom: "999",
        "high-contrast": "maybe",
      })) {
        localStorage.setItem(key, value);
      }
    });
    await open(page, "/en");
    // theme falls back to system (dark here), high contrast to the OS preference (more here).
    expect(await readStyle(page)).toEqual({
      dark: true,
      light: false,
      highContrast: true,
      accent: "emerald",
      zoom: "20px",
      roundedPrimary: "var(--radius-lg)",
      fontSize: "20px",
    });
    // The fallbacks are stored back, the menu side included.
    expect(
      await page.evaluate(() =>
        ["theme", "menu-side", "rounded-primary", "zoom"].map((key) => localStorage.getItem(key)),
      ),
    ).toEqual(["system", "right", "lg", "20"]);
  });
});

test("settings page: named groups and pickers, translated title", async ({ page }) => {
  await open(page, "/de/settings");
  await expect(page).toHaveTitle(`${de.settings.title} > Brucks`);
  await expect(page.getByRole("radiogroup", { name: de.settings.theme })).toHaveCount(1);
  await expect(page.getByRole("radiogroup", { name: de.settings.menuSide })).toHaveCount(1);
  await page.locator(`[aria-label^="${de.ariaLabels.accent.split("{{")[0]}"]`).click();
  await expect(page.getByRole("dialog", { name: de.settings.accent })).toHaveCount(1);
});

test("switching language keeps the page and translates brucks's own labels", async ({ page }) => {
  await open(page, "/en/modal");
  const german = en.ariaLabels.language.replace("{{language}}", en.language.de);
  await sidebar(page).locator(`button[aria-label="${german}"]`).click();
  await expect(page).toHaveURL(/\/de\/modal$/);
  await expect(main(page).getByText(de.playground.demos.modal.description)).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.lang)).toBe("de");

  await main(page).getByRole("button", { name: de.playground.demos.modal.trigger }).click();
  await expect(
    page.getByRole("dialog").locator(`button[aria-label="${brucks.de.close}"]`),
  ).toHaveCount(1);
});
