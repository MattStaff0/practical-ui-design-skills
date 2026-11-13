### _[Form name]_ form

> **Serves:** _[slice and steps, or the task in one sentence]_
> **Required-field convention:** _[asterisk with a note / the word "required" / none needed (login, single field) — from `docs/ui/foundations.md` if set there]_
> **Validation:** _[on submit / on blur / as you type after a pause — per field below]_

_[In an sdd project this goes under the screen's block in the design-of-record's "User interface" section; otherwise at `docs/ui/forms/<slug>.md`. Cite rule IDs (`PUI-FORM-…`) where a choice follows a rule.]_

#### Fields

_[One row per field. **Why** is what the service does with the answer; a field nobody can justify is cut, or goes to the stakeholder as an open question (`OI-…`) and stays out until answered.]_

| Field label (glossary term) | Why we need it | Required? | Control | Width | Hint (above the field) | `type` / `inputmode` / `autocomplete` | Validate | Error message |
|---|---|---|---|---|---|---|---|---|
| | | | | | | | | |

#### Structure

_[One column. Groups and their headings. If multi-step: the steps (easiest first), how progress is shown, and the review step before submitting (`PUI-FORM-41` to `-43`).]_

#### Actions

_[The primary button's label (verb + noun), left-aligned under the last field; secondary or tertiary actions; on multi-step forms, Back as a tertiary link at the top left. The submit button stays enabled (`PUI-BTN-15`).]_

#### After submitting

_[Success: what the user sees and what happens next. Failure: the error summary (count plus links to each field) and the inline messages.]_

#### Checked

_[Submitted empty; submitted with every error at once; filled with the longest realistic values; keyboard-only pass; `review` tool pass. What failed and what's left open.]_
