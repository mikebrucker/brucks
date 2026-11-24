import type { Page } from "@playwright/test";
import { de, demos, en, expect, main, menuButton, open, overlays, sidebar, test } from "./fixtures";

const nextLink = (page: Page) => main(page).locator('a[rel="next"]');

/** Opens the first demo from the index, then follows each page's Next link to the last demo. */
async function visitEveryDemo(page: Page, lang: string, visit: (index: number) => Promise<void>) {
  await main(page).getByRole("link", { name: demos[0].name, exact: true }).click();
  for (const [index, demo] of demos.entries()) {
    await expect(page).toHaveURL(new RegExp(`/${lang}/${demo.id}$`));
    await expect(page.locator("main h1")).toHaveText(demo.name);
    await visit(index);
    if (index < demos.length - 1) await nextLink(page).click();
  }
  await expect(nextLink(page)).toHaveCount(0);
}

/** Set before client-side navigation, gone after a full page load. */
const markDocument = (page: Page) => page.evaluate(() => Reflect.set(window, "marked", true));
const isMarked = (page: Page) => page.evaluate(() => Reflect.get(window, "marked") === true);

test.describe("canonical URLs", () => {
  for (const [path, want] of [
    ["/", "/en"],
    ["/xx/foo", "/en"],
    ["/en/", "/en"],
    ["/en/foo", "/en"],
    ["/de/settings/", "/de/settings"],
    ["/slider", "/en/slider"],
    ["/de/slider/", "/de/slider"],
    ["/en/slider/foo", "/en/slider"],
  ]) {
    test(`${path} -> ${want}`, async ({ page }) => {
      await open(page, path);
      expect(new URL(page.url()).pathname).toBe(want);
    });
  }

  test.describe("German browser", () => {
    test.use({ locale: "de-AT" });
    for (const [path, want] of [
      ["/", "/de"],
      ["/slider", "/de/slider"],
    ]) {
      test(`${path} -> ${want}`, async ({ page }) => {
        await open(page, path);
        expect(new URL(page.url()).pathname).toBe(want);
      });
    }
  });
});

for (const [lang, labels] of [
  ["en", en],
  ["de", de],
] as const) {
  test(`/${lang}: the index links every demo page, and each one renders, translated`, async ({
    page,
  }) => {
    await open(page, `/${lang}`);
    await expect(page.locator("main h1")).toHaveText(labels.playground.title);
    await expect(page).toHaveTitle(`${labels.playground.title} > Brucks`);
    expect(await page.evaluate(() => document.documentElement.lang)).toBe(lang);
    const demoPaths = demos.map((demo) => `/${lang}/${demo.id}`);
    const hrefs = () =>
      main(page)
        .locator("a")
        .evaluateAll((links) => links.map((link) => link.getAttribute("href")));
    expect(await hrefs()).toEqual(demoPaths);

    await markDocument(page);
    await visitEveryDemo(page, lang, async (index) => {
      await expect(page).toHaveTitle(`${demos[index].name} > Brucks`);
      await expect(main(page).getByText(labels.playground.card.crashed)).toHaveCount(0);
      for (const href of await hrefs()) expect(demoPaths).toContain(href);
    });
    expect(await page.evaluate(() => document.documentElement.lang)).toBe(lang);
    expect(await isMarked(page)).toBe(true);
  });
}

test("Back and Forward move between pages without reloading", async ({ page }) => {
  await open(page, "/en");
  await markDocument(page);
  await main(page).getByRole("link", { name: "Slider", exact: true }).click();
  await expect(page.locator("main h1")).toHaveText("Slider");
  await nextLink(page).click();
  const afterSlider = demos[demos.findIndex((demo) => demo.name === "Slider") + 1].name;
  await expect(page.locator("main h1")).toHaveText(afterSlider);
  await page.goBack();
  await expect(page.locator("main h1")).toHaveText("Slider");
  await page.goBack();
  await expect(page.locator("main h1")).toHaveText(en.playground.title);
  await page.goForward();
  await expect(page.locator("main h1")).toHaveText("Slider");
  expect(await isMarked(page)).toBe(true);
});

