// storybook-design-token scans files matching this glob for @tokens/@presenter
// comments — restricted to our generated file (see build.js's "storybook"
// platform) so it doesn't also pick up build/css/tokens.css, node_modules,
// or anything else in the repo that happens to be a .css file.
process.env.DESIGN_TOKEN_GLOB = '.storybook/design-tokens/**/*.css';

/** @type { import('@storybook/react-vite').StorybookConfig } */
const config = {
  "stories": [
    "../stories/**/*.mdx",
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],
  "addons": [
    "@storybook/addon-a11y",
    "@storybook/addon-docs",
    "storybook-design-token"
  ],
  "framework": "@storybook/react-vite"
};
module.exports = config;