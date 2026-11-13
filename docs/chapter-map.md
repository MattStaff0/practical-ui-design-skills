# Chapter map: *Practical UI* (2nd edition), Adham Dannaway

A paraphrased map of the book's guidance, written for building and reviewing front ends. Page numbers are the book's own (they match the PDF). Nothing here is quoted or reproduced from the book; go back to the cited pages for the reasoning and the figures.

**Tags:** `T` = a tool can check it (axe, pa11y, Lighthouse, stylelint, a Playwright script). `J` = a person judges it. `MM` = it matters for matching users' existing expectations (mental models).

---

## Introduction (pp. 9–14)

UI decisions should come from a small system of stated guidelines, not from nudging pixels until something looks right. The guidelines rest on long-tested convention and on how perception works; they lower the risk of a usability problem but don't replace testing with real users.

## 1. Fundamentals (pp. 16–53)

The book's thesis in one chapter: treat design as reducing risk and effort, and write the decisions down so they are applied the same way every time.

| Section | p. | Principle, in brief | Tag |
|---|---|---|---|
| Minimise usability risks | 17 | If anyone could plausibly struggle with a choice (thin grey text, icon without a label), change it before you test. Design for the widest audience. | J, T (contrast) |
| Have a logical reason for every design detail | 19 | Every visual detail has a rationale you can state; "looks nice" is not one. | J |
| Minimise interaction cost | 21 | Count the looking, scrolling, clicking, typing and remembering a task takes, and cut it: put actions near what they act on, make them big (Fitts), offer fewer choices (Hick). | J, T (target size) |
| Minimise cognitive load | 24 | Remove what isn't needed, chunk information, use familiar patterns, make similar things alike, split big tasks into steps. | J, MM |
| Create a design system | 26–34 | Three parts: predefined style options (colour, type, spacing, radius, shadow tokens), reusable modules (small components composed into larger ones), and written usage guidelines. | T (token lint), J |
| Ensure an interface is accessible | 35–39 | Meet WCAG 2.1 AA at minimum (4.5:1 text contrast, underlined links, high-contrast field borders). Design for screen readers (content makes sense read in order) and screen magnifiers (related things and actions stay close). | T, J |
| Use common design patterns | 40 | Jakob's Law: people expect your controls to work like the ones they already know. Innovate only in what makes the product distinct. | J, MM |
| Use the 80/20 Rule to prioritise | 42 | Optimise for the few most common tasks and the elements that get most attention. | J |
| Keep costs in mind | 43 | Reuse systems, templates and conventional components; talk to developers early. | J |
| Be consistent | 44–46 | Same thing, same look, same behaviour, same word, within the product and with well-known products and platform guidelines. | J, MM |
| Clearly indicate interaction states | 47 | Every interactive element has default, hover, pressed, focus and disabled states. | T (focus), J |

## 2. Less is more (pp. 55–76)

Each element competes for attention, so it has to earn its place. But "minimal-looking" is not "simple": removing labels or cues makes an interface harder to use.

| Section | p. | Principle, in brief | Tag |
|---|---|---|---|
| Remove unnecessary information | 56 | Delete repetition (lift a repeated prefix into a group heading) and anything without a task. | J |
| Remove unnecessary styles | 57–58 | Lines, colours and animation that carry no meaning add load, and decorative colour gets read as meaningful. Trend styles (glass, soft emboss) often break contrast and hierarchy. | J, T (contrast) |
| Not all links need to be underlined | 59 | Inline text links are coloured and underlined; cards, tabs and nav that already look interactive can drop it. | T (link-in-text-block), MM |
| Use progressive disclosure | 61 | Show what the current step needs; put the rest one clear action away. | J |
| Don't confuse minimalism with simplicity | 63 | Keep labels, clear selected states and visible key actions. | J, T (accessible names) |
| Make sure important content is visible | 65 | People don't use what they can't see; show primary nav and key actions when space allows; let off-screen items peek. | J |
| Design for the smallest screen first | 66 | Starting small forces you to prioritise; a big screen doesn't have to be filled. | J |
| Reduce choice to speed up decision making | 67–71 | Hick's Law. Four tactics: remove, group, split into steps, recommend. | J |

