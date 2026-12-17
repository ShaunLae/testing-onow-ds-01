const { formattedVariables, fileHeader } = require('style-dictionary/utils');

// storybook-design-token (the addon that renders a visual token browser
// inside Storybook) finds tokens by scanning a CSS file for comments like:
//   /**
//    * @tokens <Category name>
//    * @presenter <Color|Spacing|FontFamily|...>
//    */
// placed right before a run of custom properties. Our real tokens.css has
// no such comments (it shouldn't — that file is for real apps to consume,
// not for this one addon), so this format produces a SEPARATE file, built
// from the exact same resolved+transformed token data, purely to feed the
// addon's scanner. Nothing here changes what ships to consumers.
const CATEGORIES = [
  { prefix: 'palette', name: 'Palette', presenter: 'Color' },
  { prefix: 'spacing', name: 'Spacing', presenter: 'Spacing' },
  { prefix: 'border.radius', name: 'Border radius', presenter: 'BorderRadius' },
  { prefix: 'border.width', name: 'Border width', presenter: 'Spacing' },
  { prefix: 'font.family', name: 'Font family', presenter: 'FontFamily' },
  { prefix: 'font.weight', name: 'Font weight', presenter: 'FontWeight' },
  { prefix: 'font.size', name: 'Font size', presenter: 'FontSize' },
  { prefix: 'font.lineHeight', name: 'Line height', presenter: 'LineHeight' },
  { prefix: 'color.text', name: 'Color / text', presenter: 'Color' },
  { prefix: 'color.icon', name: 'Color / icon', presenter: 'Color' },
  { prefix: 'color.bg', name: 'Color / background', presenter: 'Color' },
  { prefix: 'color.outline', name: 'Color / outline', presenter: 'Color' },
  { prefix: 'typography.size', name: 'Typography size', presenter: 'FontSize' },
  { prefix: 'typography.lineHeight', name: 'Typography line height', presenter: 'LineHeight' },
  { prefix: 'typography.weight', name: 'Typography weight', presenter: 'FontWeight' },
  { prefix: 'elevation.shadow', name: 'Elevation', presenter: 'Color' },
];

function categoryFor(token) {
  const path = token.path.join('.');
  return CATEGORIES.find((c) => path.startsWith(c.prefix));
}

module.exports = {
  name: 'css/storybook-tokens',
  format: async ({ dictionary, file, options }) => {
    const header = await fileHeader({ file, options });

    const groups = new Map();
    for (const token of dictionary.allTokens) {
      const category = categoryFor(token);
      if (!category) continue; // skip anything we haven't mapped on purpose
      if (!groups.has(category.name)) groups.set(category.name, { category, tokens: [] });
      groups.get(category.name).tokens.push(token);
    }

    const blocks = [...groups.values()].map(({ category, tokens }) => {
      const variables = formattedVariables({
        format: 'css',
        dictionary: { allTokens: tokens },
        formatting: { indentation: '  ' },
        usesDtcg: true, // our tokens keep the resolved value under $value, not .value
      });
      return `  /**\n   * @tokens ${category.name}\n   * @presenter ${category.presenter}\n   */\n${variables}`;
    });

    return `${header}:root {\n${blocks.join('\n\n')}\n}\n`;
  },
};
