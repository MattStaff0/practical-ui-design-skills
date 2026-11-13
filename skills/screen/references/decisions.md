# Decision trees

Answers to the UI choices that come up again and again. Walk the tree with the specifics in front of you; each answer names the rule IDs (in `../../review/references/rules/`) and the book pages, so you can check the reasoning. The trees paraphrase *Practical UI* (2nd edition); where a tree adds something the book doesn't cover, it says so.

The project's own decisions (`docs/ui/foundations.md`, the design-of-record) win over these defaults. When a tree's answer doesn't fit, say why and record it as an accepted deviation.

**Contents:** [Input control](#choose-an-input-control) · [When to validate](#choose-when-to-validate) · [Required and optional](#mark-required-and-optional-fields) · [Button weight](#choose-a-buttons-weight) · [Where buttons go](#place-the-buttons) · [Unavailable action](#an-action-is-unavailable-right-now) · [Destructive action](#how-much-friction-for-a-destructive-action) · [Show or hide](#show-it-or-hide-it) · [Grouping](#group-related-things) · [Colour for meaning](#should-this-be-coloured) · [Text alignment](#align-text) · [Too many choices](#too-many-choices) · [Break a convention](#break-a-convention)

---

## Choose an input control

1. **Is it a yes/no or on/off choice?**
   - Does it take effect immediately, with no Save or Submit? → **Toggle switch**, labelled with what "on" does. (`PUI-FORM-38`, p. 359)
   - Otherwise → **One checkbox**, phrased positively, saying what checking it does. (`PUI-FORM-36`, `-37`, `-40`, pp. 358–360)
2. **Is it a number?**
   - A small range changed in small steps (guests, quantity) → **Stepper** with +/- buttons that also accepts typing; buttons at least 48×48 and spaced apart. (`PUI-FORM-33`, `-34`, pp. 356–357)
   - Large or arbitrary values → a plain numeric text field (`inputmode="numeric"`), not a stepper. (`PUI-FORM-35`, p. 357)
3. **Pick one from a list?**
   - **About 10 options or fewer** → **Radio buttons**, stacked vertically, all visible. Use a dropdown only when space is genuinely critical. (`PUI-FORM-28`, `PUI-FORM-05`, pp. 334, 353)
   - **A long list the user can name** (country, product, airport) → **Autocomplete**: type to filter, about 10 suggestions or fewer, the matching part distinguished. (`PUI-FORM-29`, `-30`, pp. 354–355)
   - **A long list the user can't name** → split it into two simpler questions (category, then item) rather than one huge list. (`PUI-FORM-31`, p. 355)
4. **Pick several?** → **Checkboxes**, stacked. (`PUI-FORM-05`, p. 334)
5. **Free text?** → a text field sized to the expected answer (a postcode field is short), label above it, any hint between label and field, no placeholder standing in for the label. (`PUI-FORM-15`, `-20`, `-22`, pp. 344–350)

## Choose when to validate

Pick per field; mixing them in one form is fine. (`PUI-FORM-46`, p. 364)

- **Short form, or little time to build** → **on submit**: an error summary at the top (count plus a link to each field) and a message at each invalid field. Keep the submit button enabled. (`PUI-FORM-47`, `PUI-BTN-15`, pp. 308, 365–366)
- **The user can know they got it wrong as soon as they leave the field** (email format, a date in the past) → **on blur**, and clear the error as soon as the value becomes valid. (`PUI-FORM-50`, p. 367)
- **The user is building toward an answer** (password rules, username availability) → **as they type, after a pause**, showing progress toward the criteria rather than errors. (`PUI-FORM-51`, p. 368)

Every error says what's wrong and how to fix it, in the users' words, and isn't signalled by red alone. (`PUI-COPY-31`, `PUI-FORM-48`, pp. 287, 365)

## Mark required and optional fields

1. Can the optional field become an **opt-in** instead (a checkbox that reveals a now-required field)? → Do that. (`PUI-FORM-09`, p. 338)
2. Is it a login, a single-field signup, or a one-question-per-screen flow, with no optional fields? → No marks needed. (`PUI-FORM-14`, p. 343)
3. Otherwise **mark both** required and optional fields. (`PUI-FORM-10`, p. 340)
   - **An asterisk**, in the text colour (not red, since red means error), plus a note at the top explaining it. Concise. (`PUI-FORM-12`, p. 341)
   - **Or the word "required"**: clearest, no note needed, slightly more clutter. (`PUI-FORM-13`, p. 342)
   - Pick one for the whole product and record it in `docs/ui/foundations.md`.

## Choose a button's weight

- **The single most likely next step on this view** → **primary**. Only one per view or dialog. (`PUI-BTN-09`, p. 303)
- **An alternative to the primary, or one of several equally important actions** → **secondary**, all with identical styling so none is favoured. (`PUI-BTN-11`, `-12`, p. 305)
- **Repeated on every row or card, or destructive and better kept quiet** → **tertiary**. (`PUI-BTN-10`, `-13`, p. 306)
- The three weights must differ by more than hue (filled, outlined, underlined text), and each must pass 3:1 for its shape and 4.5:1 for its text. (`PUI-BTN-02`, `-03`, `-04`, p. 302)

## Place the buttons

- **Default:** left-aligned, directly under the content they act on, most important first. (`PUI-BTN-19`, p. 312)
- **Mobile:** full width, stacked, most important on top. (`PUI-BTN-20`, p. 313)
- **Multi-step form:** primary left-aligned under the fields; Back becomes a tertiary link at the top left, away from the primary. (`PUI-BTN-22`, pp. 315–316)
- **Dialogs:** the book left-aligns them for consistency; right alignment is acceptable if the weights are clearly different. What matters is one convention across the product. (`PUI-BTN-21`, p. 314)
- **Gap between adjacent buttons:** at least 8, typically 16. (`PUI-BTN-26`, p. 302)

## An action is unavailable right now

Avoid a plain disabled button: it strands people without saying why, and is usually low contrast and unreachable by keyboard. (`PUI-BTN-14`, p. 307) Instead, in order of preference:

1. **It's a submit button waiting for valid input** → **keep it enabled** and validate on submit, so the errors teach what's missing. (`PUI-BTN-15`, p. 308)
2. **It doesn't apply in this state at all** → **remove it**, with a short message saying why if people would look for it. (`PUI-BTN-16`, p. 309)
3. **It's available after an upgrade or permission** → keep it at normal contrast with a **lock icon**, and explain how to unlock it. (`PUI-BTN-17`, p. 310)
4. **None of these fit** → a disabled button that is still keyboard-focusable (`aria-disabled`, not `disabled`) and explains why, nearby or on focus. (`PUI-BTN-18`, p. 311)

## How much friction for a destructive action

Match the friction to how bad the mistake would be. (`PUI-BTN-29` to `-33`, pp. 322–324)

| Severity | Example | Treatment |
|---|---|---|
| Easily reversed | Remove an item from a list | Low prominence (tertiary, not red), away from the primary; offer **undo** instead of asking. |
| Annoying to reverse | Delete a draft | A **confirmation** with a descriptive button ("Delete draft") and a cancel option. |
| Hard to reverse | Delete a project with files | Confirmation that **states the consequence**, with a **red** confirm button. |
| Irreversible and serious | Delete an account | Confirmation plus a **required checkbox** acknowledging the consequence before the red button works. |

Wherever it can be built, **undo beats confirm**: it costs nothing when people are right and saves them when they're wrong. (`PUI-BTN-33`, p. 324)

## Show it or hide it

1. **Does the current task need it?** Yes → show it. (`PUI-LESS-12`, p. 61)
2. **Is it primary navigation or a key action, and is there room?** Yes → show it; don't bury it in a menu. (`PUI-LESS-16`, p. 65)
3. **Is it detail only some people want** (long description, advanced options, an optional field) → **progressive disclosure**: one obvious, descriptively labelled control reveals it. (`PUI-LESS-10`, `-11`, p. 61)
4. **Does it scroll horizontally?** Let the next item peek so people know there's more. (`PUI-LESS-17`, p. 65)
5. **Removing it to look clean?** Only if no label, cue, or information people rely on goes with it. Minimal isn't simple. (`PUI-LESS-15`, p. 63)

## Group related things

The four cues, strongest first; use the weakest one that makes the grouping obvious. (`PUI-LAY-01` to `-10`, pp. 164–178)

1. **Shared container** (border, background, shadow): for main page regions, cards, and dialogs.
2. **Proximity**: smaller gaps inside a group than between groups. Usually enough for small groups, and less cluttered than boxes.
3. **Similarity**: same size, shape, and colour for things that belong together. Things that look alike must also behave alike.
4. **Continuity**: items on one line or edge (lists, rows).

Spacing grows from the inside out: tightest inside the innermost group, widest between major sections. (`PUI-LAY-21`, p. 194)

## Should this be coloured?

- **It's interactive** (link, button) → the brand colour, and nothing non-interactive uses it. (`PUI-COL-20`, p. 96)
- **It's a status** → red for error, amber for warning, green for success, always with an icon or text too. (`PUI-COL-15`, `-16`, p. 87)
- **It's information that colour alone would carry** → add a second cue (icon, text, underline, pattern). (`PUI-COL-11`, p. 85)
- **It's decoration** → probably leave it grey. People assume colour means something. (`PUI-LESS-03`, p. 57)

## Align text

- **Body text, lists, labels, anything over two lines** → left-aligned. Never justified. (`PUI-TYPE-21`, p. 251)
- **A short heading or one or two lines, on a centred layout** → centred is acceptable. (`PUI-TYPE-22`, p. 251)
- **Inside one component** → one alignment only. (`PUI-LAY-31`, p. 210)
- **Mixed sizes on one line** (a price and its unit) → share a baseline. (`PUI-LAY-30`, p. 208)

## Too many choices

Decision time grows with the number and complexity of options (Hick's Law). Try the tactics in this order. (`PUI-LESS-20` to `-24`, pp. 67–71)

1. **Remove** options nobody needs.
2. **Group** the rest into labelled categories or filters.
3. **Split** into steps, one decision at a time.
4. **Recommend** the common choice (most popular, suggested search).

## Break a convention

People bring expectations from every other product they use (Jakob's Law). (`PUI-FUN-23`, `-25`, `-29`, pp. 40, 46)

1. **Is this a basic control** (link, button, checkbox, form field, navigation)? → Keep the convention. Basic controls are not where a product earns its difference.
2. **Is this the product's actual differentiator?** → Departing is allowed, but write down the reason, check it against the users' mental model (the glossary, what they said in interviews), and plan a quick test with real users. (`PUI-FUN-02`, p. 13)
3. **Is the reason "it looks cleaner"?** → Not a reason. (`PUI-FUN-06`, p. 19)

*Beyond the book:* for domain conventions (how accountants lay out a ledger, how clinicians read a chart), the users' existing tools are the convention. Look at what they use today before inventing a layout; that's discovery work, and its findings belong in the glossary and the brief.