## 3. Colour (pp. 78–161)

Use colour sparingly and on purpose so that it means something: status, interactivity, hierarchy. Build a small palette from one brand hue, governed by rules, with light, dark and transparent variants and semantic names.

| Section | p. | Principle, in brief | Tag |
|---|---|---|---|
| Ensure sufficient contrast | 79–84 | WCAG 2.1 AA ratios as the floor. APCA (from the WCAG 3 draft) tracks perception better, especially for dark UIs and saturated backgrounds. | T |
| Don't rely on colour alone to convey meaning | 85 | Every colour-coded state also has a non-colour cue (icon, text, underline, shape). | J, T (partial) |
| Use system colours to indicate status | 87 | Red = error, amber = warning, green = success, always with an icon. | J, MM |
| Use colour to define a clear visual hierarchy | 89 | Saturation, hue and contrast set what is noticed first. | J |
| Use black and white for a timeless aesthetic | 91–93 | Design in greyscale first; add colour only where it means something. | J |
| Use 1 brand colour / apply it to interactive elements | 94–102 | One brand colour, used for links and buttons so people learn what's clickable; keep it off headings and other static text. With several brand colours, the highest-contrast one is the interactive one. | J, MM |
| Create a palette with rules; use HSB; 5 variations | 103–113 | Brand plus five variations (text strong, text weak, stroke strong, stroke weak, fill), each with a minimum contrast against the fill. Fix the hue; vary saturation and brightness. States come from opacity, fill swaps, elevation or underline, not new colours. Test the palette in a real screen. | T (contrast), J |
| Monochromatic vs neutral greys | 114, 139 | Brand-tinted greys feel cohesive; neutral greys suit any brand. A style choice. | J |
| Create a dark colour palette | 116 | Same method, but aim well above the contrast minimum and check with APCA. | T |
| Add depth using colour and shadows | 120–123 | Two shadow styles (raised, overlay). In dark mode, show elevation with lighter surfaces. | J, T (token lint) |
| Transparent colours and a transparent palette | 124–141 | Foreground colours defined as translucent black or white look consistent on any surface. Three solid backgrounds for dark-mode elevation; opacity ladders for text, brand and system colours; test on the worst-case (brightest) surface. | T (contrast) |
| Use transparent layers for interaction states | 142 | Hover and pressed are a translucent overlay on the element: no extra colours needed. | J |
| Name colours to keep them organised | 146–151 | Two tiers: primitives named by appearance (hue plus a contrast number), and semantic tokens named by use (element, tone, emphasis, state) that map to different primitives per mode. | T (token lint) |
| Adjust photo colour temperature | 152 | A tip: match photo warmth to the palette. | J |

## 4. Layout and spacing (pp. 163–227)

Interfaces become legible when information sits in clear groups, ordered by importance, spaced from a fixed small scale, and aligned to a grid.

| Section | p. | Principle, in brief | Tag |
|---|---|---|---|
| Group related elements | 164–178 | Four grouping cues, strongest first: shared container, proximity, similarity, continuity. Things that look alike must behave alike. | J, MM |
| Create a clear visual hierarchy | 179–186 | Levers: size, colour, contrast, spacing, position, depth. Method: cluster into sections, order within sections, order the sections, then style. | J |
| The Squint Test | 187 | Blur the screen: the most important element and the screen's purpose should still be obvious. | J (can be screenshot-assisted) |
| Use depth to create visual hierarchy | 188 | Higher elevation reads as more important and as pressable. | J, MM |
| Box model; design @1x in points | 189–191 | UIs are nested rectangles; design in points at 1x. | — |
| Predefined spacing options | 192 | T-shirt spacing scale on an 8-point base, with larger steps as values grow. | T (stylelint allow-list) |
| Space by relatedness | 194–200 | Small gaps inside groups, bigger gaps between them, growing from the innermost box outward. One value everywhere looks cluttered. | J |
| Be generous with white space | 201 | More space generally beats less; it makes groups and hierarchy visible. | J |
| 12-column grid (columns, gutters, margins) | 203–206 | Main containers span grid columns; inner content uses the spacing scale. Gutters and margins grow on larger screens. | T (partial), J |
| Align text; baseline alignment | 207–209 | Left-align text to a straight edge; mixed-size text on one line shares a baseline. | T (partial) |
| Avoid multiple alignments | 210 | Inside a component, use as few alignments as possible. | J |
| Keep related actions close | 213 | Fitts's Law again: near and large. | J |
| Ensure your interface is unbreakable | 216 | Design for long names, big numbers, empty and edge cases; don't hide overflow that holds essential data. | T (Playwright with long fixtures) |
| Rule of Thirds for photos | 217 | Put the subject on a third-line intersection. | J |

