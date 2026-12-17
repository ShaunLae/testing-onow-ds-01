A grinding guide to Style Dictionary

# Turning Design Tokens Into Code

Design tokens are just beans — raw, unroasted values sitting in a JSON file. Style Dictionary is the grinder. This is the whole grind, step by step, from an empty `npm init` to four flavors of powder landing in `build/`.

**Beans** = design tokens **Grinder** = Style Dictionary **Recipe** = config.json **Powder** = platform output

[01 Setup](#setup) [02 The beans](#beans) [03 The recipe](#recipe) [04 Grind](#grind) [05 Powder](#flavors)

01

## Set up the kitchen

Build the necessary things — before any beans arrive.

A project needs a `package.json` and a copy of the grinder itself before it can turn anything into anything. Two commands, in order:

terminalsetup

```
# 1. build necessary things
npm init -y

# 2. bring the grinder home
npm install -D style-dictionary
```

☕

**Where you are now:** the grinder is on the counter, but the hopper is empty. No tokens exist yet — that's next.

02

## Get the beans into the kitchen

Design tokens start life in Figma, not in your repo.

Designers define color, spacing, type, and radius values as variables in Figma. A tokens plugin (e.g. *Tokens Studio*, or Figma's native Variables export) exports those variables as one flat JSON file — the beans, bagged and moved from the design file into your project's `tokens/` folder.

tokens/color.jsonexported from Figma

```
{
  "color": {
    "brand": { "value": "#A8742C" },
    "background": { "value": "#F6F1E7" },
    "ink": { "value": "#2E1F16" }
  },
  "size": {
    "spacing": {
      "sm": { "value": "8" },
      "md": { "value": "16" }
    }
  }
}
```

This is still just data — a bag of beans sitting in the kitchen. Nothing here is usable by an app yet. That's what the grinder is for.

03

## Write the recipe

One config file tells the grinder which powders to produce.

Style Dictionary needs a `config.json` at the project root. It names where the beans are (`source`) and lists one entry per `platform` — each with a **transform group** (how values get converted, e.g. hex → UIColor) and a **file** to write.

config.jsonthe recipe

```
{
  "source": ["tokens/**/*.json"],
  "platforms": {
    "android": {
      "transformGroup": "android",
      "buildPath": "build/token/android/",
      "files": [{ "destination": "colors.xml", "format": "android/colors" }]
    },
    "css": {
      "transformGroup": "css",
      "buildPath": "build/token/css/",
      "files": [{ "destination": "tokens.css", "format": "css/variables" }]
    },
    "ios": {
      "transformGroup": "ios-swift",
      "buildPath": "build/token/ios/",
      "files": [{ "destination": "DesignTokens.swift", "format": "ios-swift/class.swift", "className": "DesignTokens" }]
    },
    "js": {
      "transformGroup": "js",
      "buildPath": "build/token/js/",
      "files": [
        { "destination": "tokens.js", "format": "javascript/es6" },
        { "destination": "tokens.d.ts", "format": "typescript/es6-declarations" }
      ]
    }
  }
}
```

☕

One bag of beans, four **platforms** in the recipe — same tokens, four different grind settings. This is the whole reason the grinder exists: write the values once, output them everywhere they're needed.

04

## Press the grind button

One command reads the recipe and processes every platform.

Add a script to `package.json` so the command has a short name, then run it.

package.jsonscripts

```
{
  "scripts": {
    "build": "style-dictionary build"
  }
}
```

terminalgrind

```
npm run build

> style-dictionary build

css
✔︎ build/token/css/tokens.css

android
✔︎ build/token/android/colors.xml

ios
✔︎ build/token/ios/DesignTokens.swift

js
✔︎ build/token/js/tokens.js
✔︎ build/token/js/tokens.d.ts
```

05

## Different flavor powders

Same bean, four grinds — each milled for the machine that uses it.

The build folder now holds one native file per platform — four jars of powder, ground from the same beans, each sized for a different machine. Every one of them traces back to the single `"brand": "#A8742C"` token from step 02.

build/token

android

colors.xml

font_dimens.xml

css

tokens.css

ios

DesignTokens.swift

js

tokens.d.ts

tokens.js

css

`--color-brand: #A8742C;`

android · xml

`<color name="color_brand">#A8742C</color>`

ios · swift

`public static let colorBrand = #colorLiteral(...)`

js / ts

`export const ColorBrand = "#A8742C";`

☕

Change the bean once — edit `tokens/color.json` and re-run the grinder — and all four jars of powder update together. That's the entire point of the pipeline: design and code never drift apart.

## Cheatsheet

The analogy, translated back to real terms — and the commands worth keeping nearby.

| Coffee term | Real term | What it actually is |
| --- | --- | --- |
| Beans | Design tokens | Raw values (color, spacing, type, radius) as JSON, usually exported from Figma. |
| Grinder | Style Dictionary | The npm package (`style-dictionary`) that transforms token JSON into platform-native code. |
| Kitchen | Your repo | Where `tokens/` and `config.json` live once beans are imported. |
| Recipe | config.json | Declares the token source and one entry per output platform. |
| Grind button | `npm run build` | Runs `style-dictionary build`, reading the recipe and writing every platform's files. |
| Powder | Platform output | The generated files in `build/` — CSS variables, XML, Swift, JS/TS — one per platform in the recipe. |

$ npm init -y $ npm install -D style-dictionary $ npm run build $ npx style-dictionary build --verbose

Beans in, powder out — same source, every platform.