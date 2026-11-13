---
name: forms
description: Use when designing, building, or reviewing a form or any data entry in a front end (sign-up, checkout, settings, search filters, multi-step wizards), when choosing between input controls such as radio buttons, dropdowns or selects, autocomplete or combobox, steppers, checkboxes, or toggle switches, when deciding which fields to ask for or how to mark required and optional fields, or when choosing a validation approach or writing form labels, hints, and error messages.
---

# Forms

Work with the developer from "what do we need to know from the user?" to a built and validated form. Every field is justified, each control is chosen with the decision trees in `../screen/references/decisions.md`, and validation, errors, and required-field marking are decided before code. The rules are the catalog's `PUI-FORM` and `PUI-BTN` areas (`../review/references/rules.md`, relative to this skill's folder).

**Why it works this way:** forms are where users do the most work and make the most mistakes, and every field is a cost: time, a reason to abandon, data to protect. Deciding field by field with a written reason, before building, is where the biggest savings come from; it also surfaces the business questions (do we really need their phone number?) while there's still someone to ask.

## Standing rules

- **Every field earns its place.** Each field states what the service does with it. "Might be useful" is not a reason. Whether a field is needed is a stakeholder's call: an open question goes to them (an `OI-*` in an sdd project), and the field stays out until it's answered.
- **Labels in the users' words.** Field labels and options come from the glossary; a label the glossary doesn't support is a question, not a guess.
- **Conventional controls.** Native or well-known controls styled within convention; labels above fields, one column.
- **Never a placeholder as a label, never a disabled submit button.** The book's two most common form failures. If a project rule demands either, record the reason.
- **Accessible wiring is part of done.** A visible `<label>` tied to each input, hints and errors connected with `aria-describedby`, `aria-invalid` on fields in error, the right `type`, `inputmode`, and `autocomplete` attributes.
- **Cite, never quote.** Recommendations cite rule IDs and pages.
- **Coach.** Before each step, tell the developer in one or two sentences what it is for and what they decide in it.
- **Git:** work on a branch; propose commits and the pull request, and make them only on a yes.

## Workflow

### Step 1: The field list (the developer and the stakeholder decide)

Fill the field table in `templates/form-spec.md`: for each piece of data, why the service needs it, whether it's required, and where it goes. Mark every field whose need nobody can state. **Stop:** the developer (or the stakeholder, through them) cuts, keeps, or turns optional fields into opt-ins (a checkbox that reveals a now-required field; Ch 8, p. 338).

### Step 2: Controls, labels, hints

For each remaining field, choose the control with the decision trees (`../screen/references/decisions.md`, "Choose an input control"), set the field width to the expected input, and write the label and any hint (above the field). Decide the required-and-optional marking convention for the whole product (asterisk with a note, or the word "required") if `docs/ui/foundations.md` hasn't already.

### Step 3: Structure

One column. Group related fields under headings; split a long form into steps when it's really several tasks (set expectations up front, easiest questions first, show progress, let users review before submitting; Ch 8, p. 361). The primary button is left-aligned under the last field; on a multi-step form, Back becomes a tertiary link at the top left.

### Step 4: Validation and errors

Choose an approach per field (`decisions.md`, "Choose when to validate"): on submit (error summary at the top, linked to each field, plus inline messages), when the user leaves a field, or as they type after a pause (for fields people build up, like a new password). Write each error message: what's wrong and how to fix it, in the users' words (`PUI-COPY` error rules). **Stop** for the developer to accept the spec.

### Step 5: Build

Build with the project's form components and tokens. If the project uses a form library (React Hook Form, Formik, TanStack Form), follow its patterns for validation timing rather than hand-rolling one.

### Step 6: Check

Run the `review` tool pass on the form (labels, contrast of field borders against 3:1, target sizes, keyboard order), then submit it empty, submit it with every error at once, and fill it with the longest realistic values. Report what failed; fix only on a yes.

## Reviewing an existing form

Skip to the judgment and tool passes: work through `PUI-FORM`, then the form's buttons (`PUI-BTN`) and copy (`PUI-COPY`), using `review`'s report format. A field nobody can justify is a finding, addressed to the stakeholder.

## Gotchas

- **Dropdown by default.** Agents reach for `<select>` for everything. Ten options or fewer, visible at once, are radios; long lists people know the answer to are an autocomplete; small numbers are a stepper.
- **Errors on every field at once, while typing.** As-you-type validation that fires on the first keystroke tells people they're wrong before they've finished. Wait for a pause, or validate when they leave the field.
- **Required asterisk in red.** Red means error. Keep the asterisk in the text colour.
- **Toggle for a setting that only applies after Save.** A toggle promises an immediate effect; use a checkbox when a submit button follows.
- **Field width = container width.** A postcode field as wide as an address field misleads. Match the width to the input.
