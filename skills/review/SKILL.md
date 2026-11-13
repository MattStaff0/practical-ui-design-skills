---
name: review
description: Use when reviewing, critiquing, or auditing a user interface (a running page or URL, a screenshot, a mockup, or React or other front-end component files), when asked "what's wrong with this screen", "is this accessible", or "does this follow good UI practice", when running an accessibility or design pass on a pull request that changes a screen, or when checking a screen against the project's design tokens.
---

# UI Review

Review one screen (or one flow) against the rule catalog, `references/rules.md`, and hand the developer a ranked list of findings. Every finding names a rule ID, the book page that explains it, what was seen, and how it was checked: **verified by a tool** that was actually run, or **judgment** that the developer weighs. The review proposes fixes but makes none; the developer decides which findings are real.

**Why it works this way:** most UI critique is noise because it mixes facts ("this text is 2.9:1") with taste ("feels busy"), so nobody knows which to act on. Splitting what a machine measured from what a person must judge, and tying each to a rule with a reason, makes every finding something you can check, accept, or reject with a reason.

## Inputs

Ask for whichever of these exists, in this order of usefulness:

1. **A URL of the running screen** (local dev server or deployed). This is the only input the tool pass can run against.
2. **The component files** that render it, plus the project's tokens and CSS.
3. **A screenshot or mockup.** Judgment pass only; say so in the report.

Also read, when they exist: `docs/glossary.md` (the users' vocabulary), `docs/ui/foundations.md` (the project's own tokens and usage guidelines, which override the catalog's defaults where they differ), and the slice or use case the screen serves (what the user is trying to do on it). If no one can say what task the screen is for, ask before reviewing: hierarchy cannot be judged without it.

## Standing rules

- **Cite, never quote.** Each finding cites a rule ID and the book page. Explain in your own words; never reproduce the book's text or figures.
- **Never claim a tool result you did not run.** If a check could not run (no URL, no browser), list it under **Not checked** with the reason. A finding marked "Tool" carries the command and the measured value.
- **The project's decisions win.** Where `docs/ui/foundations.md` or the design-of-record sets a different value (a 15px body size, a right-aligned dialog convention), check against the project's value and mention the catalog default once, as a note, not a finding.
- **A broken rule with a stated reason is not a finding.** The book treats its rules as defaults. If the code or the design-of-record records why a rule is broken, list it under **Accepted deviations**.
- **Rank by risk to people, not by count.** High (excludes or blocks someone, or fails WCAG 2.1 AA), Med (slows, confuses, invites errors), Low (polish and consistency). Ten Low findings never outrank one High.
- **Words come from the glossary.** A label that uses a term the glossary doesn't have, or a synonym for one it does, is a vocabulary finding (`PUI-COPY-*`). Never propose a new domain term yourself; propose asking the stakeholder, or an `OI-*` in an sdd project.
- **Coach.** Before each step, tell the developer in one or two sentences what it is for and what they decide in it.
- **Fix nothing during the review.** Fixes start only after the developer's triage, as separate edits.

## Workflow

### Step 1: Frame the screen (short)

State in three lines: the screen, the user's main task on it (from the slice or the developer), and the most important element or action on it. If the developer's answer to "what's the one thing this screen is for?" differs from what the screen makes most prominent, that is the first finding.

### Step 2: Tool pass (only what can actually run)

Use `references/tool-checks.md` for the exact commands, and record each command and its result:

1. **Measured checks and axe** (`ui-checks`, the Playwright script in `templates/ui-checks.mjs`), **at a desktop width and again at 375px**: axe-core with the WCAG 2.1 AA tags plus 2.2's `target-size`, then text sizes and weights in use, body line height and line length, target sizes against 48px, number of primary buttons, disabled buttons, button and field-border contrast, centred or justified paragraphs, pure-black text, clipped text, sideways scrolling, and the keyboard tab order. Optionally pa11y as a second engine.
2. **Long data:** if the developer can load the screen with the longest realistic values, rerun the script on that; real data breaks layouts that sample data never does.
3. **Token lint**, if the project has one (`stylelint` with the foundations config): raw colours, off-scale spacing, off-scale font sizes.
4. **The squint image:** a blurred screenshot (the script saves one) for Step 3's hierarchy check.

Map every tool failure to its catalog rule. A tool failure with no matching rule is still reported, under the tool's own rule name.

### Step 3: Judgment pass

Work through the catalog areas that apply, in this order (the order of how much harm they usually do): **FUN** (conventions, interaction states, keyboard and magnifier use), **LAY** (grouping, hierarchy, the squint image, spacing by relatedness, actions near their content), **BTN**, **FORM** (if there is a form; for a deep form review, hand off to `forms`), **COPY** (against the glossary), **TYPE**, **COL**, **LESS**. Skip rules tagged `[system]` unless the review is of the design system itself; those belong to `foundations`.

For each rule that fails, write the finding. For a rule you could not judge from what you have (a hover state in a screenshot), list it under Not checked. Don't list rules that pass, except a one-line count per area.

### Step 4: Write the report

Fill `templates/review-report.md` at `docs/ui/reviews/<YYYY-MM-DD>-<screen>.md` (or the path in `AGENTS.md`'s Documents table), or reply inline if the developer asked for a quick look. Each finding is one Conventional Comments line plus detail:

```text
issue PUI-BTN-09 [Tool: ui-checks primary-button-count = 3] Three primary buttons on Checkout compete; only "Place order" should be primary. See Ch 7, p. 303.
suggestion (non-blocking) PUI-LAY-21 [Judgment] Delivery options sit as far from their heading as from the next section, so they read as unrelated. See Ch 4, p. 194.
```

High findings are `issue (blocking)`; Med are `issue` or `suggestion` (non-blocking); Low are `nitpick`. End with **Not checked** and **Accepted deviations**.

### Step 5: Triage (the developer decides)

**Stop.** Ask the developer to mark each finding: fix, won't fix (with the reason, which becomes an accepted deviation), or wrong (the rule doesn't apply here; say why, and if the catalog rule is wrong in general, note it for the catalog). Then propose the fixes as a plan, grouped by file. Make edits only on a yes.

## Reviewing a pull request

When the review is the UI pass of a pull request (the sdd `build` review checklist points here): run Steps 2–4 on every screen the diff changes, at the preview or local URL, and paste the High and Med findings into the review as labeled comments. A screen the diff changes but nobody can open is a **Not checked** line in the review, never a silent pass.

## Gotchas

- **axe passing is not "accessible."** The engine checks maybe a third of WCAG; it cannot judge focus order, meaning, or whether a label is accurate. Say "no automated violations", never "accessible".
- **axe's `target-size` checks 24px (WCAG 2.2), not the book's 48pt.** The 48px check is `ui-checks`; report both, against their own thresholds.
- **Contrast on images and gradients.** Engines often report these as "needs review" rather than failures. Sample the worst spot by hand and say you did.
- **Screenshots lie about states.** Hover, focus, error, empty, and loading states are invisible in one image. Ask for them or list them under Not checked.
- **Mock data hides breakage.** "Jane Doe" never wraps. The long-content render exists because real names, prices, and translations do.
- **A rule that keeps getting rejected is a catalog defect,** not a reviewer's victory. Record it so the catalog gets fixed.
