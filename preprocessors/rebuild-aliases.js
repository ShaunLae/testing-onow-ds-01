// Figma's native Variables export resolves every alias to its literal value.
// The only trace of "this came from another variable" is left behind in
// $extensions["com.figma.aliasData"]. This preprocessor walks the token
// tree and, for any token that has that alias data, replaces its resolved
// $value with a Style Dictionary reference string, e.g. "{palette.neutral.0}".
//
// Note: core and sys are separate Figma collections, but once their files
// land in Style Dictionary's "source" list, they're merged into ONE flat
// tree with no "core"/"sys" wrapper around them — so the reference must be
// just the path inside that tree ("palette.neutral.0"), not prefixed with
// the collection name.
function rebuildAliases(tokens) {
  function walk(node) {
    if (!node || typeof node !== 'object') return;

    const aliasData = node.$extensions && node.$extensions['com.figma.aliasData'];
    if ('$value' in node && aliasData) {
      const path = aliasData.targetVariableName.split('/').join('.'); // "palette/neutral/0" -> "palette.neutral.0"
      node.$value = `{${path}}`;
      return;
    }

    for (const key of Object.keys(node)) {
      if (key === '$extensions') continue;
      walk(node[key]);
    }
  }

  walk(tokens);
  return tokens;
}

module.exports = rebuildAliases;
