import { brucks, en, expect, main, open, sidebar, test } from "./fixtures";

const demos = en.playground.demos;

test("Reset remounts a demo with its default props", async ({ page }) => {
  await open(page, "/en/button");
  const button = main(page);
  const preview = button.getByRole("button", { name: demos.button.children, exact: true });
  await button.getByRole("switch", { name: "disabled", exact: true }).click();
  await expect(preview).toBeDisabled();
  await button.getByRole("button", { name: en.playground.card.reset, exact: true }).click();
  await expect(preview).toBeEnabled();
});

test("a crash stays inside its card, and Reset recovers it", async ({ page, consoleErrors }) => {
  await open(page, "/en/button?crash");
  const alert = main(page).getByRole("alert");
  await expect(alert).toContainText(en.playground.card.crashed);
  await expect(page.locator("main h1")).toHaveText("Button");
  await expect(sidebar(page)).toBeVisible();
  await main(page).getByRole("button", { name: en.playground.card.reset }).click();
  await expect(alert).toHaveCount(0);
  await expect(
    main(page).getByRole("button", { name: demos.button.children, exact: true }),
  ).toBeVisible();
  // React logs the error it caught, which is the point of this test.
  consoleErrors.length = 0;
});

test("the code follows the props, leaves defaults out, and Reset puts it back", async ({
  page,
}) => {
  await open(page, "/en/button");
  const card = main(page);
  const code = card.locator("pre code");
  const initial = `<Button type="button">${demos.button.children}</Button>`;
  await expect(code).toHaveText(initial);

  await card.getByRole("combobox", { name: "variant" }).click();
  await page.getByRole("option", { name: "outline", exact: true }).click();
  await card.getByRole("switch", { name: "disabled", exact: true }).click();
  await expect(code).toHaveText(
    `<Button type="button" variant="outline" disabled>${demos.button.children}</Button>`,
  );

  await card.getByRole("combobox", { name: "variant" }).click();
  await page.getByRole("option", { name: "default", exact: true }).click();
  await expect(code).toHaveText(`<Button type="button" disabled>${demos.button.children}</Button>`);

  await card.getByRole("button", { name: en.playground.card.reset, exact: true }).click();
  await expect(code).toHaveText(initial);
});

test("the code writes text JSX can't hold in quotes as an expression", async ({ page }) => {
  await open(page, "/en/note");
  const card = main(page);
  await card.getByLabel("text", { exact: true }).fill('Say "hi"\nand bye');
  await expect(card.locator("pre code")).toHaveText('<Note text={"Say \\"hi\\"\\nand bye"} />');
});

test("a class field adds to the demo's own classes, which show read-only above it", async ({
  page,
}) => {
  await open(page, "/en/accordion");
  const card = main(page);
  const builtIn = "bg-card rounded-secondary px-4";
  const field = card.getByLabel("classNames", { exact: true });
  await expect(card.getByText(builtIn, { exact: true })).toBeVisible();
  await expect(card.getByRole("textbox").and(card.locator(`[value="${builtIn}"]`))).toHaveCount(0);
  await expect(field).toHaveValue("");
  await expect(field).toHaveAccessibleDescription(`built-in classNames ${builtIn}`);

  await field.fill("px-2 shadow-sm");
  await expect(card.locator("pre code")).toContainText(
    'classNames="bg-card rounded-secondary px-2 shadow-sm"',
  );
  await expect(card.getByText(builtIn, { exact: true })).toBeVisible();
});

test("Copy hands the code to the clipboard", async ({ page }) => {
  await page.addInitScript(() => {
    navigator.clipboard.writeText = async (text) => {
      Reflect.set(window, "copied", text);
    };
  });
  await open(page, "/en/switch");
  const card = main(page);
  await card.getByRole("button", { name: en.playground.card.copy, exact: true }).click();
  await expect(card.getByRole("status")).toHaveText(en.playground.card.copied);
  const copied = await page.evaluate(() => Reflect.get(window, "copied"));
  expect(copied).toBe(await card.locator("pre code").textContent());
  expect(copied).toContain("<Switch");
});

test("Select and Tabs also run uncontrolled, from defaultValue", async ({ page }) => {
  await open(page, "/en/select");
  const select = main(page);
  await select.getByRole("switch", { name: "controlled", exact: true }).click();
  await expect(select.getByRole("combobox").first()).toContainText("Progressive Metal");

  await open(page, "/en/tabs");
  const tabs = main(page);
  await tabs.getByRole("switch", { name: "controlled", exact: true }).click();
  await expect(tabs.locator('[role="tab"][data-state="active"]')).toHaveText(demos.tabs.stages);
});

test("ScrollArea: a ScrollBar child adds the horizontal axis", async ({ page }) => {
  await open(page, "/en/scroll-area");
  const area = main(page);
  await area.getByRole("combobox", { name: "type" }).click();
  await page.getByRole("option", { name: "always", exact: true }).click();
  await area.getByRole("switch", { name: "ScrollBar", exact: true }).click();
  await expect(area.locator('[data-orientation="horizontal"]').first()).toBeVisible();
  const viewport = area.locator("[data-radix-scroll-area-viewport]");
  await expect(viewport).toHaveCSS("overflow-x", "scroll");
});

