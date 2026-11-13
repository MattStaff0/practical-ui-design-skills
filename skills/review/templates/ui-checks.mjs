#!/usr/bin/env node
// ui-checks: measures a live page against the measurable rules in the rule catalog
// (skills/review/references/rules/*.md, the `ui-checks:` and `axe:` check names).
//
// Run from a project that has playwright and @axe-core/playwright installed
// (they are resolved from the current directory, not from this file):
//   node <path-to>/ui-checks.mjs http://localhost:5173 [options]
//
// Options:
//   --out <dir>          where to write report.json, report.md and screenshots (default .ui-checks)
//   --width <px>         viewport width (default 1280); --height <px> (default 800)
//   --primary <css>      selector for primary buttons (default: a colour heuristic, reported as such)
//   --scale <list>       allowed font sizes in px, e.g. 14,16,18,20,24,32,40 (flags off-scale sizes)
//   --space <list>       allowed spacing in px, e.g. 4,8,16,24,32,48,80 (flags off-scale spacing)
//   --chrome <path>      a Chrome or Chromium executable to use instead of Playwright's own browser
//   --tabs <n>           how many Tab presses the keyboard check makes (default 40)
//
// Every result is a measurement, not a verdict on the design: FAIL means the page broke the
// rule's number, INFO means a person should look. The axe results are only what axe can see.

import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const args = process.argv.slice(2);
const url = args.find((a) => !a.startsWith('--') && !args[args.indexOf(a) - 1]?.startsWith('--'));
const opt = (name, dflt) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : dflt;
};
if (!url) {
  console.error('usage: node ui-checks.mjs <url> [--out dir] [--width px] [--primary css] [--scale list] [--space list] [--chrome path]');
  process.exit(2);
}
const outDir = resolve(opt('out', '.ui-checks'));
const width = Number(opt('width', 1280));
const height = Number(opt('height', 800));
const primarySel = opt('primary', null);
const scale = opt('scale', null)?.split(',').map(Number);
const space = opt('space', null)?.split(',').map(Number);
const chrome = opt('chrome', process.env.UI_CHECKS_CHROME);
const tabs = Number(opt('tabs', 40));

const projectRequire = createRequire(join(process.cwd(), 'noop.js'));
let chromium, AxeBuilder;
try {
  ({ chromium } = projectRequire('playwright'));
  ({ AxeBuilder } = projectRequire('@axe-core/playwright'));
} catch (e) {
  console.error(`Could not load playwright and @axe-core/playwright from ${process.cwd()}.\n` +
    'Install them in this project first: npm install --save-dev playwright @axe-core/playwright\n' + e.message);
  process.exit(2);
}

mkdirSync(outDir, { recursive: true });
const browser = await chromium.launch(chrome ? { executablePath: chrome } : {});
const context = await browser.newContext({ viewport: { width, height } }); // axe's builder needs a real context
const page = await context.newPage();
await page.goto(url, { waitUntil: 'networkidle' });

const results = [];
const add = (id, status, summary, examples = [], extra = {}) => results.push({ id, status, summary, examples: examples.slice(0, 8), count: examples.length, ...extra });

// ---------- 1. axe-core (WCAG 2.1 AA + 2.2 target-size + best practices) ----------
const axe = await new AxeBuilder({ page })
  .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
  .analyze();
