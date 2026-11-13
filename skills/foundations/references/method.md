# How to derive the foundations

The method behind each part of the tokens, in order. Each step names the catalog rules it satisfies (`../../review/references/rules/`) and the book pages to read for the reasoning. This is a paraphrase of the method; the book's own example values are not reproduced.

## 1. Start in greyscale

Lay out a representative screen in black, white, and greys before choosing any colour. Hierarchy should already work from size, weight, spacing, and contrast; colour then gets added only where it means something. (`PUI-COL-18`; Ch 3, pp. 91–93)

## 2. The palette

1. **One brand colour**, chosen by the developer or the brand. It marks interactive elements (links, buttons, focus) and nothing else. If several brand colours exist, the one with the most contrast is the interactive one; the rest are decoration only. (`PUI-COL-19`, `-20`, `-23`; pp. 94–102)
2. **Five role variations** (text strong, text weak, stroke strong, stroke weak, fill), plus the background. Two ways to make them:
   - **Solid:** keep the brand hue (or saturation 0 for neutral greys) and step brightness up and saturation down from text strong to fill. Think in HSB: hue fixed, the other two varied. (`PUI-COL-24`, `-26`, `-27`; pp. 103–108)
   - **Transparent (recommended when content sits on several surfaces, or for dark mode):** black at fixed opacities in light mode, white at fixed opacities in dark mode, so each role looks the same on every surface. The template uses this. (`PUI-COL-36`, `-38`; pp. 124–133)
3. **Minimums, against the fill as well as the background:** brand and both text roles at least 4.5:1; stroke strong at least 3:1; stroke weak has no minimum (it's for dividers, not for anything people must see). (`PUI-COL-28`; p. 106)
4. **Status colours:** red, amber, green for error, warning, success, each always paired with an icon or text. Give the brand and each status colour the same four-step opacity ladder for text, strong stroke, weak stroke, and fill. (`PUI-COL-15`, `-16`, `-39`; pp. 87, 134–137)
5. **Dark mode:** three solid backgrounds that get lighter as elevation rises (base, raised, overlay); the overlay is the worst case for contrast, so test there. Brand and status colours get lighter, less saturated versions. Aim well above the minimums and check APCA, since dark interfaces are harder to read. (`PUI-COL-30`, `-34`, `-37`, `-40`; pp. 116–123, 129–131)
6. **Interaction states without new colours:** hover and pressed are a translucent layer over the element; focus is a ring in the brand colour. (`PUI-COL-43`; pp. 109–112, 142–145)
7. **Names:** primitives named by appearance (hue plus a number that rises with contrast) feed semantic tokens named by use (element, tone, emphasis, state). Components use only semantic tokens. (`PUI-COL-47` to `-49`; pp. 146–151)
8. **Measure everything** with `../scripts/contrast.mjs`, and look at a "kitchen sink" page with every token in use, in both modes. (`PUI-COL-05`, `-42`; pp. 113, 138)

## 3. Type

1. **One sans serif family** for the interface (a system font stack is a good default); monospace only for code. A second family for headings only, later, if the brand needs a mood. (`PUI-TYPE-01` to `-06`; pp. 230–238)
2. **Two weights:** regular and bold (or semibold). (`PUI-TYPE-07`; p. 239)
3. **A scale:** a base size (16px for interface text) multiplied repeatedly by one ratio, rounded to whole pixels. Smaller ratios (around 1.125–1.2) suit dense tools; larger ones suit sparse marketing pages; drop to a smaller ratio on small screens if big sizes wrap badly. (`PUI-TYPE-10`, `-11`, `-13`, `-14`; pp. 241–243)
4. **Line heights** on a 4px grid, at least 1.5 for long text, and a lower ratio as size grows. (`PUI-TYPE-12`, `-16`, `-18`; pp. 241–247)
5. **Long reading text** at 18px or more, at 40–80 characters per line (`max-width` around `65ch`), left-aligned. (`PUI-TYPE-15`, `-19`, `-21`; pp. 244–252)
6. **Large headings** get slightly tighter letter spacing. (`PUI-TYPE-23`; p. 253)

## 4. Spacing, radius, depth

1. **Spacing scale** in t-shirt sizes on an 8-point base, with steps that grow as values grow (the template: 8, 16, 24, 32, 48, 80, plus 4 for dense spots). (`PUI-LAY-19`, `-20`; pp. 192–193)
2. **Write down which size goes where** (inside a component, between items, between groups, between sections), growing from the inside out. (`PUI-LAY-21`, `-22`; pp. 194–200)
3. **Three radii, two shadows** (raised for cards, overlay for menus and dialogs). (`PUI-COL-32`; p. 120)
4. **Layout grid:** 12 columns on large screens, fewer on small ones; gutters and side margins from the spacing scale, wider on larger screens. Only main containers snap to the grid. (`PUI-LAY-24` to `-28`; pp. 203–206)

## 5. Components

Define three button weights (filled primary, outlined secondary, underlined-text tertiary), each passing 3:1 for its shape and 4.5:1 for its text, and at least 48px tall. Define the form field (label above, border at 3:1, hint between label and field, error with icon, text, and border). These two components carry most of the rules; get them right once. (`PUI-BTN-01` to `-04`, `-25`; `PUI-FORM-03`, `-20`, `-45`, `-48`; pp. 296–302, 318, 332, 348, 363–366)
