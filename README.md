# brucks

The UI components shared by bruck and grammatik, as a local React package, plus
the app code both had copies of: the style settings, the settings page kit, the
home card, the scroll-to-top button and the page layout.

It has three entry points, one per folder in `src/`:

| Import | Holds | Builds on |
| --- | --- | --- |
| `brucks/style` (+ `brucks/style/theme.css`) | the Tailwind theme, `cn`, `Side`, the class recipes, the style settings | nothing |
| `brucks/ui` (+ `brucks/ui/<file>`) | the components, `BrucksProvider`, the back stack | style |
| `brucks/blucks` | `AppLayout`, `Header`, `Footer`, the settings kit, `HomeCard`, `ScrollToTopFab`, `useDisclosure`, `useScrollAncestor`, `isKeyOf` | ui, style |

There is no plain `brucks` import, so everything has exactly one import path.
`npm run lint` keeps the layers apart: style imports neither ui nor blucks, and ui
never imports blucks.

`src/ui/components` is the merge of `src/components/ui` from both apps. Each file
was taken from whichever side changed it since grammatik forked from bruck, and
merged where both did. The build ships ES modules with their `"use client"`
directives intact, type declarations, and the Tailwind theme as source. The
`"use client"` modules go through the React Compiler. The others stay plain, so
Server Components can render them.

## Scripts

| Script | What it does |
| --- | --- |
| `npm start` | The playground: every component with live props, at http://localhost:5173 |
| `npm run build` | `dist/{ui,style,blucks}`: one ES module per source file, `.d.ts` files, `style/theme.css` |
| `npm run typecheck` | `tsc --noEmit`, for brucks and for the playground |
| `npm test` | The playground's browser tests (Playwright, Chromium), against their own server on port 5199 |
| `npm run lint` | `biome check` |
| `npm run format` | `biome format --write` |

`prepare` runs the build, so installing brucks into an app builds it first.

`npm test` runs in Chromium and Firefox, which Playwright needs once per machine (or per
sandbox: VSCodium's Flatpak terminal has its own cache):
`npx playwright install --only-shell chromium firefox`.

## Playground

`playground/` is a Vite app on brucks's own source (through `brucks/ui`, `brucks/style`
and `brucks/blucks`, so edits show up live). It is not part of the package. It uses the apps' i18n setup and
bruck's settings page, built on brucks's settings kit and style settings, so
components look the way they do in bruck and grammatik.

- `/en`, `/de`: a link to every demo. Each demo has its own page, e.g.
  `/en/slider`, with links to the demos before and after it. A path without a
  locale gets the browser's, so `/slider` works too. The pages are React Router
  routes, so switching pages doesn't reload the app.
  The menu lists the demos and filters them by name or by brucks export.
- `/en/settings`: theme, high contrast, accent, menu side, corners, zoom, language.
- Each demo has Reset, and a crash stays inside its card. `?crash` on a demo
  page (`/en/button?crash`) shows the fallback on purpose.
- Each demo shows its code, which follows the props set in its controls and
  leaves out the ones at the component's default. `DemoCard` requires it; demos
  build it with `jsxCode.ts` from the values their preview renders with.
- Class fields start empty. Classes a demo needs itself show read-only above
  the field, as `built-in className` and so on, and the field adds to them: the
  prop gets `cn(builtIn, typed)`. Demos pass them to `DemoClassName` as
  `builtIn`, never as the field's starting value.
- Backspace (outside text fields) stands in for the Android back button: it
  calls `closeTopmost()`.
- `playground/src/components/modules/playground/registry.ts` maps every brucks
  export to the card that shows it. A new export without a card fails
  `npm run typecheck`.
- `playground/e2e/` holds the browser tests. Every test also fails on any console
  error or warning.

## Using it in an app

### Install

The app gets a packed copy of brucks, not a symlink. That keeps brucks's own
`node_modules` (its dev copy of React among them) out of the app, so the app's
React, Radix and the rest are the only ones loaded.

1. In brucks, run `npm ci` once, and again whenever its dependencies change.
   npm does not install a directory dependency's devDependencies, and the
   `prepare` build needs them.
2. In the app, commit an `.npmrc` with `install-links=true`. Without it, the next
   plain `npm install` or `npm ci` turns brucks back into a symlink, which Turbopack
   cannot resolve outside the project root.