const wcagTags = new Set(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']);
for (const v of axe.violations) {
  const isWcag = v.tags.some((t) => wcagTags.has(t));
  add(`axe:${v.id}`, isWcag ? 'FAIL' : 'INFO', `${v.help} (${v.impact}; ${isWcag ? 'WCAG' : 'best practice'})`,
    v.nodes.map((n) => `${n.target.join(' ')}: ${n.failureSummary?.split('\n').slice(1, 2).join(' ').trim() ?? ''}`));
}
for (const v of axe.incomplete) {
  add(`axe:${v.id}`, 'INFO', `needs review: ${v.help}`, v.nodes.map((n) => n.target.join(' ')));
}
add('axe:summary', 'INFO', `axe-core ${axe.testEngine.version}: ${axe.violations.length} violated rules, ${axe.incomplete.length} needing review, ${axe.passes.length} passed. Automated checks cover only part of WCAG.`);

// ---------- 2. DOM measurements (run inside the page) ----------
const dom = await page.evaluate(({ primarySel, scale, space }) => {
  const out = {};
  const parse = (c) => {
    const m = c.match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const p = m[1].split(/[\s,/]+/).filter(Boolean).map(Number);
    return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
  };
  const over = (fg, bg) => ({ r: fg.r * fg.a + bg.r * (1 - fg.a), g: fg.g * fg.a + bg.g * (1 - fg.a), b: fg.b * fg.a + bg.b * (1 - fg.a), a: 1 });
  const lum = ({ r, g, b }) => {
    const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return Math.round(((x + 0.05) / (y + 0.05)) * 100) / 100; };
  const bgOf = (el) => { // effective background behind el (composited up the tree, white at the root)
    const layers = [];
    for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
      const c = parse(getComputedStyle(n).backgroundColor);
      if (c && c.a > 0) { layers.push(c); if (c.a >= 1) break; }
    }
    let bg = { r: 255, g: 255, b: 255, a: 1 };
    for (const l of layers.reverse()) bg = over(l, bg);
    return bg;
  };
  const visible = (el) => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none' && Number(s.opacity) > 0; };
  const desc = (el) => {
    const id = el.id ? `#${el.id}` : '';
    const cls = typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : '';
    const txt = (el.innerText || el.value || el.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 40);
    return `${el.tagName.toLowerCase()}${id}${cls}${txt ? ` "${txt}"` : ''}`;
  };
  const ownText = (el) => [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join('').trim();
  const all = [...document.querySelectorAll('body *')].filter(visible);
  const textEls = all.filter((el) => ownText(el).length > 0);

  // type inventory
  const tally = (f) => { const m = {}; for (const el of textEls) { const k = f(el); m[k] = (m[k] || 0) + 1; } return m; };
  out.fontSizes = tally((el) => Math.round(parseFloat(getComputedStyle(el).fontSize) * 10) / 10);
  out.fontWeights = tally((el) => getComputedStyle(el).fontWeight);
  out.fontFamilies = tally((el) => getComputedStyle(el).fontFamily.split(',')[0].replace(/["']/g, '').trim());
  out.offScaleSizes = scale ? Object.keys(out.fontSizes).map(Number).filter((s) => !scale.includes(s)) : null;
  out.smallExtremeWeights = textEls.filter((el) => { const s = getComputedStyle(el); return parseFloat(s.fontSize) <= 16 && (Number(s.fontWeight) < 400 || Number(s.fontWeight) > 700); }).map(desc);

  // long body text: paragraph-like blocks of 200+ characters
  const longText = [...document.querySelectorAll('p, li, dd, blockquote')].filter((el) => visible(el) && el.innerText.trim().length >= 200);
  out.longTextCount = longText.length;
  out.bodyTooSmall = longText.filter((el) => parseFloat(getComputedStyle(el).fontSize) < 18).map((el) => `${desc(el)} @ ${getComputedStyle(el).fontSize}`);
  const lhRatio = (el) => { const s = getComputedStyle(el); const lh = s.lineHeight === 'normal' ? 1.2 * parseFloat(s.fontSize) : parseFloat(s.lineHeight); return Math.round((lh / parseFloat(s.fontSize)) * 100) / 100; };
  out.bodyTightLines = longText.filter((el) => lhRatio(el) < 1.5).map((el) => `${desc(el)} line-height ${lhRatio(el)}`);
  out.lineLengths = longText.map((el) => {
    const s = getComputedStyle(el); const lh = s.lineHeight === 'normal' ? 1.2 * parseFloat(s.fontSize) : parseFloat(s.lineHeight);
    const lines = Math.max(1, Math.round(el.getBoundingClientRect().height / lh));
    return { el: desc(el), lines, cpl: Math.round(el.innerText.trim().length / lines) };
  }).filter((x) => x.lines >= 3);
  out.alignedText = longText.filter((el) => ['center', 'justify'].includes(getComputedStyle(el).textAlign)).map((el) => `${desc(el)} text-align ${getComputedStyle(el).textAlign}`);
  const headings = [...document.querySelectorAll('h1, h2, h3')].filter(visible);
  const bodyRatios = longText.map(lhRatio);
  out.bodyLhMin = bodyRatios.length ? Math.min(...bodyRatios) : null;
  out.headingLoose = out.bodyLhMin ? headings.filter((h) => lhRatio(h) >= out.bodyLhMin).map((h) => `${desc(h)} line-height ${lhRatio(h)} ≥ body ${out.bodyLhMin}`) : [];
  out.pureBlack = textEls.filter((el) => { const c = parse(getComputedStyle(el).color); return c && c.r === 0 && c.g === 0 && c.b === 0 && c.a === 1; }).map(desc);

  // interactive elements
  const interactiveSel = 'a[href], button, input:not([type=hidden]), select, textarea, summary, [role=button], [role=link], [role=checkbox], [role=switch], [role=tab], [role=menuitem]';
  const interactive = [...document.querySelectorAll(interactiveSel)].filter(visible);
  const inTextLink = (el) => el.tagName === 'A' && el.closest('p, li') && ownText(el.closest('p, li')).length > 0;
  out.smallTargets = interactive.filter((el) => !inTextLink(el)).filter((el) => { const r = el.getBoundingClientRect(); return r.width < 48 || r.height < 48; })
    .map((el) => { const r = el.getBoundingClientRect(); return `${desc(el)} ${Math.round(r.width)}×${Math.round(r.height)}`; });
  out.interactiveCount = interactive.length;

  // buttons
  const buttons = [...document.querySelectorAll('button, [role=button], input[type=submit], input[type=button], a[class*=btn], a[class*=button]')].filter(visible);
  const saturation = ({ r, g, b }) => { const mx = Math.max(r, g, b) / 255, mn = Math.min(r, g, b) / 255; return mx === 0 ? 0 : (mx - mn) / mx; };
  const isFilled = (el) => { const c = parse(getComputedStyle(el).backgroundColor); return c && c.a > 0.5 && ratio(over(c, bgOf(el.parentElement || el)), bgOf(el.parentElement || el)) >= 1.5; };
  out.primaryHeuristic = !primarySel;
  const primaries = primarySel ? [...document.querySelectorAll(primarySel)].filter(visible)
    : buttons.filter((el) => isFilled(el) && saturation(parse(getComputedStyle(el).backgroundColor)) > 0.35);
  out.primaries = primaries.map(desc);
  out.disabled = [...document.querySelectorAll('button:disabled, input:disabled[type=submit], [aria-disabled=true]')].filter(visible)
    .map((el) => `${desc(el)}${el.disabled ? ' (not focusable)' : ''}${el.getAttribute('aria-describedby') || el.title ? '' : ' (no explanation linked)'}`);
  out.buttonShape = buttons.map((el) => {
    const s = getComputedStyle(el); const parentBg = bgOf(el.parentElement || el);
    const bg = parse(s.backgroundColor); const bw = parseFloat(s.borderTopWidth); const bc = parse(s.borderTopColor);
    const fillRatio = bg && bg.a > 0 ? ratio(over(bg, parentBg), parentBg) : 1;
    const borderRatio = bw > 0 && bc && bc.a > 0 ? ratio(over(bc, parentBg), parentBg) : 1;
    const best = Math.max(fillRatio, borderRatio);
    return { el: desc(el), best, kind: fillRatio > 1.05 ? 'fill' : borderRatio > 1.05 ? 'border' : 'none' };
  });
  const rects = buttons.map((el) => ({ el, r: el.getBoundingClientRect() }));
  out.tightButtons = [];
  for (let i = 0; i < rects.length; i++) for (let j = i + 1; j < rects.length; j++) {
    const a = rects[i].r, b = rects[j].r;
    const sameRow = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > Math.min(a.height, b.height) / 2;
    const sameCol = Math.min(a.right, b.right) - Math.max(a.left, b.left) > Math.min(a.width, b.width) / 2;
    const gap = sameRow ? Math.max(b.left - a.right, a.left - b.right) : sameCol ? Math.max(b.top - a.bottom, a.top - b.bottom) : Infinity;
    if (gap >= 0 && gap < 8) out.tightButtons.push(`${desc(rects[i].el)} ↔ ${desc(rects[j].el)}: ${Math.round(gap)}px`);
  }

  // form fields
  const fields = [...document.querySelectorAll('input:not([type=hidden]):not([type=submit]):not([type=button]):not([type=checkbox]):not([type=radio]), select, textarea')].filter(visible);
  out.fieldBorders = fields.map((el) => {
    const s = getComputedStyle(el); const parentBg = bgOf(el.parentElement || el);
    const bc = parse(s.borderBottomColor); const bw = parseFloat(s.borderBottomWidth); const bg = parse(s.backgroundColor);
    const borderRatio = bw > 0 && bc && bc.a > 0 ? ratio(over(bc, parentBg), parentBg) : 1;
    const fillRatio = bg && bg.a > 0 ? ratio(over(bg, parentBg), parentBg) : 1;
    return { el: desc(el), best: Math.max(borderRatio, fillRatio) };
  });
  out.placeholders = fields.filter((el) => el.placeholder).map((el) => {
    const c = parse(getComputedStyle(el, '::placeholder').color); const bg = bgOf(el);
    return { el: desc(el), ratio: c ? ratio(over(c, bg), bg) : null };
  });
  out.smallSelects = [...document.querySelectorAll('select')].filter(visible).map((el) => ({ el: desc(el), options: el.options.length })).filter((x) => x.options <= 10);
  const labelText = (el) => {
    const l = (el.id && document.querySelector(`label[for="${CSS.escape(el.id)}"]`)) || el.closest('label');
    return l ? l.innerText : el.getAttribute('aria-label') || '';
  };
  out.required = fields.map((el) => {
    const req = el.required || el.getAttribute('aria-required') === 'true'; const t = labelText(el);
    return { el: desc(el), req, markedRequired: /\*|required/i.test(t), markedOptional: /optional/i.test(t) };
  });

  // look-alikes: non-interactive text that is underlined or in the link colour
  const linkColours = new Set([...document.querySelectorAll('p a[href], li a[href]')].filter(visible).map((a) => getComputedStyle(a).color));
  const isInteractive = (el) => el.closest(interactiveSel + ', label');
  out.lookalikes = textEls.filter((el) => !isInteractive(el)).filter((el) => {
    const s = getComputedStyle(el); return s.textDecorationLine.includes('underline') || linkColours.has(s.color);
  }).map((el) => `${desc(el)} (${getComputedStyle(el).textDecorationLine.includes('underline') ? 'underlined' : 'link colour'})`);

  // copy checks on control text
  const controlText = (el) => (el.innerText || el.value || el.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ');
  out.vague = interactive.filter((el) => /^(click here|here|read more|learn more|more|submit|ok|go|yes|no)$/i.test(controlText(el))).map(desc);
  const titleCase = (t) => { const w = t.split(/\s+/).filter((x) => /^[A-Za-z]/.test(x) && x.length > 3); return w.length >= 2 && w.every((x) => /^[A-Z][a-z]/.test(x)); };
  const caseEls = [...document.querySelectorAll('h1, h2, h3, h4, h5, h6, button, label, [role=button], th, legend, nav a')].filter(visible);
  out.textCase = caseEls.filter((el) => {
    const s = getComputedStyle(el); const t = controlText(el);
    return s.textTransform === 'capitalize' || (s.textTransform === 'uppercase' && t.split(/\s+/).length > 2) || titleCase(t) || (t === t.toUpperCase() && /[A-Z].*\s.*[A-Z]/.test(t) && t.split(/\s+/).length > 2);
  }).map((el) => `${desc(el)} (${getComputedStyle(el).textTransform !== 'none' ? 'text-transform ' + getComputedStyle(el).textTransform : 'Title Case or ALL CAPS'})`);

  // clipped text
  out.clipped = all.filter((el) => {
    const s = getComputedStyle(el); const clips = ['hidden', 'clip'].includes(s.overflowX) || ['hidden', 'clip'].includes(s.overflowY) || s.textOverflow === 'ellipsis' || s.webkitLineClamp !== 'none';
    return clips && el.innerText?.trim() && (el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1);
  }).map(desc);

  // horizontal overflow: the page scrolls sideways, or an element pokes past the viewport
  out.pageOverflow = document.documentElement.scrollWidth - window.innerWidth;
  out.wideEls = all.filter((el) => el.getBoundingClientRect().right > window.innerWidth + 1 && !(el.parentElement && el.parentElement.getBoundingClientRect().right > window.innerWidth + 1))
    .map((el) => `${desc(el)} right edge at ${Math.round(el.getBoundingClientRect().right)}px`);

  // spacing inventory
  const spacing = {};
  for (const el of all) {
    const s = getComputedStyle(el);
    for (const p of ['marginTop', 'marginBottom', 'marginLeft', 'marginRight', 'paddingTop', 'paddingBottom', 'paddingLeft', 'paddingRight', 'rowGap', 'columnGap']) {
      const v = parseFloat(s[p]); if (v > 0) { const k = Math.round(v); spacing[k] = (spacing[k] || 0) + 1; }
    }
  }
  out.spacing = spacing;
  out.offScaleSpacing = space ? Object.keys(spacing).map(Number).filter((v) => !space.includes(v)) : null;
  return out;
}, { primarySel, scale, space });

const top = (obj, n = 12) => Object.entries(obj).sort((a, b) => b[1] - a[1]).slice(0, n).map(([k, v]) => `${k} ×${v}`).join(', ');
add('ui-checks:font-sizes', dom.offScaleSizes?.length ? 'FAIL' : 'INFO', `${Object.keys(dom.fontSizes).length} distinct font sizes: ${top(dom.fontSizes)}${dom.offScaleSizes ? `; off the given scale: ${dom.offScaleSizes.join(', ') || 'none'}` : ''}`);
const weights = Object.keys(dom.fontWeights);
add('ui-checks:font-weights', weights.length > 2 || dom.smallExtremeWeights.length ? 'FAIL' : 'PASS', `${weights.length} distinct weights (rule: 2): ${top(dom.fontWeights)}${dom.smallExtremeWeights.length ? `; ${dom.smallExtremeWeights.length} small texts below 400 or above 700` : ''}`, dom.smallExtremeWeights);
const families = Object.keys(dom.fontFamilies);
add('ui-checks:font-families', families.length > 2 ? 'FAIL' : 'INFO', `${families.length} font families: ${top(dom.fontFamilies)}`);
add('ui-checks:body-font-size', dom.longTextCount === 0 ? 'INFO' : dom.bodyTooSmall.length ? 'FAIL' : 'PASS', dom.longTextCount === 0 ? 'no long body text (200+ characters) on this page' : `${dom.bodyTooSmall.length} of ${dom.longTextCount} long text blocks under 18px`, dom.bodyTooSmall);
add('ui-checks:body-line-height', dom.longTextCount === 0 ? 'INFO' : dom.bodyTightLines.length ? 'FAIL' : 'PASS', dom.longTextCount === 0 ? 'no long body text' : `${dom.bodyTightLines.length} of ${dom.longTextCount} long text blocks with line height under 1.5`, dom.bodyTightLines);
add('ui-checks:heading-line-height', dom.headingLoose.length ? 'FAIL' : dom.bodyLhMin ? 'PASS' : 'INFO', dom.bodyLhMin ? `${dom.headingLoose.length} headings with a line-height ratio at or above the body's` : 'no long body text to compare with', dom.headingLoose);
const badLines = dom.lineLengths.filter((x) => x.cpl > 80 || x.cpl < 40);
add('ui-checks:line-length', dom.lineLengths.length === 0 ? 'INFO' : badLines.length ? 'FAIL' : 'PASS', dom.lineLengths.length === 0 ? 'no text blocks of 3+ lines' : `${badLines.length} of ${dom.lineLengths.length} multi-line blocks outside 40–80 characters per line (estimated)`, badLines.map((x) => `${x.el}: ~${x.cpl} chars/line`));
add('ui-checks:text-align', dom.alignedText.length ? 'FAIL' : 'PASS', `${dom.alignedText.length} long text blocks centred or justified`, dom.alignedText);
add('ui-checks:no-pure-black-text', dom.pureBlack.length ? 'FAIL' : 'PASS', `${dom.pureBlack.length} text elements in pure black`, dom.pureBlack);
add('ui-checks:target-size-48', dom.smallTargets.length ? 'FAIL' : 'PASS', `${dom.smallTargets.length} of ${dom.interactiveCount} interactive elements smaller than 48×48px (links inside running text excluded)`, dom.smallTargets);
add('ui-checks:button-gap-8', dom.tightButtons.length ? 'FAIL' : 'PASS', `${dom.tightButtons.length} adjacent button pairs closer than 8px`, dom.tightButtons);
add('ui-checks:primary-button-count', dom.primaries.length > 1 ? 'FAIL' : 'PASS', `${dom.primaries.length} primary buttons on the page${dom.primaryHeuristic ? ' (heuristic: filled, saturated buttons; pass --primary to be exact; judge per view)' : ''}`, dom.primaries);
add('ui-checks:disabled-buttons', dom.disabled.length ? 'FAIL' : 'PASS', `${dom.disabled.length} disabled buttons visible on load`, dom.disabled);
const weakButtons = dom.buttonShape.filter((b) => b.kind !== 'none' && b.best < 3);
add('ui-checks:button-shape-contrast-3', weakButtons.length ? 'FAIL' : 'PASS', `${weakButtons.length} of ${dom.buttonShape.filter((b) => b.kind !== 'none').length} filled or bordered buttons whose shape is under 3:1 against the background; ${dom.buttonShape.filter((b) => b.kind === 'none').length} have no shape (text-style)`, weakButtons.map((b) => `${b.el}: ${b.best}:1 (${b.kind})`));
const weakFields = dom.fieldBorders.filter((f) => f.best < 3);
add('ui-checks:field-border-contrast-3', dom.fieldBorders.length === 0 ? 'INFO' : weakFields.length ? 'FAIL' : 'PASS', dom.fieldBorders.length === 0 ? 'no form fields' : `${weakFields.length} of ${dom.fieldBorders.length} fields whose border or fill is under 3:1`, weakFields.map((f) => `${f.el}: ${f.best}:1`));
const weakPh = dom.placeholders.filter((p) => p.ratio !== null && p.ratio < 4.5);
add('ui-checks:placeholder-contrast-45', dom.placeholders.length === 0 ? 'INFO' : weakPh.length ? 'FAIL' : 'PASS', dom.placeholders.length === 0 ? 'no placeholders' : `${weakPh.length} of ${dom.placeholders.length} placeholders under 4.5:1`, weakPh.map((p) => `${p.el}: ${p.ratio}:1`));
add('ui-checks:select-option-count', dom.smallSelects.length ? 'INFO' : 'PASS', `${dom.smallSelects.length} dropdowns with 10 or fewer options (consider radio buttons)`, dom.smallSelects.map((s) => `${s.el}: ${s.options} options`));
const reqIssues = dom.required.filter((f) => (f.req && !f.markedRequired) || (!f.req && f.markedRequired) || (!f.req && !f.markedOptional));
add('ui-checks:required-marking', dom.required.length === 0 ? 'INFO' : reqIssues.length ? 'FAIL' : 'PASS', dom.required.length === 0 ? 'no form fields' : `${reqIssues.length} of ${dom.required.length} fields where visible and programmatic required/optional marking disagree or are missing`, reqIssues.map((f) => `${f.el}: required=${f.req}, label says required=${f.markedRequired}, optional=${f.markedOptional}`));
add('ui-checks:link-lookalikes', dom.lookalikes.length ? 'FAIL' : 'PASS', `${dom.lookalikes.length} non-interactive texts underlined or in the link colour`, dom.lookalikes);
add('ui-checks:vague-labels', dom.vague.length ? 'FAIL' : 'PASS', `${dom.vague.length} links or buttons with labels that mean nothing out of context`, dom.vague);
// Title Case detection can't tell proper nouns from habit, so this is a lead for a person, never a FAIL.
add('ui-checks:text-case', dom.textCase.length ? 'INFO' : 'PASS', `${dom.textCase.length} headings, buttons or labels that may be Title Case, ALL CAPS, or text-transformed (proper nouns are fine; judge each)`, dom.textCase);
add('ui-checks:clipped-text', dom.clipped.length ? 'FAIL' : 'PASS', `${dom.clipped.length} elements clipping their text (rerun with long fixture data to test breakage)`, dom.clipped);
add('ui-checks:horizontal-overflow', dom.pageOverflow > 0 || dom.wideEls.length ? 'FAIL' : 'PASS', `page is ${Math.max(0, dom.pageOverflow)}px wider than the ${width}px viewport; ${dom.wideEls.length} elements extend past its right edge`, dom.wideEls);
add('ui-checks:spacing-values', dom.offScaleSpacing?.length ? 'FAIL' : 'INFO', `${Object.keys(dom.spacing).length} distinct spacing values: ${top(dom.spacing, 16)}${dom.offScaleSpacing ? `; off the given scale: ${dom.offScaleSpacing.join(', ') || 'none'}` : ''}`);

// ---------- 3. keyboard: tab order and visible focus ----------
const focusLog = [];
await page.evaluate(() => { document.activeElement?.blur(); window.scrollTo(0, 0); });
for (let i = 0; i < tabs; i++) {
  await page.keyboard.press('Tab');
  const f = await page.evaluate(() => {
    const el = document.activeElement;
    if (!el || el === document.body) return null;
    const s = getComputedStyle(el);
    const focused = { outline: `${s.outlineStyle} ${s.outlineWidth}`, shadow: s.boxShadow, border: s.borderTopColor, bg: s.backgroundColor, deco: s.textDecorationLine };
    el.blur();
    const s2 = getComputedStyle(el);
    const plain = { outline: `${s2.outlineStyle} ${s2.outlineWidth}`, shadow: s2.boxShadow, border: s2.borderTopColor, bg: s2.backgroundColor, deco: s2.textDecorationLine };
    el.focus({ focusVisible: true });
    const visibleRing = (focused.outline !== plain.outline && !focused.outline.startsWith('none')) || focused.shadow !== plain.shadow || focused.border !== plain.border || focused.bg !== plain.bg || focused.deco !== plain.deco;
    const txt = (el.innerText || el.value || el.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 30);
    return { el: `${el.tagName.toLowerCase()}${txt ? ` "${txt}"` : ''}`, visibleRing };
  });
  if (!f) break;
  if (focusLog.length && focusLog[0].el === f.el && i > 2) break; // wrapped around
  focusLog.push(f);
}
const noRing = focusLog.filter((f) => !f.visibleRing);
add('ui-checks:keyboard-focus', noRing.length ? 'FAIL' : focusLog.length ? 'PASS' : 'INFO', `${focusLog.length} Tab stops recorded; ${noRing.length} with no visible focus change. Tab order (judge against the visual order): ${focusLog.map((f) => f.el).join(' → ')}`, noRing.map((f) => f.el));

// ---------- 4. screenshots for the judgment pass ----------
await page.screenshot({ path: join(outDir, 'page.png'), fullPage: true });
await page.addStyleTag({ content: 'html { filter: blur(6px) !important; }' });
await page.screenshot({ path: join(outDir, 'squint.png'), fullPage: true });
await page.addStyleTag({ content: 'html { filter: grayscale(1) !important; }' });
await page.screenshot({ path: join(outDir, 'greyscale.png'), fullPage: true });
add('ui-checks:squint', 'INFO', `blurred screenshot for the hierarchy check: ${join(outDir, 'squint.png')}`);
add('ui-checks:greyscale', 'INFO', `greyscale screenshot for the colour-alone check: ${join(outDir, 'greyscale.png')}`);
await browser.close();

// ---------- report ----------
const order = { FAIL: 0, INFO: 1, PASS: 2 };
results.sort((a, b) => order[a.status] - order[b.status]);
writeFileSync(join(outDir, 'report.json'), JSON.stringify({ url, viewport: { width, height }, date: new Date().toISOString(), results }, null, 2));
const md = [`# ui-checks: ${url}`, '', `Viewport ${width}×${height}. ${results.filter((r) => r.status === 'FAIL').length} FAIL, ${results.filter((r) => r.status === 'INFO').length} INFO, ${results.filter((r) => r.status === 'PASS').length} PASS.`, '',
  ...results.map((r) => [`- **${r.status}** \`${r.id}\`: ${r.summary}`, ...r.examples.map((e) => `  - ${e}`), ...(r.count > r.examples.length ? [`  - …and ${r.count - r.examples.length} more`] : [])].join('\n'))].join('\n');
writeFileSync(join(outDir, 'report.md'), md + '\n');
console.log(md);
