#!/usr/bin/env node
// contrast: WCAG 2 ratio and APCA Lc for every foreground token on every background token.
// The `contrast` check in the rule catalog (rules/COL.md PUI-COL-05 to -09, -21, -28, -30, -37 to -41).
//
//   node contrast.mjs path/to/tokens.css [--json]
//
// Reads custom properties from `:root { }` (light) and from any block inside
// `@media (prefers-color-scheme: dark)` or a `[data-theme="dark"]` selector (dark).
// Backgrounds: --color-bg-*. Foregrounds: --color-text-*, --color-stroke-*, --color-brand*,
// --color-error, --color-warning, --color-success. --color-fill is checked as a background too
// (content sits on it), composited over the base background.
// Transparent colours are composited over the background before measuring.
// Pass/fail uses WCAG 2 (text 4.5:1, strokes 3:1, weak stroke and fill no minimum); APCA Lc is
// reported beside it against the book's tiers, since WCAG 2 is the conformance bar (PUI-COL-10).
// Needs apca-w3, resolved from the current directory: npm install --save-dev apca-w3

import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';

const file = process.argv[2];
if (!file) { console.error('usage: node contrast.mjs <tokens.css> [--json]'); process.exit(2); }
let APCAcontrast, sRGBtoY;
try {
  ({ APCAcontrast, sRGBtoY } = createRequire(join(process.cwd(), 'noop.js'))('apca-w3'));
} catch {
  console.error('apca-w3 not found from this directory: npm install --save-dev apca-w3'); process.exit(2);
}

const css = readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const props = (body) => Object.fromEntries([...body.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]));
const block = (re) => { const m = css.match(re); return m ? props(m[1]) : null; };
const light = block(/:root\s*\{([^}]*)\}/);
const darkMedia = css.match(/@media\s*\(prefers-color-scheme:\s*dark\)\s*\{[^{]*\{([^}]*)\}/);
const darkAttr = css.match(/\[data-theme=["']?dark["']?\][^{]*\{([^}]*)\}/);
const modes = { light };
if (darkMedia || darkAttr) modes.dark = { ...light, ...props((darkMedia || darkAttr)[1]) };

const resolve = (vars, v, depth = 0) => {
  const m = v.match(/^var\((--[\w-]+)\)$/);
  return m && depth < 10 ? resolve(vars, vars[m[1]] ?? '', depth + 1) : v;
};
const parse = (v) => {
  v = v.trim();
  let m = v.match(/^#([0-9a-f]{3,8})$/i);
  if (m) {
    let h = m[1]; if (h.length <= 4) h = [...h].map((c) => c + c).join('');
    return { r: parseInt(h.slice(0, 2), 16), g: parseInt(h.slice(2, 4), 16), b: parseInt(h.slice(4, 6), 16), a: h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1 };
  }
  m = v.match(/^rgba?\(([^)]+)\)$/i);
  if (m) {
    const p = m[1].split(/[\s,/]+/).filter(Boolean);
    const n = (x, max) => (x.endsWith('%') ? (parseFloat(x) / 100) * max : parseFloat(x));
    return { r: n(p[0], 255), g: n(p[1], 255), b: n(p[2], 255), a: p[3] !== undefined ? n(p[3], 1) : 1 };
  }
  if (/^white$/i.test(v)) return { r: 255, g: 255, b: 255, a: 1 };
  if (/^black$/i.test(v)) return { r: 0, g: 0, b: 0, a: 1 };
  return null;
};
const over = (fg, bg) => ({ r: fg.r * fg.a + bg.r * (1 - fg.a), g: fg.g * fg.a + bg.g * (1 - fg.a), b: fg.b * fg.a + bg.b * (1 - fg.a), a: 1 });
const lum = ({ r, g, b }) => { const f = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
const wcag = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const apca = (fg, bg) => APCAcontrast(sRGBtoY([fg.r, fg.g, fg.b].map(Math.round)), sRGBtoY([bg.r, bg.g, bg.b].map(Math.round)));
const hex = ({ r, g, b }) => '#' + [r, g, b].map((x) => Math.round(x).toString(16).padStart(2, '0')).join('');

const fgRe = /^--color-(text-[\w-]+|stroke-[\w-]+|brand[\w-]*|error|warning|success)$/;
const need = (name) => (/stroke-weak|brand-stroke-weak|brand-fill/.test(name) ? 0 : /stroke/.test(name) ? 3 : 4.5);
const apcaTier = (lc) => (lc >= 90 ? 'body preferred (90)' : lc >= 75 ? 'body min (75)' : lc >= 60 ? 'other text (60)' : lc >= 45 ? 'large text / UI (45)' : lc >= 30 ? 'placeholder/disabled only (30)' : lc >= 15 ? 'non-text only (15)' : 'below every tier');

const rows = [];
for (const [mode, vars] of Object.entries(modes)) {
  const base = parse(resolve(vars, vars['--color-bg-base'] ?? '#ffffff'));
  const bgs = Object.keys(vars).filter((k) => /^--color-bg-/.test(k)).map((k) => [k, over(parse(resolve(vars, vars[k])), base)]);
  if (vars['--color-fill']) bgs.push(['--color-fill (on base)', over(parse(resolve(vars, vars['--color-fill'])), base)]);
  for (const [fgName, fgRaw] of Object.entries(vars).filter(([k]) => fgRe.test(k))) {
    const fg = parse(resolve(vars, fgRaw));
    if (!fg) { rows.push({ mode, fg: fgName, bg: '-', note: `can't parse "${fgRaw}"` }); continue; }
    for (const [bgName, bg] of bgs) {
      const shown = over(fg, bg); const ratio = wcag(shown, bg); const lc = Math.abs(apca(shown, bg)); const min = need(fgName);
      rows.push({ mode, fg: fgName, bg: bgName, shown: hex(shown), ratio: Math.round(ratio * 100) / 100, min, pass: min === 0 || ratio >= min, lc: Math.round(lc * 10) / 10, tier: apcaTier(lc) });
    }
  }
}

if (process.argv.includes('--json')) { console.log(JSON.stringify(rows, null, 2)); process.exit(rows.some((r) => r.pass === false) ? 1 : 0); }
console.log(`# Token contrast: ${file}\n`);
console.log('| Mode | Foreground | On | Shown as | WCAG ratio | Needs | Result | APCA Lc | APCA tier |');
console.log('|---|---|---|---|---|---|---|---|---|');
for (const r of rows) {
  if (r.note) { console.log(`| ${r.mode} | \`${r.fg}\` | | | | | ${r.note} | | |`); continue; }
  console.log(`| ${r.mode} | \`${r.fg}\` | \`${r.bg}\` | ${r.shown} | ${r.ratio}:1 | ${r.min ? r.min + ':1' : 'none'} | ${r.pass ? 'pass' : '**FAIL**'} | ${r.lc} | ${r.tier} |`);
}
const fails = rows.filter((r) => r.pass === false);
console.log(`\n${rows.length} pairs, ${fails.length} failing WCAG 2. APCA is reported for judgment, not pass/fail.`);
process.exit(fails.length ? 1 : 0);