## 5. Typography (pp. 229–264)

A few type rules make interface text readable and consistent: one family, two weights, a modular scale, generous line height for body copy, constrained line length, left alignment, enough contrast.

| Section | p. | Principle, in brief | Tag |
|---|---|---|---|
| Use a single sans serif typeface | 230 | One neutral sans serif for the UI (system fonts are fine); monospace for code. | T (font-family lint), MM |
| Second typeface for headings | 237 | Optional, for brand mood, headings only, once you're confident. | J |
| Use regular and bold weights only | 239 | Two weights (semibold may stand in for bold). | T |
| Use a type scale | 241 | Base size × fixed ratio, rounded; the book's examples use a 16px base and 1.2 ratio. | T |
| Make long body text bigger | 244 | Long-form body text at least 18px for most typefaces. | T |
| Line height ≥ 1.5 for long body text; tighter as size grows | 245–247 | Body ≥ 1.5; headings lower. | T |
| Ensure ideal line length | 248 | 40–80 characters per line, including spaces. | T |
| Left align text | 251 | No centred or justified long text. | T |
| Decrease letter spacing for large text | 253 | Tighten tracking on big headings set in text typefaces. | T, J |
| Ensure text on photos is legible | 254 | Overlay, scrim or solid backing so text meets AA everywhere on the image. | T (partial) |
| Avoid light grey and pure black text | 257 | Use an accessible dark grey, not #000 or pale grey. | T |

## 6. Copywriting (pp. 266–293)

Interface text should be scannable and understood by the widest audience: few words, plain language, key words first, the same word for the same thing, and labels that make sense out of context.

| Section | p. | Principle, in brief | Tag |
|---|---|---|---|
| Be concise | 267 | Cut every word that removes no information. | J |
| Use sentence case | 269 | Capitalise the first word and proper nouns only. | T (copy lint) |
| Use plain and simple language | 270 | Write for a young reader new to the topic; avoid insider terms. | T (readability, partial), MM |
| Front-load text | 271 | The words that matter come first in headings, list items and links. | J, MM |
| Use the inverted pyramid | 272 | Main point, then support, then background. | J |
| Limit abbreviations and acronyms | 274 | Spell out; explain at first use. | J, MM |
| Limit UPPERCASE | 275 | Only for short labels that need to stand apart. | T |
| Descriptive headings and bullets | 276–277 | Headings state the point, so scanners and screen-reader users get it from headings alone. | J |
| Avoid "my" on form labels | 278 | The interface is speaking, so a bare label is clearest. | T (grep) |
| Use vocabulary consistently | 279 | One term per concept, everywhere: button, page title, menu item. Keep a glossary. | J, MM |
| Use numerals for numbers | 281 | Digits, formatted consistently. | T (partial) |
| Avoid full stops if possible | 283 | Short UI text has no terminal period; be consistent across neighbours. | T |
| Similar text length across similar elements | 284 | Side-by-side blocks have about the same length. | J |
| Text links describe their destination | 285 | No "click here" or bare "learn more"; never "click". | T (link-name, grep), J |
| Write clear error messages | 287 | What failed, why, how to fix it, in the user's terms. | J, MM |

## 7. Buttons (pp. 295–327)

Buttons need a hierarchy that doesn't depend on colour, one clear primary action, descriptive labels, generous targets, and friction in proportion to how destructive the action is.

