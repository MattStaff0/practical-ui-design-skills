# UI review: _[screen name]_

> **Screen:** _[route or URL, and the component files that render it]_
> **Task it serves:** _[the user's main task here, from the slice (`UC-…`) or the developer, in one sentence]_
> **The one thing it's for:** _[the most important element or action]_
> **Reviewed:** _[date]_ at _[commit]_ · viewports _[e.g. 1280×800 and 375×812]_
> **Inputs:** _[live URL / component files / screenshot only]_ · glossary: _[path, or "none"]_ · foundations: _[path, or "catalog defaults"]_

_[How to use this report: findings are ranked by risk to people, not by count. Each names a rule in the catalog (`skills/review/references/rules/`), the book page that explains it, and how it was checked: **Tool** findings carry the command's measured value; **Judgment** findings are a reviewer's call for you to accept or reject. The developer triages every finding before anything is fixed.]_

## Summary

_[Two or three sentences: the biggest problem, what works well, and the count of High / Med / Low findings.]_

## Findings

_[One block per finding, High first. Conventional Comments label: High = `issue (blocking)`, Med = `issue` or `suggestion (non-blocking)`, Low = `nitpick`.]_

```text
issue (blocking) PUI-XXX-NN [Tool: <check> = <measured value>] <what was seen, where>. <why it matters, in a line>. See Ch N, p. NN.
  Suggested fix: <the change, as concrete as possible>.
```

## Tool results

_[The commands that ran, and the one-line result of each. Link the `ui-checks` report.]_

| Command | Result |
|---|---|
| | |

## Not checked

_[Every rule area or state that couldn't be checked, and why (no URL, hover and error states not visible in a screenshot, no long fixture data, no screen reader pass).]_

## Accepted deviations

_[Rules this screen breaks on purpose, with the recorded reason (from foundations, the design-of-record, or the developer's triage).]_

## Triage

_[Filled in by the developer: for each finding, **fix**, **won't fix** (with the reason; it becomes an accepted deviation), or **wrong** (the rule doesn't apply here, and why).]_

| Finding | Decision | Reason |
|---|---|---|
| | | |
