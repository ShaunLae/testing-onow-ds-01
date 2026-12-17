// Figma exports every numeric token with $type "number" — spacing, radius,
// width, font size, line height, AND font weight all look identical to
// Style Dictionary. There's no $type "dimension" to filter on, so we can't
// tell CSS "add px here" by type alone. We tell dimensions apart from
// weight by path instead: anything under a "weight" key stays a bare
// number (CSS wants font-weight: 500, not 500px); everything else numeric
// gets px.
module.exports = {
  name: 'size/figma-px',
  type: 'value',
  filter: (token) => token.$type === 'number' && !token.path.includes('weight'),
  transform: (token) => `${token.$value}px`,
};
