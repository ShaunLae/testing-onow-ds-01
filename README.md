# tds-testing-01

The TDS design system for React apps:

- **Design tokens** from the TDS Foundation UI Kits Figma file, built with Style Dictionary into CSS variables and JS/TS constants.
- **React components** from the TDS UI Kit Figma file: Button, Icon Container, Circular Progress. They use only the tokens, and their props match the Figma component properties.

Status: testing (version 0.x).

## For developers

### 1. Install

The package lives in a private GitHub repository. Once you have been invited to it, run in your React project:

```bash
npm install github:ThutaZaw2603/testing-onow-ds-01
```

To get a newer version later, run the same command again.

### 2. Set up once, at the app root

```js
import 'tds-testing-01/tokens.css';          // tokens as CSS variables
import 'tds-testing-01/tokens-lang-my.css';  // Burmese fonts under :lang(my)
import 'tds-testing-01/fonts.css';           // Inter 3.19, the version Figma uses
import 'tds-testing-01/style.css';           // component styles
```

Don't load Inter from Google Fonts: it serves Inter 4, which draws text slightly narrower than the Figma designs.

### 3. Use

```jsx
import { Button } from 'tds-testing-01';

<Button type="filled" color="brand" onClick={save}>Save</Button>
<Button type="outlined" startIcon>Add item</Button>
<Button iconOnly>Add</Button>
<Button state="loading">Saving</Button>
```

All props and allowed values: `src/index.d.ts` (your editor shows them as you type). Every component is also shown in the team's Storybook.

Tokens in JS (only for things like charts):

```js
import { colorTextDefault, spacing16 } from 'tds-testing-01/tokens';
```

### Claude Code

Add this line to your project's `CLAUDE.md` so Claude uses the components and tokens correctly:

```
@node_modules/tds-testing-01/CLAUDE.md
```

## For the design team

### Update tokens

1. Change variables in Figma.
2. Export `core` and `sys` (right-click the collection, Export modes) and replace the files in `tokens/core/` and `tokens/sys/`.
3. Run `npm run build`.

### Update components

1. Change the component in `src/components/` (check it in Storybook: `npm run storybook`).
2. Run `npm run build`.

### Release a new version

1. Bump the version: `npm version patch` (a fix), `npm version minor` (something new) or `npm version major` (something renamed or removed). This also makes a git commit.
2. Push to GitHub. Developers run the install command again.

## Folders

- `tokens/`: Figma exports (source of truth, do not hand-edit)
- `build.js`, `parsers/`, `preprocessors/`, `transforms/`: the Style Dictionary recipe for the tokens
- `build/`: built tokens (committed so GitHub installs work)
- `src/`: React components, their stories, `index.js` (what the package exports) and `index.d.ts` (prop types)
- `vite.lib.config.mjs`: the recipe that bakes `src/` into `dist/`
- `dist/`: built components (committed so GitHub installs work)
- `.storybook/`, `stories/`: Storybook docs for tokens and components
