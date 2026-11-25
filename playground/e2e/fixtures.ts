import { readFileSync } from "node:fs";
import { test as base, expect, type Page } from "@playwright/test";
import { translations as brucks } from "../../src/ui/lib/defaultLabels";
import de from "../src/i18n/locales/de.json" with { type: "json" };
import en from "../src/i18n/locales/en.json" with { type: "json" };

/** The demos in menu order, read from the registry's source so the tests don't have to load React. */
export const demos = [
  ...readFileSync(
    new URL("../src/components/modules/playground/registry.ts", import.meta.url),
    "utf8",
  ).matchAll(/id: "([^"]+)", name: "([^"]+)"/g),
].map(([, id, name]) => ({ id, name }));

/** Every test fails on a console error or warning. A test that expects some empties the list. */
export const test = base.extend<{ consoleErrors: Array<string> }>({
  consoleErrors: [
    async ({ page }, use) => {
      const errors: Array<string> = [];
      page.on("console", (message) => {
        if (message.type() === "error" || message.type() === "warning") {
          errors.push(`${message.type()}: ${message.text()}`);
        }
      });
      page.on("pageerror", (error) => errors.push(`pageerror: ${error.message}`));
      await use(errors);
      expect(errors).toEqual([]);
    },
    { auto: true },
  ],
});

/** Opens a path and waits until the app has rendered past its loader. */
export async function open(page: Page, path: string) {
  await page.goto(path);
  await expect(page.locator("main h1")).toBeVisible();
}

/** The page's content: one demo on a demo page. */
export const main = (page: Page) => page.locator("main");
export const overlays = (page: Page) => page.locator('[role="dialog"], [role="alertdialog"]');
export const menuButton = (page: Page, labels = en) =>
  page.locator(`header button[aria-label="${labels.ariaLabels.menu}"]`);
export const sidebar = (page: Page, labels = en) =>
  page.getByRole("complementary", { name: labels.ariaLabels.menu });

export const focusedText = (page: Page) =>
  page.evaluate(
    () => document.activeElement?.textContent?.trim() || document.activeElement?.tagName,
  );

export { brucks, de, en, expect };