test("Accordion: a sticky header pins in its scroll box", async ({ page }) => {
  await open(page, "/en/accordion");
  const accordion = main(page);
  await accordion.getByRole("switch", { name: "sticky", exact: true }).click();
  const offset = await accordion.evaluate((element) => {
    const box = [...element.querySelectorAll("div")].find((div) =>
      div.className.includes("max-h-48"),
    );
    const header = box?.querySelector(".sticky");
    if (!box || !header) return null;
    box.scrollTop = 120;
    return Math.round(header.getBoundingClientRect().top - box.getBoundingClientRect().top);
  });
  expect(offset).toBe(0);
});

test("AccordionGroup: a child's own defaultOpen beats the group's", async ({ page }) => {
  await open(page, "/en/accordion-group");
  const group = main(page);
  await group.getByRole("combobox", { name: "Accordion defaultOpen" }).click();
  await page.getByRole("option", { name: "true", exact: true }).click();
  const triggers = group.locator("h3 button[aria-expanded]");
  await expect
    .poll(() =>
      triggers.evaluateAll((buttons) =>
        buttons.map((button) => button.getAttribute("aria-expanded")),
      ),
    )
    .toEqual(["false", "false", "false", "true"]);
});

test("Fab readout: a z-* class replaces z-fab", async ({ page }) => {
  await open(page, "/en/fab");
  const fab = main(page);
  await fab.getByLabel("className", { exact: true }).fill("z-dialog");
  const readout = fab.getByLabel("cn(fabVariants())");
  await expect(readout).toHaveValue(/\bz-dialog\b/);
  await expect(readout).not.toHaveValue(/\bz-fab\b/);
});

test("BrucksProvider: a label containing {{dialog}} stays where it belongs", async ({ page }) => {
  await open(page, "/en/brucks-provider");
  const labels = main(page);
  await labels.getByLabel("close", { exact: true }).fill("{{dialog}}");
  await labels.getByRole("button", { name: demos.labels.modal_trigger }).click();
  await expect(page.getByRole("dialog")).toContainText("named “Dialog”");
  await expect(page.getByRole("dialog")).toContainText("labelled “{{dialog}}”");
});

test("HomeCard: asChild puts the card into its link, else it is a button", async ({ page }) => {
  await open(page, "/en/home-card");
  const homeCard = main(page);
  const link = homeCard.locator('a[href="/en/home-card"]');
  await expect(link.getByRole("heading", { name: demos.home_card.title })).toHaveCount(1);
  await expect(link).toHaveClass(/border-l-theme-500/);

  await homeCard.getByRole("switch", { name: "asChild", exact: true }).click();
  await expect(link).toHaveCount(0);
  await homeCard.getByRole("button", { name: demos.home_card.title }).click();
  await expect(homeCard.locator("output")).toHaveText("onClick ×1");
});

test("Loader's bars come from its own stylesheet", async ({ page }) => {
  await open(page, "/en/loader");
  await expect(main(page).locator(".loader")).toHaveCSS("animation-name", "musicBounce");
});

test("ScrollToTopFab: shows once its box has scrolled, and climbs back up", async ({ page }) => {
  await open(page, "/en/scroll-to-top-fab");
  const fabCard = main(page);
  const box = fabCard.getByRole("region", { name: demos.scroll_to_top_fab.region });
  const fab = fabCard.locator('[data-slot="fab"]');
  await expect(fab).toHaveAttribute("aria-label", brucks.en.scrollToTop);
  // Running, not just named: an animation whose keyframes never arrived doesn't start.
  await expect
    .poll(() =>
      fab
        .locator("svg")
        .evaluate((icon) => icon.getAnimations().map((a) => (a as CSSAnimation).animationName)),
    )
    .toEqual(["flap"]);
  await expect(fab).toHaveAttribute("data-visible", "false");

  await box.evaluate((element) => element.scrollTo({ top: element.scrollHeight }));
  await expect(fab).toHaveAttribute("data-visible", "true");
  await fab.focus();
  await page.keyboard.press("Enter");
  await expect.poll(() => box.evaluate((element) => element.scrollTop)).toBe(0);
  await expect(fab).toHaveAttribute("data-visible", "false");
  // Focus went up with the scroll instead of staying on the now hidden button.
  await expect(box).toBeFocused();

  await fabCard.getByRole("combobox", { name: "position" }).click();
  await page.getByRole("option", { name: "inline", exact: true }).click();
  await expect(fab).toHaveAttribute("data-visible", "true");
});

test("ScrollToTopFab also follows the page itself when nothing else scrolls", async ({ page }) => {
  // Undo every scroller around the card, so the document is the fab's scroll ancestor.
  await page.addInitScript(() => {
    document.addEventListener("DOMContentLoaded", () => {
      const style = document.createElement("style");
      style.textContent = `html, body, #root > div, main, [aria-label="${"Scrolling box"}"] {
        height: auto !important; overflow: visible !important; }`;
      document.head.append(style);
    });
  });
  await open(page, "/en/scroll-to-top-fab");
  // One demo makes a short page: it can't scroll the default 2.5 screens.
  await main(page).getByLabel("screensBeforeVisible", { exact: true }).fill("0.5");
  const fab = main(page).locator('[data-slot="fab"]');
  await expect(fab).toHaveAttribute("data-visible", "false");
  await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight }));
  await expect(fab).toHaveAttribute("data-visible", "true");
  await fab.click();
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollTop)).toBe(0);
  await expect(fab).toHaveAttribute("data-visible", "false");
});
