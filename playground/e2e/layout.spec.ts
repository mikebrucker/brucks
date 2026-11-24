import { websiteTitle } from "../src/i18n/config";
import { de, en, expect, main, open, test } from "./fixtures";

const demos = en.playground.demos;

test("AppLayout: the skip link shows once focused, translated, and moves focus to main", async ({
  page,
}) => {
  await open(page, "/de/button");
  const skipLink = page.getByRole("link", { name: de.ariaLabels.skip_to_content, exact: true });
  await page.keyboard.press("Tab");
  await expect(skipLink).toBeFocused();
  expect((await skipLink.boundingBox())?.width).toBeGreaterThan(1);
  await page.keyboard.press("Enter");
  await expect(main(page)).toBeFocused();
});

test("AppLayout: the title links home, and the footer stays on screen", async ({ page }) => {
  await open(page, "/en/accordion");
  await expect(page.getByRole("contentinfo")).toHaveText(websiteTitle);
  await expect(page.getByRole("contentinfo")).toBeInViewport();
  await page.getByRole("banner").getByRole("link", { name: websiteTitle }).click();
  await expect(page).toHaveURL(/\/en$/);
  await expect(page.locator("main h1")).toHaveText(en.playground.title);
});

test("AppLayout: main starts under the header, which stays above sticky content", async ({
  page,
}) => {
  await open(page, "/en/accordion");
  await main(page).getByRole("switch", { name: "sticky", exact: true }).click();
  const layout = await page.evaluate(() => {
    const header = document.querySelector("header");
    const main = document.getElementById("main");
    const sticky = main?.querySelector(".sticky");
    if (!header || !main || !sticky) return null;
    const headerBottom = header.getBoundingClientRect().bottom;
    // Scroll the sticky element into the strip where main runs under the header.
    main.scrollTop += sticky.getBoundingClientRect().top - (headerBottom - 4);
    const { left, right, top } = sticky.getBoundingClientRect();
    return {
      overlap: Math.round(headerBottom - main.getBoundingClientRect().top),
      stickyUnderHeader: top < headerBottom,
      headerOnTop: header.contains(document.elementFromPoint((left + right) / 2, headerBottom - 2)),
    };
  });
  expect(layout?.overlap).toBeGreaterThan(0);
  expect(layout).toMatchObject({ stickyUnderHeader: true, headerOnTop: true });
});

test("Header: heading, leading, children and the action", async ({ page }) => {
  await open(page, "/en/header");
  const card = main(page);
  const header = card.locator("header");
  await expect(header.locator("h1")).toHaveCount(0);
  await card.getByRole("switch", { name: "heading", exact: true }).click();
  await expect(header.getByRole("heading", { level: 1 })).toHaveText(demos.header.title);

  await card.getByRole("switch", { name: "leading", exact: true }).click();
  const back = await header.getByRole("link", { name: demos.header.back }).boundingBox();
  const title = await header.getByRole("heading", { level: 1 }).boundingBox();
  expect(back && title && back.x < title.x).toBe(true);

  await card.getByRole("switch", { name: "children", exact: true }).click();
  await expect(header.getByRole("navigation", { name: demos.header.nav })).toBeVisible();

  await header.getByRole("button", { name: en.ariaLabels.menu, exact: true }).click();
  await expect(card.locator("output")).toHaveText("onClick ×1");
  await card.getByRole("switch", { name: "primaryActionButton", exact: true }).click();
  await expect(header.getByRole("button")).toHaveCount(0);
});

test("Header: a long title ends in an ellipsis before the action", async ({ page }) => {
  await open(page, "/en/header");
  const card = main(page);
  const longTitle = "A page title far too long to fit into the header bar of this card";
  await card.getByLabel("title", { exact: true }).fill(longTitle);
  const header = card.locator("header");
  const fit = await header.getByText(longTitle).evaluate((title) => {
    const action = title.closest("header")?.querySelector("button");
    return {
      clipped: title.scrollWidth > title.clientWidth,
      beforeAction:
        !!action && title.getBoundingClientRect().right <= action.getBoundingClientRect().left,
    };
  });
  expect(fit).toEqual({ clipped: true, beforeAction: true });
});

test("Footer: sticky pins it to the bottom of its scrolling box", async ({ page }) => {
  await open(page, "/en/footer");
  const card = main(page);
  const box = card.getByRole("region", { name: demos.footer.region });
  const footer = box.locator("footer");
  await expect(footer).toHaveText(demos.footer.text);
  const bottomGap = () =>
    box.evaluate((element) => {
      const bar = element.querySelector("footer");
      return bar && element.getBoundingClientRect().bottom - bar.getBoundingClientRect().bottom;
    });
  await expect.poll(bottomGap).toBe(0);

  await card.getByRole("switch", { name: "sticky", exact: true }).click();
  await expect.poll(bottomGap).toBeLessThan(0);
  await box.evaluate((element) => element.scrollTo({ top: element.scrollHeight }));
  await expect.poll(bottomGap).toBe(0);

  await card.getByLabel("children", { exact: true }).fill("Made with brucks");
  await expect(footer).toHaveText("Made with brucks");
});