| Section | p. | Principle, in brief | Tag |
|---|---|---|---|
| Define 3 button weights | 296–302 | Primary, secondary, tertiary, told apart by shape and treatment, not hue alone. Button shape ≥ 3:1 against its background, button text ≥ 4.5:1. | T, MM |
| Single primary button per view | 303 | One primary action: the most likely next step. | T (DOM count), J |
| Secondary / tertiary for the rest | 305–306 | Equal-importance actions get equal weight; repeated or destructive actions get tertiary. | J |
| Try to avoid disabled buttons | 307–311 | Enable and validate on submit; remove unavailable actions and say why; or show a lock icon. If a disabled button is unavoidable, explain it and keep it focusable. | J, T (partial) |
| Left align buttons | 312–316 | Most important first, left-aligned near the content. On multi-step forms, Back becomes a tertiary link at the top left. Dialogs: pick one convention and keep it. | J, MM |
| Button text describes the action | 317 | Verb plus noun, understandable out of context. | J, T (accessible name) |
| Sufficient target size | 318 | At least 48×48 pt, with space between adjacent targets. | T |
| Balance icon and text pairs | 320 | Match icon weight and size to the text. | J |
| Add friction to destructive actions | 322 | Escalate with severity: low prominence, then confirmation, then a red confirmation, then a required checkbox; offer undo where possible. | J |

## 8. Forms (pp. 330–369)

Forms are where users do the most work and make the most mistakes. Ask for less, lay fields out in one column, label everything plainly, choose the lightest control, and help people recover from errors.

| Section | p. | Principle, in brief | Tag |
|---|---|---|---|
| Single column; labels on top; stacked options | 331–334 | One path straight down; labels above inputs; checkboxes and radios stacked. | J, MM |
| Minimise the number of fields | 336 | Ask only for what the service needs. | J |
| Mark optional / prefer opt-ins / mark both | 337–343 | Mark required and optional fields (asterisk with a note, or the word "required"); replace optional fields with a checkbox that reveals a now-required field. Login-style forms are an exception. | T (aria-required), J |
| Match field width to the input | 344 | Width hints at the expected length. | J |
| Conventional field styles | 346 | Jakob's Law applied to inputs. | J, MM |
| Hints above fields; no placeholder as label; labels close | 348–352 | Hints sit between the label and the field; a placeholder never replaces the label; label-to-field spacing is tighter than field-to-field spacing. | T (label), J |
| Radios over dropdowns; autocomplete for long lists; steppers for small numbers | 353–357 | The cheapest control that shows the options. | J |
| Checkbox or toggle for 2 options; positive phrasing | 358–360 | A toggle only for settings that take effect immediately; a checkbox when a submit follows; labels say what happens when checked. | J |
| Multi-step forms; group under headings | 361–362 | Steps with progress, easy questions first, review before submit. | J |
| High-contrast field borders | 363 | Field borders must contrast enough to show where to type. | T (3:1 non-text) |
| Validation approach | 364–368 | On submit (simplest: summary at the top plus inline errors), on blur, or as the user types (after a pause, for fields being built up). Combine them by field. | J |

## Conclusion (pp. 371–372)

The guidelines are a foundation for reasoned decisions, not a cap on creativity: keep things simple and familiar, give every detail a reason, keep effort and load low, systematise styles, components and usage, and treat accessibility as the base of usability.

---

## What the book does not cover

These gaps matter for building to a domain's mental model:

- **How to learn a domain's mental model.** The book covers *UI conventions* users already know (Jakob's Law, traffic-light colours, the asterisk, underlined links) and *consistent vocabulary*. It does not cover eliciting a domain's concepts and words (interviews, card sorting, task analysis). In the sdd workflow, that comes from `discovery` (the glossary, interview records) and `specification` (use cases).
- **Information architecture and navigation structure** beyond grouping and multi-level menus.
- **Motion, loading, and empty states** beyond brief mentions (unbreakable layouts, interaction states).
- **WCAG 2.2.** The book targets 2.1 AA. WCAG 2.2 added target size (minimum) at 24×24 CSS px; the book's 48 pt is stricter.