3. In the app, run `npm install ../brucks`.
4. Add `"brucks": true` to the app's `allowScripts`. npm warns about brucks's
   `prepare` script, and a future npm will block unreviewed install scripts.

After changing brucks, run `rm -rf node_modules/brucks && npm install` in the app.
npm treats the same version at the same path as up to date and would keep the
old build.

`../brucks` has to be checked out next to the app. A CI build that clones only the
app needs brucks from somewhere else, such as a git dependency or a registry.

### Styles

The theme is a Tailwind partial. Import it into the app's Tailwind entry, after
Tailwind and tw-animate-css:

```css
@import "tailwindcss" theme(static);
@import "tw-animate-css";
@import "brucks/style/theme.css";
```

`theme(static)` is recommended. The accent ramps alias Tailwind's own palettes,
and static mode makes sure every palette var exists, including ones the app only
builds at runtime. The theme registers all of `dist/` (ui, blucks and style) as a
Tailwind source itself, so the classes brucks uses are generated without any
`@source` line in the app.

The theme provides:

- the color, radius and accent tokens (`html.dark` / `html.light`,
  `html.high-contrast`, `html[data-accent]`)
- the `dark` and `hc` variants
- the stacking layers (see below)
- the drawer, collapsible and flap keyframes (`animate-flap`)
- the `safe-area-y` utility and the loader
- a base rule giving every element `border-border` and `outline-ring`
- a reduced-motion rule: with reduced motion on, every animation and transition
  finishes at once

Fonts and the `html`/`body` rules stay in the app. The titles of Popover and
Header take the app's display font through `titleClassName`, Footer's text
through `className`.

### Stacking

The components sit on named layers, which the theme defines as `--z-index-*`
tokens. The app can use them as `z-*` classes too, and put its own layers in
between:

| Class | Value | Used by |
| --- | --- | --- |
| `z-sticky` | 10 | Accordion's sticky headers, the sticky Footer |
| `z-header` | 20 | the sticky Header, above sticky content scrolling under it |
| `z-fab` | 50 | Fab |
| `z-dialog` | 60 | Modal, Drawer, AlertDialog |
| `z-skip-link` | 100 | AppLayout's skip link, once focused |
| `z-loader` | 1000 | the full-screen Loader |
| `z-popover-backdrop` | 9998 | Popover's backdrop |
| `z-popover` | 9999 | Popover, Select, Tooltip, Toast |

`cn()` knows the names, so a `z-*` class passed to a component replaces its
layer.

### Components

```tsx
import { Button, Modal } from "brucks/ui";
import { Button } from "brucks/ui/button";
```

Every component also has its own entry, named like the app file it came from
(`brucks/ui/alertDialog`, `brucks/ui/toggle-group`, ...), so `@/components/ui/x` maps
to `brucks/ui/x`. `cn` comes from `brucks/style`.

### Labels

The components ship no translations. Their screen reader labels default to
English and are replaced through `BrucksProvider` from `brucks/ui`, usually inside
the app's i18n provider. The one provider also names `brucks/blucks`'s
`ScrollToTopFab` (`scrollToTop`) and `AppLayout`'s skip link (`skipToContent`),
and `menu` names `Drawer`:

```tsx
<BrucksProvider
  labels={{
    close: t(($) => $.ariaLabels.close),
    dialog: t(($) => $.ariaLabels.dialog),
    menu: t(($) => $.ariaLabels.menu),
    dragToReorder: t(($) => $.ariaLabels.drag_to_reorder),
    reorderAnnouncement: (values) => t(($) => $.ariaLabels.reorder_announcement, values),
    notification: t(($) => $.ariaLabels.notification),
    notifications: t(($) => $.ariaLabels.notifications), // keep "{hotkey}" in the text
    dragInstructions: t(($) => $.ariaLabels.drag_instructions),
    scrollToTop: t(($) => $.ariaLabels.scroll_to_top),
    skipToContent: t(($) => $.ariaLabels.skip_to_content),
  }}
>
  {children}
</BrucksProvider>
```

`Loader` renders in Server Components, which can't read the provider, so it
takes its screen reader text as a `label` prop instead. `Drawer` and `Modal`
take a `title` for their screen reader name, in place of the "menu" and
"dialog" labels.

### Android back button

