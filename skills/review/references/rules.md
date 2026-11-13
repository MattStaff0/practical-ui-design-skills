# The rule catalog

Every rule the `ui` skills check against, in one place. The rules paraphrase *Practical UI* (2nd edition) by Adham Dannaway; each cites the chapter, section, and page where the book explains it. The book's text and figures are not reproduced here: go to the page for the reasoning and the examples.

All five skills use this catalog. `review` checks a screen against it; `screen`, `forms`, and `copy` consult it while designing; `foundations` builds the tokens that the `[system]` rules describe. Fix a rule here and it's fixed for all of them.

## The areas

| File | Area | Book chapter | Rules |
|---|---|---|---|
| [`rules/FUN.md`](rules/FUN.md) | Fundamentals: design system, accessibility baseline, conventions, consistency, interaction states | Ch 1 | 33 |
| [`rules/LESS.md`](rules/LESS.md) | Less is more: removal, progressive disclosure, visibility, choice | Ch 2 | 24 |
| [`rules/COL.md`](rules/COL.md) | Colour: contrast, meaning, palette, dark mode, naming | Ch 3 | 50 |
| [`rules/LAY.md`](rules/LAY.md) | Layout and spacing: grouping, hierarchy, spacing scale, grid, alignment | Ch 4 | 37 |
| [`rules/TYPE.md`](rules/TYPE.md) | Typography: typeface, weights, scale, line height and length | Ch 5 | 26 |
| [`rules/COPY.md`](rules/COPY.md) | Copywriting: concise, plain, consistent vocabulary, links, errors | Ch 6 | 34 |
| [`rules/BTN.md`](rules/BTN.md) | Buttons: weights, one primary, disabled buttons, targets, destructive actions | Ch 7 | 33 |
| [`rules/FORM.md`](rules/FORM.md) | Forms: layout, labels, marking, controls, validation | Ch 8 | 51 |

Read only the areas a task needs; each file stands alone.

## How to read a rule

| Column | Meaning |
|---|---|
| **ID** | `PUI-<AREA>-<NN>`. Stable: findings, briefs, and accepted deviations cite it. Never renumber; retire a rule by marking it `(retired)`. |
| **Rule** | One pass/fail check. `[system]` = checked once on the tokens and design system (the `foundations` skill); `[screen]` = checked on each screen. Unmarked rules are screen rules. |
| **Why** | The reason, in a line, in our words. |
| **Risk** | **High**: excludes or blocks some users, or fails WCAG 2.1 AA. **Med**: slows people, confuses them, or invites errors. **Low**: polish and consistency. `review` ranks findings by this. |
| **Book** | Chapter, section, and page. `ext:` marks one of the few rules that come from a standard (WCAG, ARIA practices) rather than the book. |
| **Check** | How it's checked. **Judgment**: a person decides. **Tool**: a tool decides; the names below say which. **Tool (partial) … + Judgment**: a tool narrows it down and a person decides. |

## Check names

| Name | What it is | Where |
|---|---|---|
| `axe:<rule-id>` | An axe-core rule, run against the live page. `axe:wcag21aa` means the whole WCAG 2.1 AA tag set. | `tool-checks.md` §1 |
| `jsx-a11y:<rule>` | An eslint-plugin-jsx-a11y rule, run on the source. | `tool-checks.md` §3 |
| `stylelint:<rule>` | A stylelint rule, run with the `foundations` config. | `tool-checks.md` §4 |
| `ui-checks:<name>` | A measurement made by `../templates/ui-checks.mjs` on the live page (sizes, line length, targets, button counts, contrast of borders). | `tool-checks.md` §2 |
| `contrast` | `../../foundations/scripts/contrast.mjs`: WCAG ratio and APCA Lc for every token pair. | `tool-checks.md` §5 |
| `grep:<regex>` | A pattern searched in the source (JSX, CSS, string files). A hit is a lead to judge, not a verdict. | `tool-checks.md` §6 |

## Defaults, not laws

The book presents its guidelines as a starting system, to be broken only with a reason. So does this catalog. A project's own decisions in `docs/ui/foundations.md` or its design-of-record override a rule's default value (a 15px body size, right-aligned dialog buttons). A rule broken with a recorded reason is an **accepted deviation**, not a finding.
