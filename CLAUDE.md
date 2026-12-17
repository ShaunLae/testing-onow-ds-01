# TDS design system: rules for building UI

This project uses the `tds-testing-01` package: the TDS design tokens and the TDS React components. Both come from the TDS Figma files. Follow these rules whenever you write or change UI code.

## The two rules

1. **Use a TDS component when one exists.** Never build your own version of a component the package already has (see "Components" below).
2. **Never hardcode a design value.** No hex colors, `rgb()`, pixel sizes, font names or font weights typed by hand. Every color, space, radius, border, font size, line height, weight and shadow color must come from a token. If no token fits, stop and ask the developer; do not invent a value or a new token.

## Setup (once, at the app root)

```js
import 'tds-testing-01/tokens.css';          // all tokens as CSS variables on :root
import 'tds-testing-01/tokens-lang-my.css';  // Burmese font override under :lang(my)
import 'tds-testing-01/fonts.css';           // Inter 3.19, the version Figma uses
import 'tds-testing-01/style.css';           // styles for the TDS components
```

Do not load Inter from Google Fonts: it serves Inter 4, whose text is narrower than the Figma designs. `fonts.css` loads the matching version.

## Components

```jsx
import { Button, IconContainer, CircularProgress } from 'tds-testing-01';
```

Prop names and values match the components in Figma. The full list of props and allowed values is in `node_modules/tds-testing-01/src/index.d.ts`.

- **Button**: `type` (filled, outlined, standard, text), `color` (brand, neutral, danger, success), `size` (M, S), `state` (enabled, loading), `disabled`, `iconOnly`, `startIcon`, `endIcon`, `icon` (SVG URL to swap the icon).
  - `type` is the Figma style. For the HTML button type use `htmlType` (e.g. `htmlType="submit"`).
  - Icon-only buttons need text as children; it becomes the accessible name: `<Button iconOnly>Add</Button>`.
  - `<Button type="filled" color="brand" onClick={save}>Save</Button>`
- **IconContainer**: holds one single-colour icon. `size` (12, 16, 24, 32), `type` (standard, outlined), `shape` (rounded, circle), `icon` (SVG URL).
- **CircularProgress**: a progress ring. `value` (20, 30, 40, 50, 60, 75, 85, 100), `size` (16, 32), `label` (what screen readers announce).

The `state` values hovered, focused and pressed only exist to show those looks in docs. Real buttons react to the mouse and keyboard on their own; do not set them in app code.

If a design needs a component that is not in this list, build it from tokens, and tell the developer so the design team can add it to the package.

## Tokens in JS / TS

Only when a value is needed in code, e.g. a chart or canvas:

```js
import { colorTextDefault, spacing16 } from 'tds-testing-01/tokens';
import { fontFamilyBody } from 'tds-testing-01/tokens/lang-my'; // Burmese fonts
```

JS spacing and size values are plain numbers (16), CSS values already have px (16px).

## Which tokens to use

There are two layers. Prefer the semantic layer.

1. **Semantic (`sys`): use these first.** They describe purpose, not appearance.
   - Text color: `--color-text-*` (e.g. `--color-text-default`, `--color-text-subtle`, `--color-text-inverse`, `--color-text-danger-default`)
   - Background: `--color-bg-*` (includes states: `-enabled`, `-hovered`, `-focused`, `-disabled`, `-selected`)
   - Icon color: `--color-icon-*`
   - Border/outline color: `--color-outline-*`
   - Type: `--typography-size-*`, `--typography-line-height-*`, `--typography-weight-*` with roles such as `heading1`…`heading6`, `body1`…`body5`, `label`, `caption1`, `caption2`, `button-sm`, `button-md`
   - Shadow color: `--elevation-shadow-level1`…`level4`, `level4-soft`
   - Every semantic token has a description comment in `tokens.css`; read it to pick the right one.
2. **Primitives (`core`): limited use.**
   - **Never use `--palette-*` colors directly in components.** Use the semantic color for that purpose instead.
   - Spacing, radius and border width have no semantic layer yet, so use the core tokens directly: `--spacing-*` (0, 2, 4, 8, 12, 16, 24, 32, 48, 64, negative-4, negative-8), `--border-radius-*`, `--border-width-*`.
   - Font family: use `--font-family-heading`, `--font-family-body`, `--font-family-caption`, `--font-family-label`. Never write "Inter" or "Noto Sans Myanmar".

## Language (English / Burmese)

Fonts switch automatically: set `<html lang="my">` for Burmese and `lang="en"` for English. Components must not check the language themselves; always use `var(--font-family-*)`.

## Do not

- Do not edit anything inside `node_modules/tds-testing-01`. Changes are made in Figma by the design team and released as a new version.
- Do not restyle TDS components to look different from Figma (no overriding their colors, sizes or spacing). If a design differs, ask the developer.
- Do not copy token values into your own constants or theme files; reference the token.
- Do not add a dark mode or mobile sizes on your own. They are not in the design system yet.

## Versions

The package is in testing (0.x). Until 1.0.0, any new version may change things; read the release note before updating.
