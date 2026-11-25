import { brucks, en, expect, focusedText, main, open, overlays, test } from "./fixtures";

const demos = en.playground.demos;

test("Backspace closes the overlay stack last-in-first-out", async ({ page }) => {
  await open(page, "/en/use-close-on-back");
  const stack = main(page);
  await stack.getByRole("button", { name: demos.back_stack.open_stack }).click();
  await expect(overlays(page)).toHaveCount(3);
  const layer = (number: number, name: string) =>
    demos.back_stack.layer.replace("{{number}}", String(number)).replace("{{name}}", name);
  for (const [number, name, left] of [
    [3, "Drawer", 2],
    [2, "Modal", 1],
    [1, "Modal", 0],
  ] as const) {
    await page.keyboard.press("Backspace");
    await expect(page.getByRole("dialog", { name: layer(number, name) })).toHaveCount(0);
    await expect(overlays(page)).toHaveCount(left);
  }
});

test("Backspace closes a custom useCloseOnBack overlay", async ({ page }) => {
  await open(page, "/en/use-close-on-back");
  const stack = main(page);
  await stack.getByRole("button", { name: demos.back_stack.custom_overlay }).click();
  const panel = stack.getByText(demos.back_stack.custom_overlay_body);
  await expect(panel).toBeVisible();
  await page.locator("main h1").click();
  await page.keyboard.press("Backspace");
  await expect(panel).toHaveCount(0);
});

test("Modal: three nested levels, Backspace closes each", async ({ page }) => {
  await open(page, "/en/modal");
  await main(page).getByRole("button", { name: demos.modal.trigger }).click();
  for (const level of [2, 3]) {
    await page
      .getByRole("dialog")
      .last()
      .getByRole("button", { name: demos.modal.nested_trigger })
      .click();
    await expect(overlays(page)).toHaveCount(level);
  }
  for (const left of [2, 1, 0]) {
    await page.keyboard.press("Backspace");
    await expect(overlays(page)).toHaveCount(left);
  }
});

test.describe("focus goes back to the opener", () => {
  for (const [id, trigger, key] of [
    ["modal", demos.modal.trigger, "Escape"],
    ["modal", demos.modal.trigger, "Backspace"],
    ["drawer", demos.drawer.trigger, "Escape"],
    ["alert-dialog", demos.alert_dialog.trigger, "Escape"],
  ]) {
    test(`${id}, closed with ${key}`, async ({ page }) => {
      await open(page, `/en/${id}`);
      await main(page).getByRole("button", { name: trigger, exact: true }).focus();
      await page.keyboard.press("Enter");
      await expect(overlays(page)).toHaveCount(1);
      if (id === "alert-dialog") {
        await expect.poll(() => focusedText(page)).toBe(demos.alert_dialog.cancel);
      }
      await page.keyboard.press(key);
      await expect(overlays(page)).toHaveCount(0);
      await expect.poll(() => focusedText(page)).toBe(trigger);
    });
  }

  test("nested modal: closing level 2 focuses its opener in level 1", async ({ page }) => {
    await open(page, "/en/modal");
    await main(page).getByRole("button", { name: demos.modal.trigger }).click();
    await page
      .getByRole("dialog")
      .getByRole("button", { name: demos.modal.nested_trigger })
      .click();
    await expect(overlays(page)).toHaveCount(2);
    await page.keyboard.press("Escape");
    await expect(overlays(page)).toHaveCount(1);
    await expect.poll(() => focusedText(page)).toBe(demos.modal.nested_trigger);
  });
});

test("Backspace closes an open Select before the Modal under it", async ({ page }) => {
  await open(page, "/en/modal");
  await main(page).getByRole("button", { name: demos.modal.trigger }).click();
  await page.getByRole("dialog").getByRole("combobox").click();
  await expect(page.getByRole("listbox")).toHaveCount(1);
  await page.keyboard.press("Backspace");
  await expect(page.getByRole("listbox")).toHaveCount(0);
  await expect(overlays(page)).toHaveCount(1);
  await page.keyboard.press("Backspace");
  await expect(overlays(page)).toHaveCount(0);
});

test("Popover's dialog is named by its title", async ({ page }) => {
  await open(page, "/en/popover");
  await main(page).getByRole("button", { name: demos.popover.trigger }).click();
  await expect(page.getByRole("dialog", { name: demos.popover.title })).toHaveCount(1);
});

test("a Toast closed with its X by mouse still times out the next time", async ({ page }) => {
  await open(page, "/en/toast");
  const toastCard = main(page);
  await toastCard.getByLabel("duration", { exact: true }).fill("1000");
  const show = toastCard.getByRole("button", { name: demos.toast.trigger });
  const toast = page.locator('li[data-slot="toast"][data-state="open"]');
  await show.click();
  await toast.getByRole("button").click();
  await expect(toast).toHaveCount(0);
  await page.mouse.move(5, 5);
  await show.click();
  await expect(toast).toHaveCount(1);
  await expect(toast).toHaveCount(0, { timeout: 4000 });
});

test("German pages: Toast region, drag instructions, scroll-to-top and Loader are translated", async ({
  page,
}) => {
  await open(page, "/de/toast");
  await expect(page.locator('[role="region"][aria-label^="Benachrichtigungen"]')).not.toHaveCount(
    0,
  );
  await open(page, "/de/sortable-list");
  const handle = main(page).locator("[aria-describedby]").first();
  const describedBy = await handle.getAttribute("aria-describedby");
  await expect(page.locator(`[id="${describedBy}"]`)).toHaveText(brucks.de.dragInstructions);
  await open(page, "/de/scroll-to-top-fab");
  await expect(main(page).locator('[data-slot="fab"]')).toHaveAttribute(
    "aria-label",
    brucks.de.scrollToTop,
  );
  await open(page, "/de/loader");
  await main(page).getByLabel("label", { exact: true }).fill("");
  await expect(main(page).locator('.loader + [role="status"]')).toHaveText(brucks.de.loading);
});