test("a new page starts at the top, a language switch keeps the scroll position", async ({
  page,
}) => {
  await open(page, "/en/accordion");
  const scrollTop = () => main(page).evaluate((element) => element.scrollTop);
  await main(page).evaluate((element) => element.scrollTo({ top: element.scrollHeight }));
  expect(await scrollTop()).toBeGreaterThan(0);

  const german = en.ariaLabels.language.replace("{{language}}", en.language.de);
  await sidebar(page).locator(`button[aria-label="${german}"]`).click();
  await expect(page).toHaveURL(/\/de\/accordion$/);
  expect(await scrollTop()).toBeGreaterThan(0);

  await nextLink(page).click();
  await expect(page.locator("main h1")).toHaveText("AccordionGroup");
  expect(await scrollTop()).toBe(0);
});

test.describe("below lg", () => {
  test.use({ viewport: { width: 800, height: 720 } });

  test("the menu drawer links every demo, marks the current one and closes on a link", async ({
    page,
  }) => {
    await open(page, "/en");
    await expect(sidebar(page)).toHaveCount(0);
    await menuButton(page).click();
    const menu = page.getByRole("dialog");
    const links = menu.locator(`nav[aria-label="${en.playground.nav.title}"] a:not([aria-label])`);
    await expect(links).toHaveText(demos.map((demo) => demo.name));
    await expect(page.locator('button[aria-pressed="true"][aria-label^="Language"]')).toHaveCount(
      1,
    );

    await links.getByText("Popover", { exact: true }).click();
    await expect(overlays(page)).toHaveCount(0);
    await expect(page).toHaveURL(/\/en\/popover$/);
    await expect(page.locator("main h1")).toHaveText("Popover");

    await menuButton(page).click();
    await expect(menu.locator('a[aria-current="page"]')).toHaveText("Popover");
  });

  test("growing past lg closes the drawer for the sidebar", async ({ page }) => {
    await open(page, "/en");
    await menuButton(page).click();
    await expect(overlays(page)).toHaveCount(1);
    await page.setViewportSize({ width: 1280, height: 720 });
    await expect(overlays(page)).toHaveCount(0);
    await expect(sidebar(page)).toBeVisible();
  });
});

test("from lg the menu is a sidebar under the header, on the menu's side", async ({ page }) => {
  await open(page, "/en/popover");
  await expect(menuButton(page)).toHaveCount(0);
  await expect(sidebar(page).locator('a[aria-current="page"]')).toHaveText("Popover");

  const boxes = () =>
    Promise.all([
      page.locator("header").first().boundingBox(),
      sidebar(page).boundingBox(),
      main(page).boundingBox(),
    ]);
  let [header, aside, content] = await boxes();
  expect(header && aside && aside.y > header.y + header.height / 2).toBe(true);
  expect(aside && content && aside.x > content.x).toBe(true);

  await page.evaluate(() => localStorage.setItem("menu-side", "left"));
  await page.reload();
  await expect(sidebar(page)).toBeVisible();
  [header, aside, content] = await boxes();
  expect(aside && content && aside.x < content.x).toBe(true);
});

test("only main scrolls: the document stays one viewport tall", async ({ page }) => {
  await open(page, "/en/accordion");
  const [overflow, mainScrolls] = await page.evaluate(() => {
    const main = document.getElementById("main");
    return [
      document.documentElement.scrollHeight - window.innerHeight,
      (main?.scrollHeight ?? 0) > (main?.clientHeight ?? 0),
    ];
  });
  expect(overflow).toBe(0);
  expect(mainScrolls).toBe(true);
});

test.describe("phone width", () => {
  test.use({ viewport: { width: 400, height: 860 } });
  for (const theme of ["light", "dark"]) {
    test(`no page overflows sideways (${theme})`, async ({ page }) => {
      await page.addInitScript((value) => localStorage.setItem("theme", value), theme);
      const overflow = () =>
        page.evaluate(() => {
          const main = document.getElementById("main");
          return [
            document.documentElement.scrollWidth - window.innerWidth,
            (main?.scrollWidth ?? 0) - (main?.clientWidth ?? 0),
          ];
        });
      await open(page, "/en");
      expect(await overflow()).toEqual([0, 0]);
      await visitEveryDemo(page, "en", async () => {
        expect(await overflow()).toEqual([0, 0]);
      });
    });
  }
});
