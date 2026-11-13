---
name: screen
description: Use when designing or building a new screen, page, view, dialog, or component in a front end (React or similar), when turning a use case or user task into a UI, when writing the UI section of a design-of-record, when asked a UI design question such as which control, component, or pattern to use, how to lay out or prioritise information, where a button goes, whether to hide or show something, or how to handle an unavailable or destructive action, or when a UI must match how its users already think about their domain.
---

# Design and Build a Screen

Work with the developer from a user's task to a built screen: who uses it and in what words, what matters most on it, how it is grouped and ordered, what the one primary action is, what happens with no data, an error, or very long data, and then the React code built from the project's tokens. Every recommendation cites a rule in the catalog (`../review/references/rules.md`, relative to this skill's folder). For a quick question about one choice, answer from the decision trees in `references/decisions.md` without running the whole workflow.

**Why it works this way:** the expensive UI mistakes are decided before any code: the wrong thing made prominent, the user's word for something replaced by the team's, a convention broken without meaning to. Writing the task, the vocabulary, and the order of importance down first (in a short brief) makes those decisions visible while they are still cheap to change.

## Two modes

- **A quick question** ("toggle or checkbox?", "does this delete need a confirm?", "tabs or a dropdown?"): find the matching tree in `references/decisions.md`, walk it with the developer's specifics, and give the answer, the reason in a sentence, and the rule ID and page. Three to eight lines. If the question turns out to hide a bigger one (what is this screen for?), say so and offer the full workflow.
- **A screen** (new screen, a redesign, the UI section of a design-of-record): the workflow below.

## Inputs

- **The task.** In an sdd project, the slice (`UC-…`) and its steps; otherwise the developer's one-sentence description of who does what and why. No task, no screen: ask.
- **The users' vocabulary:** `docs/glossary.md` (sdd `discovery`'s glossary) or any domain notes. These are the words the screen must use.
- **The foundations:** `docs/ui/foundations.md` and the tokens. If the project has none, use the catalog defaults and suggest running `foundations` before a second screen gets built.
- **Existing screens and components:** the closest existing screen is the pattern to match. Consistency within the product beats any default here (`PUI-FUN` consistency rules).

## Standing rules

- **The users' words, not the team's.** Every label, heading, and button uses the glossary's term. A concept the glossary lacks is a question for the stakeholder (an `OI-*` in sdd), never a word Claude coins.
- **Convention first.** Use the pattern users already know for each control and layout (Jakob's Law, Ch 1, p. 40). A departure needs a stated reason tied to the product's real difference, and the developer's yes; record it in the brief.
- **One primary action per view**, chosen from the task, not from what the business would like clicked.
- **Tokens only.** No raw colours, spacing, or font sizes in the code; if a needed value is missing, propose adding it to the foundations instead.
- **Design the hard states.** Empty, loading, error, very long data, and no permission are part of the screen, not polish for later.
- **Cite, never quote.** Recommendations cite rule IDs and pages from the catalog; the book's text and figures are never reproduced.
- **Coach.** Before each step, tell the developer in one or two sentences what it is for and what they decide in it.
- **Git:** work on a branch; propose commits and the pull request, and make them only on a yes.

## Workflow

### Step 1: The task and the words

From the slice or the developer, write the first part of the brief (`templates/screen-brief.md`): who the user is, the task in their words, how often they do it and where (phone on the move, desk all day), and the glossary terms the screen will show. List any term the screen needs that the glossary doesn't have. **Stop** if a needed term or a business rule is undecided: it goes to the stakeholder, not into the UI.

### Step 2: The developer sketches first

Ask the developer to list, in order, what the user needs to see and do on this screen, and to sketch it roughly on paper (ten minutes, smallest screen first, Ch 2, p. 66). **Wait for it.** Skipping costs the comparison in Step 4: Claude's draft becomes the anchor.

### Step 3: Claude drafts the structure (plan mode)

In plan mode, draft the rest of the brief before any code:

1. **Content inventory and order:** every piece of information and every action, clustered into sections, sections ordered by importance to the task, items ordered within each (Ch 4, pp. 181–186). Cut what serves no step (Ch 2, p. 56).
2. **Grouping:** which groups get a container and which use spacing alone (Ch 4, p. 164), and the spacing token between and within each.
3. **Actions:** the one primary action; secondary and tertiary actions; where each sits (near what it affects, left-aligned, most important first); destructive actions and their friction (`references/decisions.md`).
4. **Controls:** each input's control, chosen with the decision trees; if the screen is mostly a form, hand that part to `forms`.
5. **States:** empty, loading, error, long data, no permission, unavailable actions, and each interactive element's hover, focus, pressed, and disabled look.
6. **Conventions kept and broken:** every place the screen departs from the usual pattern, with the reason.
7. **Responsive plan:** what the smallest screen shows and what changes as it grows.

**Stop** for the developer to accept the shape.

### Step 4: Compare and decide

Lay the developer's sketch beside the draft. For each difference, the developer decides which is right. Anything the developer knew that Claude didn't (how users actually talk, what they do first) goes into the glossary or the brief, because the next screen needs it too.

### Step 5: Build

Build the screen in React from the existing components and tokens, reusing before creating (the closest existing screen is the pattern). New components go in the project's component folder with a variant API (for example `<Button variant="primary">`) rather than one-off styling. Use semantic HTML first: real `<button>`, `<a>`, `<label>`, headings in order, landmarks.

### Step 6: Check it before calling it done

Run the `review` skill's tool pass on the running screen (Step 2 of `review`) and fix what it finds that the brief already decided. Then show the developer the squint image and ask: is the most important thing still the most visible? Anything left goes to the developer as findings, not silent fixes.

## In an sdd project

The brief **is** the UI section of the area's design-of-record (`docs/design/<area>.md`, section "User interface"): append it there, one `###` per screen, labeling each section and action with the use-case step it serves (`(step 3)`), exactly like the design's flows. An element that serves no step is scope nobody asked for: cut it, or take it to the stakeholder. The design's test list gains a row per UI state the slice specifies (empty, error, no permission).

## Gotchas

- **The happy-path screenshot.** Agents design for the sample data in front of them. Ask for the longest real value of every field before laying anything out.
- **Every action made primary.** When each stakeholder's favourite action gets the brand colour, none stands out. Name the one, demote the rest.
- **Hiding to look clean.** Collapsing navigation or actions behind a menu on a wide screen makes them undiscoverable (Ch 2, p. 65). Show what fits.
- **The developer's vocabulary leaking in.** Database names (`status_cd`, "entity", "record") end up as labels. Check every visible string against the glossary.
- **Restyling instead of reusing.** A second, slightly different card or button is a consistency bug. Find the existing component first.
