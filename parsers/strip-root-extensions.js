// Style Dictionary checks for collisions while merging source files
// together, BEFORE any preprocessor runs. Every one of our Figma exports
// has a root-level "$extensions" (just file metadata, e.g. the mode name:
// "English" vs "Light") — merging two files that both define that same
// top-level key, with different values, is reported as a collision.
// A parser runs at read time, earlier than a preprocessor, so stripping
// the key here means the merge step never even sees it.
module.exports = {
  name: 'strip-root-extensions',
  pattern: /\.tokens\.json$/,
  parser: ({ contents }) => {
    const tokens = JSON.parse(contents);
    delete tokens.$extensions;
    return tokens;
  },
};
