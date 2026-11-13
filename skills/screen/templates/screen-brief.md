### _[Screen name]_ (`UI-<AREA>-<slug>`)

> **Serves:** _[the slice and steps, e.g. `UC-ORD-reorder` steps 2–5; or the task in one sentence outside sdd]_
> **Sketch:** _[link or "skipped" — the developer's own sketch, made before this draft]_
> **Built from:** _[foundations: `docs/ui/foundations.md` or "catalog defaults"; closest existing screen it matches]_

_[In an sdd project this block is a `###` under the "User interface" section of the area's design-of-record. Outside sdd it can live at `docs/ui/screens/<slug>.md`. Fill underneath each instruction and leave the instruction in place. Cite rule IDs (`PUI-…`) where a choice follows a rule; never restate the book.]_

#### Who and what, in their words

_[Who uses this screen, what they're trying to get done, how often, and where (phone on the move, desk all day). Then the **terms** the screen will show, each checked against the glossary.]_

| Term on screen | Glossary entry | Status |
|---|---|---|
| | | _[matches / synonym of … / missing: ask stakeholder (`OI-…`)]_ |

#### Content, in order of importance

_[Every piece of information and action, clustered into sections, sections ordered by importance to the task, items ordered within each. Mark each with the contract step it serves; an item with no step is cut or taken to the stakeholder.]_

1. _[Section]_ (step _n_): _[items, most important first]_

#### Grouping and spacing

_[Which sections get a container and which use spacing alone; the spacing token inside and between groups (`PUI-LAY-01`, `-21`).]_

#### Actions

| Action | Weight | Placement | Notes |
|---|---|---|---|
| _[verb + noun label]_ | _[primary (one only) / secondary / tertiary]_ | _[near what it affects]_ | _[destructive: friction level and undo; unavailable: remove / lock / explain]_ |

#### Controls

_[Each input and the control chosen with the `screen` skill's decision trees ("Choose an input control"). If the screen is mostly a form, link the form spec instead.]_

#### States

| State | What the user sees |
|---|---|
| Empty (no data yet) | |
| Loading | |
| Error (the failure paths of the slice) | |
| Very long data | _[the longest realistic value of each field]_ |
| No permission | |
| Interaction states | _[hover, focus, pressed, disabled: from foundations, or what's new]_ |

#### Smallest screen first

_[What a 375px-wide screen shows, and what changes as it grows.]_

#### Conventions kept and broken

_[Each departure from the usual pattern for a control or layout, with the reason and the developer's decision. "None" is a fine answer.]_

#### Checked

_[After building: the `review` tool pass at desktop and phone widths, the squint image, and what's left open.]_
