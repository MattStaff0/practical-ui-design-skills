# UI foundations

> **Tokens:** _[path to tokens.css or the theme file]_ · **Lint:** _[path to stylelint config; in the gate? yes/no]_
> **Decided by:** _[who chose the brand colour, typeface, scale]_ on _[date]_

_[The project's design decisions, written down once so every screen uses them instead of deciding again. The `review` skill checks screens against this file; where it differs from the rule catalog's defaults, this file wins. Fill underneath each instruction and leave the instruction in place. Cite rule IDs (`PUI-…`) where a decision follows a rule; record every departure from a rule with its reason under "Deliberate departures".]_

## Choices

| Choice | Decision | Options considered |
|---|---|---|
| Brand colour (interactive elements only) | | |
| Greys | _[neutral / tinted with the brand hue]_ | |
| Typeface | | |
| Heading typeface (optional) | | |
| Type scale | _[base px × ratio]_ | |
| Modes | _[light / dark / both; solid or transparent palette]_ | |
| Spacing base | _[8pt]_ | |

## Colour

_[Each semantic colour token, what it's for, and what it must never be used for. Example: "`--color-text-weak`: secondary text, captions. Never for text under 14px or on `--color-fill`."]_

| Token | Use for | Never for |
|---|---|---|
| | | |

### Contrast

_[Paste the table from the `foundations` skill's contrast script (`contrast.mjs`). For each failing pair: the value was changed, or the token's use is restricted above.]_

## Type

_[Each size token, its line height, and what uses it (page title, section heading, body, long-form body, caption). Long-form reading text is at least 18px (`PUI-TYPE-15`); line length is capped with `--measure`.]_

## Spacing, radius, depth

_[Which spacing token goes where (inside a component, between items in a group, between groups, between page sections), the three radii, and the two shadows.]_

## Components and states

- **Buttons:** _[primary, secondary, tertiary: how each looks; how hover, pressed, focus, and disabled are made from tokens]_
- **Links:** _[inline links coloured and underlined; where underline may be dropped (cards, nav, tabs) and what cue replaces it]_
- **Focus:** _[the focus ring token, on every interactive element]_
- **Form fields:** _[border token (3:1), label above, hint position, error treatment (icon + text + border, not colour alone)]_

## Conventions

_[The product-wide choices the book leaves open, decided once.]_

| Convention | Decision |
|---|---|
| Dialog button order and alignment | |
| Required and optional field marking | _[asterisk with note / the word "required"]_ |
| Validation default | _[on submit / on blur]_ |
| Destructive actions | _[undo where possible; confirm wording pattern]_ |
| Dates, numbers, currency format | |

## Deliberate departures

_[Each rule this project breaks on purpose: the rule ID, what we do instead, and why. `review` lists these as accepted deviations, not findings.]_

| Rule | What we do instead | Why |
|---|---|---|
| | | |
