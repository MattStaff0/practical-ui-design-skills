# Tool checks

The commands behind every `axe:`, `jsx-a11y:`, `stylelint:`, `ui-checks:`, `contrast`, and `grep:` name in the rule catalog. Versions and rule names here were verified against the installed packages on 2026-11-11 (axe-core 4.14.0, @axe-core/playwright 4.14.0, playwright 1.65.0, eslint-plugin-jsx-a11y 6.10.2, stylelint 17.16.0, pa11y 10.0.0, lighthouse 13.6.0, apca-w3 0.1.9). Before relying on a version, check the registry for a newer one; never copy a rule name from memory.

**What tools can't do:** automated engines catch only part of WCAG. They can't judge whether a label is accurate, whether focus order makes sense, or whether the hierarchy matches the task. A clean run means "no automated violations," never "accessible."

## Setup (once per project)

```bash
npm install --save-dev playwright @axe-core/playwright
```
```bash
npx playwright install chromium
```

If a Chrome or Chromium is already on the machine (for example in `~/.cache/puppeteer`), skip the second command and pass `--chrome <path to the executable>` to `ui-checks` instead.

## 1. axe-core (through `ui-checks`, or on its own)

`ui-checks` runs axe for you with these tags: `wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa, best-practice`.

- **Tags are not cumulative.** WCAG 2.1 AA needs all four of `wcag2a, wcag2aa, wcag21a, wcag21aa`. Add `wcag22aa` to get `target-size` (it is the only rule with that tag, and is off by default otherwise). `axe:wcag21aa` in the catalog means the four-tag set.
- **`target-size` checks WCAG 2.2's 24×24 CSS px minimum**, not the book's 48. The 48 check is `ui-checks:target-size-48`.
- **Best-practice rules** (`heading-order`, `empty-heading`, `page-has-heading-one`, `region`, `landmark-*`, `tabindex`) run only with the `best-practice` tag. `ui-checks` reports them as INFO, not FAIL.
- **Off by default**, run only when named: `color-contrast-enhanced` (AAA), `identical-links-same-purpose` (AAA), `target-size` (unless `wcag22aa` is in the tags).
- **Experimental** rules (`focus-order-semantics`, `p-as-heading`) are skipped unless requested by id.
- There is **no `aria-expanded` rule**; expanded state is covered by `aria-allowed-attr`, `aria-valid-attr-value`, and `aria-prohibited-attr`.

On its own, from the command line (needs Chrome and chromedriver):

```bash
npx @axe-core/cli http://localhost:5173 --tags wcag2a,wcag2aa,wcag21a,wcag21aa,wcag22aa --exit
```

Without `--exit` the command succeeds even when there are violations.

A second engine, as a cross-check (pa11y uses its own Chrome through puppeteer):

```bash
npx pa11y http://localhost:5173 --runner axe --runner htmlcs --standard WCAG2AA
```

Lighthouse 13 has **no `tap-targets` audit** (older guides cite one); its accessibility category runs axe's `wcag2a` and `wcag2aa` tags plus a few rules of its own:

```bash
npx lighthouse http://localhost:5173 --only-categories=accessibility --output=json --output-path=./lh.json --quiet --chrome-flags="--headless"
```

## 2. `ui-checks` (measurements on the live page)

The script is `../templates/ui-checks.mjs`. Run it from the project root, so it finds the project's Playwright:

```bash
node <path-to-skill>/templates/ui-checks.mjs http://localhost:5173 --out .ui-checks
```

