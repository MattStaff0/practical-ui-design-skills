// Keeps component CSS on the design tokens (rules/FUN.md PUI-FUN-12, COL.md PUI-COL-25,
// LAY.md PUI-LAY-19, TYPE.md PUI-TYPE-07 and -10). Raw values are allowed only in tokens.css.
// Verified with stylelint 17.16.0. Install: npm install --save-dev stylelint
//
// declaration-property-value-allowed-list matches the WHOLE value, so shorthand like
// `margin: 0 var(--space-m)` needs the 1–4 token pattern below.

const SPACE = String.raw`/^(?:(?:0|auto|var\(--space-[\w-]+\))(?:\s+|$)){1,4}$/`;

export default {
  rules: {
    'color-no-hex': true,
    'color-named': 'never',
    'declaration-property-value-allowed-list': {
      '/^(margin|padding)(-(top|right|bottom|left|block|inline)(-(start|end))?)?$/': [SPACE],
      '/^(gap|row-gap|column-gap)$/': [SPACE],
      'font-size': ['/^var\\(--font-size-[\\w-]+\\)$/', 'inherit'],
      'font-weight': ['/^var\\(--font-weight-[\\w-]+\\)$/', '400', '600', '700', 'inherit'],
      'border-radius': ['/^(0|var\\(--radius-[\\w-]+\\)|50%)$/'],
      'box-shadow': ['/^(none|var\\(--(shadow|focus-ring)[\\w-]*\\))$/'],
    },
  },
  overrides: [
    {
      files: ['**/tokens.css'],
      rules: {
        'color-no-hex': null,
        'color-named': null,
        'declaration-property-value-allowed-list': null,
      },
    },
  ],
};
