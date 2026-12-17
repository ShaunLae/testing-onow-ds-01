// Figma's color $value is an object: { colorSpace, components, alpha, hex }.
// CSS needs a plain string. We trust Figma's own "hex" field for the RGB part
// (skips float precision issues in "components") and only compute rgba()
// when alpha isn't fully opaque. Alpha itself gets rounded to 2 decimals,
// since Figma exports values like 0.47999998927116394 instead of 0.48.
function formatColor(value) {
  if (!value || typeof value !== 'object' || !('hex' in value)) return value;

  const alpha = Math.round(value.alpha * 100) / 100;
  if (alpha >= 1) return value.hex;

  const r = parseInt(value.hex.slice(1, 3), 16);
  const g = parseInt(value.hex.slice(3, 5), 16);
  const b = parseInt(value.hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

module.exports = {
  name: 'color/figma-object',
  type: 'value',
  filter: (token) => token.$type === 'color',
  transform: (token) => formatColor(token.$value),
};
