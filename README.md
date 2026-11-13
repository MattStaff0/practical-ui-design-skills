# Practical UI skills (`ui`)

Claude Code skills that help you design, build, and review front ends using the guidance in *Practical UI* (2nd edition) by Adham Dannaway. They turn the book into **rules you can check** (each one points back to the chapter and page that explains it) and **decisions you make**, so Claude drafts and measures while you decide.

They're built for front ends that should match how their users already think: every label and heading is checked against your project's glossary, and conventional patterns win unless you have a reason to break one.

## The five skills

| Skill | Use it when you… | What you get | Where it stops for you |
|---|---|---|---|
| **`/ui:foundations`** | start a project's look, or tidy an inconsistent one | Design tokens (colours, type scale, spacing, radius, shadows), a usage guide, a lint rule that keeps code on the tokens, a contrast report | Brand colour, typeface, scale, light or dark |
| **`/ui:screen`** | build a new screen, or have a quick UI question | A short screen brief (task, users' words, what matters most, actions, states), then the React code. Quick questions get a short answer with the page to read | Your sketch first; the order of importance; the one main action |
| **`/ui:forms`** | build or review a form | A field-by-field spec (why each field, which control, validation, error text), then the form | Which fields stay; how to validate |
| **`/ui:copy`** | write or check the words in the UI | Proposed rewrites for labels, buttons, links, and errors, checked against your glossary | Every domain word; every rewrite |
| **`/ui:review`** | want to know what's wrong with a screen | A ranked list of findings, each marked **Tool** (measured) or **Judgment** (yours to weigh), with the rule and page | Before anything gets fixed: you decide which findings are real |

You don't have to type the slash command. Describe what you're doing ("review the checkout page", "should this be a toggle or a checkbox?") and Claude picks the matching skill.

## How it works

Three kinds of files sit behind the skills:

1. **The rule catalog** ([`skills/review/references/rules.md`](skills/review/references/rules.md)): 288 rules in 8 areas, one per book chapter. Each rule is one pass/fail check with an ID (`PUI-BTN-09`: one primary button per view), a one-line reason, a risk level, the chapter and page, and how it's checked. Every skill uses this one catalog, so a fix to a rule reaches all five.
2. **Decision trees** ([`skills/screen/references/decisions.md`](skills/screen/references/decisions.md)): quick answers for choices that come up all the time: which input control, when to validate, how to mark required fields, what to do instead of a disabled button, how much friction a delete needs, show or hide, where buttons go.
3. **Templates and scripts** (each skill's `templates/` and `scripts/`): the files copied into your project (screen brief, form spec, tokens, lint config, review report) and the two checkers:
   - `ui-checks.mjs` opens your running page in a browser and measures it: axe accessibility, text sizes, line length, target sizes, button counts, contrast of buttons and field borders, sideways scrolling, keyboard focus. It also saves a blurred screenshot and a greyscale one for the judgment calls.
   - `contrast.mjs` scores every colour token pair (WCAG ratio and APCA).

**Tool vs judgment.** Of the 288 rules, 60 are measured outright by a tool, 56 get a tool's help narrowing them down, and 172 need a person ("does the most important thing stand out?"). The skills never blur the two: a Tool finding shows the command and the number it measured, a Judgment finding is a recommendation you can reject with a reason.

**The rules are defaults.** Your project's own decisions in `docs/ui/foundations.md` win. A rule you break on purpose, with a reason written down, becomes an *accepted deviation*, not a finding.

## Install

The repository is private, so you need a GitHub account with access.

1. **Once per machine:**
   ```bash
   gh auth login
   ```
   ```bash
   gh auth setup-git
   ```
2. **In Claude Code:**
   ```
   /plugin marketplace add MattStaff0/practical-ui-design-skills
   /plugin install ui@practical-ui
   ```
   If you already use the `spec-driven-dev` marketplace (the `sdd` skills), `ui` is listed there too, so you can skip the first line: `/plugin install ui@spec-driven-dev`.
3. **For the measuring tools**, in the project you're working on:
   ```bash
   npm install --save-dev playwright @axe-core/playwright apca-w3 stylelint
   ```
   ```bash
   npx playwright install chromium
   ```

**Updates:** `/plugin marketplace update practical-ui`.

## Try it

| Say | What happens |
|---|---|
| "Set up design foundations for this app" | `foundations` counts the colours, sizes, and spacing values you use today, asks for your choices, writes the tokens, measures their contrast, and adds the lint rule. |
| "Design the order history screen for `UC-ORD-history`" | `screen` reads the use case and glossary, waits for your sketch, drafts the brief in plan mode, compares, then builds. |
| "Toggle or checkbox for 'email me updates'?" | `screen` answers from the decision tree in a few lines, with the page to read. |
| "Build the signup form" | `forms` asks why each field is needed before anything else. |
| "Check the wording on the settings page" | `copy` lists every string, flags words that don't match the glossary, and proposes rewrites. |
| "Review http://localhost:5173/checkout" | `review` runs the tools at desktop and phone widths, does the judgment pass, and hands you ranked findings to triage. |

Run a checker by hand any time:

```bash
node <path-to-plugin>/skills/review/templates/ui-checks.mjs http://localhost:5173 --out .ui-checks
```

## With the `sdd` workflow

The skills slot into the spec-driven cycle without changing it:

- **Discovery → copy and screen.** The glossary from `sdd:discovery` is where the screen's words come from. A word nobody has agreed on becomes an `OI-*` for the stakeholder, never one Claude makes up.
- **Design → screen and forms.** The screen brief and form spec are the **User interface** section of the area's design-of-record. Each section and action is labelled with the use-case step it serves, so anything that serves no step stands out as scope nobody asked for.
- **Review → review.** The `sdd` review checklist has a UI pass: run `/ui:review` on every screen the pull request changes.
- **The gate → foundations.** The token lint and the axe run can join the pull request gate through `sdd:static-analysis`.

## What's in the repo

```text
skills/
  foundations/  SKILL.md · references/method.md · templates/ (tokens.css, stylelint.config.mjs, foundations.md) · scripts/contrast.mjs
  screen/       SKILL.md · references/decisions.md · templates/screen-brief.md
  forms/        SKILL.md · templates/form-spec.md
  copy/         SKILL.md · templates/copy-review.md
  review/       SKILL.md · references/ (rules.md, rules/*.md, tool-checks.md) · templates/ (review-report.md, ui-checks.mjs)
docs/chapter-map.md   the book, chapter by chapter, paraphrased with page references
```

## Attribution and copyright

The rules, trees, and chapter map paraphrase and cite ***Practical UI* (2nd edition, 2024) by Adham Dannaway** ([practical-ui.com](https://www.practical-ui.com)). This repository contains no text, figures, tables, or example images from the book; read the cited pages for the full reasoning and the visual examples, which are the book's best part. The book itself, and any extract of it, never goes into this repository.

This repository is private and grants no license. The tool-check commands refer to axe-core, Playwright, stylelint, eslint-plugin-jsx-a11y, pa11y, Lighthouse, and apca-w3, each under its own license.
