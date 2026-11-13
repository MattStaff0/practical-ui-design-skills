---
name: foundations
description: Use when setting up or auditing a front end's design foundations or design system, choosing or generating a colour palette, brand colour, dark mode, type scale, font, spacing scale, border radius, or shadows, creating design tokens (CSS custom properties, a Tailwind theme, or a theme object), naming colour tokens, checking token contrast, adding a stylelint rule that keeps code on the tokens, or writing UI usage guidelines.
---

# Design Foundations

Work with the developer to turn the open-ended choices (which grey, which size, how much space) into a small set of named tokens with written rules for using them, then make a linter enforce them. Every later screen picks from this set instead of deciding again. The method and its numbers come from the catalog's `[system]` rules (`../review/references/rules.md`, relative to this skill's folder); `references/method.md` explains how to derive each part.

**Why it works this way:** the book's biggest lever is replacing unlimited options with a few predefined ones, because consistency and speed both come from not deciding the same thing twice. Once the decisions are tokens and a lint rule, drift gets caught by a tool instead of by someone noticing that this grey is slightly different.

## Outputs (in the project)

| File | Default path | From |
|---|---|---|
| Tokens | `src/styles/tokens.css` (or the path the architecture names; a Tailwind theme or theme object if the stack uses one) | `templates/tokens.css` |
| Usage guidelines | `docs/ui/foundations.md` | `templates/foundations.md` |
| Lint config | `stylelint.config.mjs` | `templates/stylelint.config.mjs` |
| Contrast report | pasted into `docs/ui/foundations.md` | `scripts/contrast.mjs` |

Copy with `cp -n` (never overwrite), on a branch. If the project already has tokens or a component library (shadcn/ui, MUI, Chakra, a company system), **audit and extend it instead**: map its tokens onto the catalog's roles and report the gaps.

## Standing rules

- **The developer picks; Claude derives.** The brand colour, the typeface, the base size and ratio, light or dark first, and neutral or brand-tinted greys are the developer's (or the brand's) choices. Claude proposes options with their trade-offs, then generates everything that follows from the choice.
- **Every colour pair is measured.** Token contrast is computed by `scripts/contrast.mjs` (WCAG 2 ratio and APCA Lc), never estimated. A pair that fails is changed or its use restricted, in writing.
- **Semantic names over raw values.** Components use semantic tokens (`--color-text-strong`), never primitives (`--blue-700`) or raw values. Primitives exist only to feed semantic tokens (Ch 3, pp. 146–151).
- **Few options.** Two font weights, one scale of sizes, one spacing scale, two shadows, three radii. A request for "just one more" is a decision the developer makes and records.
- **Tool facts are looked up.** Package versions and stylelint rule names come from `../review/references/tool-checks.md` (verified) or the registry, never memory.
- **Coach.** Before each step, tell the developer in one or two sentences what it is for and what they decide in it.
- **Git:** work on a branch; propose commits and the pull request, and make them only on a yes.

## Workflow

### Step 1: Inventory what exists

Read the existing CSS, theme files, and component library. Count the distinct colours, font sizes, font weights, spacing values, radii, and shadows actually used (a grep or `ui-checks` on a few screens). The count is the case for foundations: report it without fixing anything.

### Step 2: The developer's choices

Present each choice with two or three options and what each costs, then **stop** for the developer's picks:

1. **Brand colour** (one, used for interactive elements only; with several brand colours, which one is interactive).
2. **Greys:** neutral or tinted with the brand hue.
3. **Typeface:** one sans serif (system font stack is a fine default); an optional second face for headings only.
4. **Type scale:** base size (16px for UI text; long-form reading needs 18px or more) and ratio.
5. **Modes:** light only, dark only, or both; and whether to use the transparent (alpha) palette, which helps when content sits on several surface colours.
6. **Density:** the spacing scale's base (8pt is the default).

### Step 3: Claude derives the tokens

Following `references/method.md`: the palette (brand plus the five role variations per mode, system colours for error, warning and success, backgrounds), the type scale with a line height per size, the spacing scale, radii, shadows, and the interaction-state treatment (how hover, pressed, focus, and disabled are made from existing tokens). Write them into the tokens file with semantic names.

### Step 4: Measure, then fix or restrict

Run `scripts/contrast.mjs` on the tokens file. Paste the table into `docs/ui/foundations.md`. For each failing pair: adjust the value, or restrict its use in the guidelines (for example "text weak: never below 16px"). **Stop** for the developer to accept the result.

### Step 5: The usage guidelines

Fill `templates/foundations.md`: what each token is for, the button weights, the interaction-state recipe, the project's conventions (dialog button order, required-field marking, link styling), and every place the project deliberately departs from a catalog default, with the reason. These are the guidelines `review` checks against.

### Step 6: Enforce it

Install the lint config (`templates/stylelint.config.mjs`), run it, and report the violations by rule. Don't mass-fix: propose a plan (tokens first in shared components, then screens), and fix only on a yes. Offer to add the lint to the project's gate (in sdd, the `static-analysis` skill owns that step).

## Gotchas

- **A palette that only works on white.** Check every foreground token on the brightest dark-mode surface too, since that is where contrast is lowest (Ch 3, p. 130).
- **Contrast passes, readability doesn't.** WCAG 2's ratio is generous on dark backgrounds and harsh on orange; the APCA column is there to catch both.
- **Brand colour on headings.** It teaches users that headings are clickable. Keep brand colour on interactive elements.
- **Too many sizes "for flexibility".** Every extra size is a decision someone will make inconsistently. Add one only when a screen genuinely can't be built without it.
- **Tailwind's default scale is not your scale.** If the project uses Tailwind, replace the theme's colours, sizes, and spacing (not extend) so off-scale classes stop existing.
