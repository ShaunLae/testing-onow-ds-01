const StyleDictionary = require('style-dictionary').default;

const stripRootExtensions = require('./parsers/strip-root-extensions.js');
const rebuildAliases = require('./preprocessors/rebuild-aliases.js');
const colorToCss = require('./transforms/color-to-css.js');
const numberToPx = require('./transforms/number-to-px.js');
const storybookTokensFormat = require('./transforms/storybook-tokens-format.js');

StyleDictionary.registerParser(stripRootExtensions);
StyleDictionary.registerFormat(storybookTokensFormat);

StyleDictionary.registerPreprocessor({
  name: 'figma-rebuild-aliases',
  preprocessor: rebuildAliases,
});

StyleDictionary.registerTransform(colorToCss);
StyleDictionary.registerTransform(numberToPx);

// No transformGroup on purpose: Style Dictionary concatenates a
// transformGroup's transforms BEFORE any custom "transforms" list, so the
// built-in "color/css" would run first and bake in the raw unrounded alpha
// before our own color transform ever saw it. Listing every transform
// explicitly (borrowed from the "css" group, minus "size/rem"/"color/css",
// plus our two) keeps us in control of order. Both builds below share this
// exact list so the generated variable names (e.g. --font-family-heading)
// match between the main file and the Burmese override file.
const cssTransforms = [
  'attribute/cti',
  'name/kebab',
  'time/seconds',
  'html/icon',
  'size/figma-px',
  'color/figma-object',
  'asset/url',
  'fontFamily/css',
  'cubicBezier/css',
  'strokeStyle/css/shorthand',
  'border/css/shorthand',
  'typography/css/shorthand',
  'transition/css/shorthand',
  'shadow/css/shorthand',
];

// JS/TS consumers want raw values, not CSS syntax — a React component
// reading a spacing token wants the number 16, not the string "16px" (it
// adds "px" itself, or the value feeds a calculation). So this list skips
// "size/figma-px" entirely and uses "name/camel" instead of "name/kebab"
// (colorTextDefault, not --color-text-default) to match normal JS naming.
const jsTransforms = [
  'attribute/cti',
  'name/camel',
  'time/seconds',
  'html/icon',
  'color/figma-object',
  'asset/url',
  'fontFamily/css',
  'cubicBezier/css',
  'strokeStyle/css/shorthand',
  'border/css/shorthand',
  'typography/css/shorthand',
  'transition/css/shorthand',
  'shadow/css/shorthand',
];

const sd = new StyleDictionary({
  source: ['tokens/core/English.tokens.json', 'tokens/sys/Light.tokens.json'],
  parsers: ['strip-root-extensions'],
  preprocessors: ['figma-rebuild-aliases'],
  platforms: {
    css: {
      transforms: cssTransforms,
      buildPath: 'build/css/',
      files: [{ destination: 'tokens.css', format: 'css/variables', options: { outputReferences: true } }],
    },
    js: {
      transforms: jsTransforms,
      buildPath: 'build/js/',
      files: [{ destination: 'tokens.mjs', format: 'javascript/es6' }],
    },
    ts: {
      transforms: jsTransforms,
      buildPath: 'build/js/',
      files: [{ destination: 'tokens.d.mts', format: 'typescript/es6-declarations' }],
    },
    // Separate build purely for the storybook-design-token addon's scanner
    // (see transforms/storybook-tokens-format.js) — not a consumer-facing
    // output, so it lives outside build/css and build/js on purpose.
    storybook: {
      transforms: cssTransforms,
      buildPath: '.storybook/design-tokens/',
      files: [{ destination: 'tokens.css', format: 'css/storybook-tokens' }],
    },
  },
});

// Burmese core differs from English core in exactly one place: the 4
// font/family/* values (Inter -> Noto Sans Myanmar). Everything else is
// identical. So instead of building a whole second token set, we build
// ONLY those 4 tokens from the Burmese file and wrap them in a :lang(my)
// selector instead of :root — a small override block, not a duplicate file.
const burmeseFontFamilyFilter = (token) => token.path[0] === 'font' && token.path[1] === 'family';

const sdBurmese = new StyleDictionary({
  source: ['tokens/core/Burmese.tokens.json'],
  parsers: ['strip-root-extensions'],
  platforms: {
    css: {
      transforms: cssTransforms,
      buildPath: 'build/css/',
      files: [
        {
          destination: 'tokens.lang-my.css',
          format: 'css/variables',
          filter: burmeseFontFamilyFilter,
          options: { selector: ':lang(my)' },
        },
      ],
    },
    // JS has no CSS cascade to fall back on — without this, a JS consumer
    // (e.g. setting fontFamily in a React Native style object) would have
    // no way to get the Burmese font at all. Same export names as the
    // English build (fontFamilyHeading, etc.); the caller imports from
    // whichever file matches the current locale.
    js: {
      transforms: jsTransforms,
      buildPath: 'build/js/',
      files: [{ destination: 'tokens.lang-my.mjs', format: 'javascript/es6', filter: burmeseFontFamilyFilter }],
    },
    ts: {
      transforms: jsTransforms,
      buildPath: 'build/js/',
      files: [
        { destination: 'tokens.lang-my.d.mts', format: 'typescript/es6-declarations', filter: burmeseFontFamilyFilter },
      ],
    },
  },
});

async function build() {
  await sd.buildAllPlatforms();
  await sdBurmese.buildAllPlatforms();
}

build();