`Modal`, `Drawer`, `AlertDialog`, `Popover` and `Select` register themselves with
`useCloseOnBack` while open. An app's back button handler calls `closeTopmost()` from `brucks/ui` to
close the one on top. It has to be brucks's own export, since the open overlays
are tracked in that module.

### Style settings (`brucks/style`)

`Themes`, `Accents`, `RoundedCorners`, `RoundedTargets` and `Zooms` (with their
types and the `accents`/`roundedCorners` lists) are the options the theme
understands. Each writer puts a choice where theme.css reads it and stores it
under its own localStorage key:

| Writer | Writes |
| --- | --- |
| `applyTheme(theme)` | `dark` or `light` on `<html>` (`system` follows the OS); returns which |
| `applyAccent(accent)` | `data-accent` |
| `applyRounded(target, corner)` | `--rounded-primary` / `--rounded-secondary` |
| `applyZoom(zoom)` | `--zoom`, clamped to `Zooms`; returns the value it applied |
| `applyHighContrast(on)` | `high-contrast` |
| `applyMenuSide(side)` | only the stored value |

`readStoredStyle()` returns the stored choices, each one validated, with
`defaultStyle` for anything missing or invalid (high contrast falls back to the
OS preference). `darkSchemeQuery` is the media query to follow while the theme
is `system`. The store holding the choices stays in the app; the playground's
`stores/useStyleStore.ts` and `components/providers/styleInit.tsx` show the
wiring.

`brucks/style` also has `cn`, `Side`/`Sides` and the class recipes: `chip`,
`keyboardButton`, `toggleOn` (a pressed ToggleGroupItem in the accent) and
`navSelected` (the current page's nav link).

### Blocks (`brucks/blucks`)

The blocks of an app, optional: ui and style never need them. Together with the
style settings they make a full settings page.

- `AppLayout` frames every page: a skip link, the `header`, `main` as the one
  scroller, with the page in a centered column, an optional `sidebar` beside it
  on `sidebarSide`, and the `footer` below (a `sticky` Footer, like the Header).
  `contentClassName` styles the column, e.g. its side padding. `main` and the
  sidebar reach under the header's and footer's rounded corners, so the page
  scrolls on behind them: give them a `sticky` Header and Footer, which sit on a
  layer above that content. The sidebar pads itself with `--inset-top` and
  `--inset-bottom`, that overlap (`0px` without a header or footer). The skip link
  reads the `skipToContent` label. The app's menu and other overlays render
  beside it.
- `Header` is the bar on top. Its `title` (the site's name or the page's, which
  ends in an ellipsis when too long) can hold the app's link home, and `heading`
  makes it the page's `h1`. `leading` goes before it (a back link), `children`
  after it (a nav), then an icon button for `onAction` with `actionIcon`, named
  by `actionLabel` or the `menu` label.
- `Footer` is the bar at the bottom, holding a line of text.

  ```tsx
  const menu = useDisclosure();

  <>
    <AppLayout
      header={
        <Header
          sticky
          title={<Link href={`/${language}`}>{websiteTitle}</Link>}
          titleClassName="font-metal-mania"
          onAction={menu.open}
          actionIcon={Menu01Icon}
        />
      }
      footer={<Footer className="font-metal-mania">{websiteTitle}</Footer>}
    >
      {children}
    </AppLayout>
    <Menu open={menu.isOpen} onClose={menu.close} />
  </>
  ```

- `SettingsSection`, `SettingsRow`, `SettingsSwatchButton` and
  `SettingsPickerModal` (its `title` names the dialog) build a settings page.
- `HomeCard` links to a section of the app. With `asChild` its child is the
  link and the card's content goes inside it:

  ```tsx
  <HomeCard asChild title={…} icon={…}>
    <Link href={`/${language}/games`} />
  </HomeCard>
  ```

  Without `asChild` it is a button that runs `onClick`.
- `ScrollToTopFab` scrolls its nearest scrolling ancestor to the top. It fades in
  after `screensBeforeVisible` screen heights; `position="inline"` keeps it in
  the flow, always shown. Its name is the `scrollToTop` label. Pressed from the
  keyboard, it moves focus to the scroller (when focusable, like a skip link's
  `main`), so the next Tab starts at the top.
- `useDisclosure()` gives `{ isOpen, open, close }`. `useScrollAncestor(ref)`
  finds the nearest scrolling ancestor.
- `isKeyOf(options, value)` narrows a Radix `onValueChange` string to an option
  map's keys.