Run it twice, at a desktop width and at a phone width (`--width 375 --height 812`), because several rules only fail on small screens. Useful options: `--primary '[data-variant=primary]'` (count primary buttons exactly instead of guessing by colour), `--scale 14,16,18,20,24,32,40` and `--space 4,8,16,24,32,48,80` (flag values off the project's scales), `--chrome <path>`. Add `.ui-checks/` to `.gitignore`.

It writes `report.md`, `report.json`, `page.png`, `squint.png` (blurred, for the hierarchy check) and `greyscale.png` (for the colour-alone check).

| Check | Measures | FAIL when |
|---|---|---|
| `font-sizes` | Distinct font sizes in use | A size is off `--scale` (INFO without a scale) |
| `font-weights` | Distinct weights; small text below 400 or above 700 | More than 2 weights, or extreme weights on small text |
| `font-families` | Distinct first font families | More than 2 |
| `body-font-size` | Text blocks of 200+ characters | Any under 18px |
| `body-line-height` | Same blocks | Line height under 1.5 |
| `heading-line-height` | h1–h3 against the body | A heading's ratio at or above the body's |
| `line-length` | Characters per line, estimated, for 3+ line blocks | Outside 40–80 |
| `text-align` | Long blocks | Centred or justified |
| `no-pure-black-text` | Text colour | Exactly #000 |
| `target-size-48` | Interactive elements (links inside running text excluded) | Under 48×48px |
| `button-gap-8` | Adjacent buttons in a row or column | Closer than 8px |
| `primary-button-count` | `--primary` matches, or filled saturated buttons | More than 1 (judge per view) |
| `disabled-buttons` | Disabled buttons on load | Any; notes whether focusable and explained |
| `button-shape-contrast-3` | Button fill or border against what's behind it | Under 3:1 |
| `field-border-contrast-3` | Field border or fill against what's behind it | Under 3:1 |
| `placeholder-contrast-45` | Placeholder text against the field | Under 4.5:1 |
| `select-option-count` | Dropdowns with 10 options or fewer | INFO: consider radios |
| `required-marking` | `required` / `aria-required` against the label's "*", "required", "optional" | They disagree, or an optional field is unmarked |
| `link-lookalikes` | Non-interactive text that's underlined or in the link colour | Any |
| `vague-labels` | Links and buttons labelled "click here", "read more", "learn more", "submit", "OK"… | Any |
| `text-case` | Headings, buttons, labels in Title Case, ALL CAPS, or `text-transform` | INFO only (can't tell proper nouns) |
| `clipped-text` | Elements whose text overflows a hidden or ellipsis box | Any |
| `horizontal-overflow` | Page or elements wider than the viewport | Any |
| `spacing-values` | Distinct margin, padding, gap values | A value is off `--space` (INFO without a scale) |
| `keyboard-focus` | Tabs through the page; records the order and whether focus is visible | A stop with no visible change |
| `squint`, `greyscale` | Screenshots | Never: for a person to judge |

**Long data:** `clipped-text` and `horizontal-overflow` only see the data on screen. To test PUI-LAY-35 properly, load the screen with the longest realistic values (a 60-character name, a 7-digit price, a German translation) and rerun.

## 3. eslint-plugin-jsx-a11y (source, React)

```js
// eslint.config.js (ESLint 9 flat config; the plugin's peer range stops at ESLint 9)
import jsxA11y from 'eslint-plugin-jsx-a11y';
export default [{ files: ['**/*.{js,jsx,ts,tsx}'], ...jsxA11y.flatConfigs.recommended }];
```
```bash
npx eslint src
```

Rules the catalog names: `interactive-supports-focus`, `label-has-associated-control`, `control-has-associated-label`, `anchor-has-content`, `anchor-is-valid`, `alt-text`, `no-static-element-interactions`, `click-events-have-key-events`, `role-supports-aria-props`, `autocomplete-valid`.

## 4. stylelint (tokens only)

The config is `../../foundations/templates/stylelint.config.mjs`: no raw hex or named colours outside `tokens.css`, spacing only from `var(--space-*)`, font sizes only from `var(--font-size-*)`, weights only 400, 600, 700.

```bash
npx stylelint "src/**/*.css"
```

Notes: `declaration-property-value-allowed-list` matches the **whole** value, so `margin: 0 var(--space-m)` needs the multi-token pattern the template uses. Negative and `calc()` margins are rejected by the template; allow them explicitly if the project needs them. Tailwind projects: lint `@apply` and arbitrary values (`p-[13px]`) instead, by restricting the theme (see the `foundations` skill).

## 5. `contrast` (token pairs)

`../../foundations/scripts/contrast.mjs` reads a tokens CSS file and reports the WCAG 2 ratio and the APCA Lc for every text, stroke, and status token against every background token, compositing transparent colours over the background first. It needs `apca-w3` (`npm install --save-dev apca-w3`).

```bash
node <path-to-skill>/../foundations/scripts/contrast.mjs src/styles/tokens.css
```

APCA's sign shows polarity (negative = light text on dark); thresholds compare the absolute value. APCA is from the WCAG 3 draft and is not part of WCAG 2 conformance: pass WCAG 2 first (`PUI-COL-10`).

## 6. `grep` patterns

The `grep:` patterns in the catalog run on the source (JSX, CSS, string or i18n files). In the catalog's tables, `\|` is an escaped table pipe: type it as `|`.

```bash
grep -rnE --include='*.jsx' --include='*.tsx' --include='*.json' '\b(click here|read more|learn more)\b' src
```

A grep hit is a lead, not a verdict: "Click to copy" in a desktop-only tool may be fine. Judge each.
