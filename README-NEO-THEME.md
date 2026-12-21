# Neo-Brutal CRM Theme

A neo-brutalist theme for Tailwind CSS **v4**.

- **Light:** white + black
- **Dark:** black + gold

Thick borders, hard offset shadows, big rounded corners, and monospace text.

## Contents

1. [Files](#files)
2. [Setup](#setup)
3. [Switching themes](#switching-themes)
4. [Class reference](#class-reference)
5. [How to edit the theme](#how-to-edit-the-theme)
6. [Troubleshooting](#troubleshooting)

---

## Files

```
my-crm/
├── index.html           ← theme flash-prevention script goes in <head>
├── vite.config.js       ← must include the @tailwindcss/vite plugin
└── src/
    ├── neo-theme-v4.css ← ALL theme tokens + component classes (edit this)
    ├── useTheme.js      ← dark/light toggle hook
    ├── ThemeToggle.jsx  ← toggle button
    └── main.jsx         ← imports neo-theme-v4.css
```

> Tailwind v4 has no `tailwind.config.js`. Everything lives in `neo-theme-v4.css`.

## Setup

```bash
npm install tailwindcss @tailwindcss/vite
```

```js
// vite.config.js
import tailwindcss from "@tailwindcss/vite";
export default { plugins: [react(), tailwindcss()] };
```

```js
// src/main.jsx
import "./neo-theme-v4.css";
```

Don't add another `@import "tailwindcss"` anywhere else.

## Switching themes

The theme is controlled by the `dark` class on `<html>`.

| Class on `<html>` | Result               |
| ----------------- | -------------------- |
| _(none)_          | Light: white + black |
| `dark`            | Dark: black + gold   |

```js
document.documentElement.classList.toggle("dark");
```

Use the `useTheme` hook and `ThemeToggle` component for a persistent toggle that follows the system setting by default.

## Class reference

| Group                | Classes                                                                                                                               |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| **Typography**       | `nb-h1` `nb-h2` `nb-h3` `nb-p` `nb-p-muted` `nb-meta` `nb-link` `nb-code`                                                             |
| **Buttons**          | `nb-btn` `nb-btn-primary` `nb-btn-gold` `nb-btn-info` `nb-btn-danger` `nb-btn-ghost`                                                  |
| **Button sizes**     | `nb-btn-sm` `nb-btn-lg` `nb-btn-icon` `nb-btn-block`                                                                                  |
| **Forms**            | `nb-label` `nb-input` `nb-input-pill` `nb-input-gold` `nb-textarea` `nb-select` `nb-check` `nb-help` `nb-help-error` `nb-input-error` |
| **Surfaces**         | `nb-card` `nb-card-flat` `nb-card-hover` `nb-panel` `nb-divider` `nb-statusbar`                                                       |
| **Navigation**       | `nb-sidebar` `nb-nav-item` `nb-nav-item-active`                                                                                       |
| **Lists and chat**   | `nb-list-item` `nb-list-item-active` `nb-bubble-in` `nb-bubble-out` `nb-bubble-file`                                                  |
| **Avatar**           | `nb-avatar` + `nb-dot-online` / `nb-dot-busy` / `nb-dot-offline`                                                                      |
| **Badges**           | `nb-badge` `nb-badge-gold` `nb-badge-ok` `nb-badge-warn` `nb-badge-bad` `nb-badge-info` `nb-chip` `nb-chip-active`                    |
| **Table**            | `nb-table-wrap` + `nb-table`                                                                                                          |
| **Alerts and modal** | `nb-alert` `nb-alert-ok` `nb-alert-warn` `nb-alert-bad` `nb-alert-info` `nb-overlay` `nb-modal`                                       |

**Semantic color utilities** (switch with the theme): `bg-nb-bg` `bg-nb-surface` `text-nb-ink` `text-nb-muted` `border-nb-line` `bg-nb-accent` `text-nb-accent-ink` `bg-nb-select` `shadow-nb` `shadow-nb-sm` `shadow-nb-lg` `shadow-nb-xl`

**Static palettes:** `gold-50…900`, `ink-50…900`, and status colors `ok` `warn` `bad` `info`.

### Quick example

```html
<div class="nb-card">
  <h3 class="nb-h3">Acme Corp</h3>
  <p class="nb-p-muted">Last contacted 2 days ago</p>
  <span class="nb-badge-gold">Negotiation</span>
  <button class="nb-btn-primary">Save contact</button>
</div>
```

---

## How to edit the theme

All edits happen in `src/neo-theme.css`. Find the section name in the file to jump to it.

### 1. Change theme colors

The colors live in two blocks near the top: `:root` (light) and `.dark` (dark). Change the values and every component updates.

| Variable          | What it controls                         |
| ----------------- | ---------------------------------------- |
| `--nb-bg`         | Page background                          |
| `--nb-surface`    | Cards, inputs, bubbles                   |
| `--nb-ink`        | Main text                                |
| `--nb-muted`      | Secondary text                           |
| `--nb-line`       | All borders                              |
| `--nb-accent`     | Primary button, active nav, table header |
| `--nb-accent-ink` | Text on top of the accent color          |
| `--nb-select`     | Hover and selected rows                  |
| `--nb-shadow`     | The hard offset shadow color             |

```css
.dark {
  --nb-accent: #ffc700; /* ← change the gold here, e.g. #ff9f1c for orange */
  --nb-shadow: #ffc700;
}
```

> Keep text and background contrast high. `--nb-accent-ink` must stay readable on `--nb-accent`.

### 2. Change the static palettes and status colors

In the plain `@theme { … }` block:

```css
@theme {
  --color-gold-400: #ffc700;
  --color-info: #4da3ff; /* status bar, "Print Now" button, selected chat row */
}
```

### 3. Change the neo-brutal look (borders, shadows, corners)

- **Shadow size:** edit `--shadow-nb`, `--shadow-nb-sm`, `--shadow-nb-lg` in `@theme inline`. For example, `6px 6px 0 0 var(--nb-shadow)`.
- **Corner roundness:** edit `--radius-nb`, `--radius-nb-lg`. Set them to `0px` for sharp corners.
- **Border thickness:** the components use `border-3`. Search for `border-3` and replace it with `border-2` or `border-4`.
- **Softer or flatter look:** remove the `shadow-nb` classes from `nb-btn` and `nb-card`.

### 4. Change fonts

Update the Google Fonts `@import` at the top, then update:

```css
@theme {
  --font-display: "Space Grotesk", ui-sans-serif, sans-serif; /* headings */
  --font-mono: "Space Mono", ui-monospace, monospace; /* body */
}
```

For a non-monospace body, point `--font-mono` at a sans-serif font, or change `html { @apply font-mono }` to `font-display`.

### 5. Edit or add a component

Every class is an `@utility` block that uses Tailwind utilities:

```css
/* Edit: make buttons larger */
@utility nb-btn {
  @apply ... px-6 py-3 ...;
}

/* Add: a new "success" button */
@utility nb-btn-success {
  @apply nb-btn bg-ok text-black;
}
```

The new class works immediately: `<button class="nb-btn-success">`.

### 6. Add a third theme

Add a new variable block, then put its class on `<html>`:

```css
.theme-ocean {
  --nb-bg: #e8f4ff;
  --nb-surface: #ffffff;
  --nb-ink: #001a33;
  --nb-muted: #3d5a73;
  --nb-line: #001a33;
  --nb-accent: #0077ff;
  --nb-accent-ink: #ffffff;
  --nb-select: #cfe6ff;
  --nb-shadow: #001a33;
}
```

```js
document.documentElement.classList.add("theme-ocean");
```

Every `nb-*` class picks it up automatically. Provide all nine variables, or the missing ones fall back to the light theme.

### 7. Use the theme with custom Tailwind classes

You can mix the theme tokens with any Tailwind utility:

```html
<div
  class="bg-nb-surface border-3 border-nb-line shadow-nb p-6 dark:bg-gold-900"
></div>
```

---

## Troubleshooting

| Problem                              | Fix                                                                                                             |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------- |
| `Cannot apply unknown utility class` | Remove `@tailwind base/components/utilities` lines. Only `@import "tailwindcss"` is needed in v4.               |
| Classes have no styling              | Confirm `neo-theme-v4.css` is imported in `main.jsx` and the `@tailwindcss/vite` plugin is in `vite.config.js`. |
| Dark mode doesn't switch             | Check that `<html>` gets the `dark` class, and that `@custom-variant dark` is still in the CSS.                 |
| Flash of light theme on load         | Add the theme script to `<head>` in `index.html`.                                                               |
| Fonts look wrong                     | The Google Fonts `@import` must be the first line of the CSS file.                                              |
| Old `tailwind.config.js` conflicts   | Delete it. v4 doesn't use it by default.                                                                        |
