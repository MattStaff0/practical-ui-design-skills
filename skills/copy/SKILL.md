---
name: copy
description: Use when writing, editing, or reviewing interface text or microcopy in a front end (button labels, headings, form labels and hints, link text, error messages, empty states, confirmations, tooltips, notifications, onboarding text), when strings are added to components or i18n files, when a label uses a different word than the rest of the product, or when checking that UI wording matches the users' own domain vocabulary or the project glossary.
---

# Interface Copy

Work with the developer on the words in the interface: what each label, heading, link, button, and message says, and whether the same thing is called the same name everywhere, using the users' own words. The rules are the catalog's `PUI-COPY` area plus the wording rules in `PUI-BTN` and `PUI-FORM` (`../review/references/rules.md`, relative to this skill's folder). The vocabulary comes from the project glossary.

**Why it works this way:** consistent vocabulary is the part of UI design that most directly matches users' mental models. A screen that says "visit" where users say "appointment," or uses both, makes people wonder whether those are two different things. Tying every term to a glossary turns "does this read well?" into a check: is it the agreed word, and is it said plainly, with the important part first?

## Inputs

- **The glossary:** `docs/glossary.md` (in sdd, `discovery` owns it) or the project's equivalent. If there is none, the first output of this skill is a candidate term list for the developer to confirm with users or stakeholders.
- **The strings:** the components, or the i18n or string files (`en.json`, `messages.ts`), or a screenshot.
- **The task each screen serves**, so headings and buttons can say what the user is doing, not what the system is doing.

## Standing rules

- **The glossary decides terms; Claude doesn't.** Claude flags synonyms, undefined terms, and internal jargon, and proposes the glossary term. A concept with no agreed term is a question for the stakeholder (an `OI-*` in an sdd project), never a word Claude invents.
- **Rewrite, don't just flag.** For each finding, propose the replacement string, so the developer accepts or rejects a concrete line.
- **Plain before clever.** Plain words, short sentences, numerals, sentence case, key words first. Brand voice comes after clarity, never instead of it.
- **Out of context, still clear.** Links, buttons, and headings must make sense read alone, the way screen-reader users and scanners meet them.
- **Cite, never quote.** Cite rule IDs and pages; write examples of your own.
- **Coach.** Before each step, tell the developer in one or two sentences what it is for and what they decide in it.
- **Git:** work on a branch; propose commits and the pull request, and make them only on a yes.

## Workflow

### Step 1: Collect the strings

List every visible string on the screens in scope (from the string files if they exist; otherwise from the JSX) in `templates/copy-review.md`'s table, with where each appears. Note the strings that are generated or come from data (they need the long-content check, not copy edits).

### Step 2: Vocabulary pass

Check each domain term against the glossary: matches, synonym of a glossary term, or not in the glossary. Also check that one concept has one name across the screens (button, page title, menu item, email). **Stop** for the developer to rule on every synonym and every missing term: choose the glossary term, add a term to the glossary (in sdd, through `discovery`), or ask the stakeholder.

### Step 3: Writing pass

Apply the remaining `PUI-COPY` rules and the wording rules from `PUI-BTN` (verb plus noun buttons) and `PUI-FORM` (labels, hints, positive checkbox phrasing): concise, plain, front-loaded, sentence case, numerals, no full stops on short text, no "my", no "click here", errors that say what went wrong and how to fix it. Run the grep checks in `../review/references/tool-checks.md` for the mechanical ones (title case, "click", "my", trailing periods). Propose a replacement for each finding.

### Step 4: Apply

**Stop** for the developer to accept, change, or reject each proposed string. Apply only the accepted ones to the string files or components, keeping keys stable in i18n files.

## Gotchas

- **Database names as labels.** `created_at` becomes "Created At" becomes a column heading nobody uses. Ask what users call it.
- **"Submit", "OK", "Yes".** Buttons that only make sense next to their question fail out of context. Say the action: "Send invoice", "Delete 3 files".
- **Errors that blame or mystify.** "Invalid input" says neither what nor how. Say what's needed: "Enter a date after today."
- **Title Case By Habit.** It slows scanning, and teams apply it inconsistently. Sentence case everywhere except proper nouns.
- **The glossary drifting from the UI.** When a term changes, it changes in the glossary first, then in every string; grep for the old term before closing the change.
