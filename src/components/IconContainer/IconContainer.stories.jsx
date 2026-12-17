import { IconContainer } from './IconContainer.jsx';
import person from './icons/person-24.svg';
import create from './icons/create-16.svg';
import arrow from '../Button/icons/keyboard-arrow-right.svg';

const TYPES = ['standard', 'outlined'];
const SHAPES = ['rounded', 'circle'];
const SIZES = ['12', '16', '24', '32'];
// "add" is Figma's default icon; the others show the swap-icon slot.
const ICONS = { add: undefined, person, edit: create, arrow };

// Story layout only; these styles also use tokens.
const LABEL = {
  padding: 'var(--spacing-8) var(--spacing-16)',
  fontFamily: 'var(--font-family-label)',
  fontSize: 'var(--typography-size-label)',
  lineHeight: 'var(--typography-line-height-label)',
  fontWeight: 'var(--typography-weight-label)',
  color: 'var(--color-text-subtle)',
  textTransform: 'capitalize',
};
const CELL = { padding: 'var(--spacing-8) var(--spacing-16)', textAlign: 'center', verticalAlign: 'middle' };

export default {
  title: 'Components/Icon Container',
  component: IconContainer,
  tags: ['autodocs'],
  render: ({ icon, ...args }) => <IconContainer {...args} icon={ICONS[icon]} />,
  parameters: {
    docs: {
      description: {
        component:
          'Use this component to hold and present icons, ensuring they are properly aligned and spaced within the interface. ' +
          'Any single-colour icon can be swapped in. Built only from the design tokens, matching the Icon Container component ' +
          'in the TDS UI Kit Figma file.',
      },
    },
  },
  argTypes: {
    type: { control: 'inline-radio', options: TYPES },
    shape: { control: 'inline-radio', options: SHAPES },
    size: { control: 'inline-radio', options: SIZES },
    icon: { control: 'inline-radio', options: Object.keys(ICONS), description: 'The swap-icon slot: any single-colour SVG URL.' },
  },
  args: { type: 'standard', shape: 'rounded', size: '24', icon: 'add' },
};

export const Standard = {};
export const Outlined = { args: { type: 'outlined' } };
export const Circle = { args: { shape: 'circle' } };
export const OutlinedCircle = { args: { type: 'outlined', shape: 'circle' } };
export const SwappedIcon = { args: { type: 'outlined', icon: 'person' } };

export const AllVariants = {
  parameters: { controls: { disable: true } },
  render: () => (
    <table>
      <tbody>
        <tr>
          <th style={LABEL} />
          {SIZES.map((size) => (
            <th key={size} style={LABEL}>
              {size}px
            </th>
          ))}
        </tr>
        {TYPES.flatMap((type) =>
          SHAPES.map((shape) => (
            <tr key={`${type}-${shape}`}>
              <th style={{ ...LABEL, textAlign: 'left' }}>
                {type} · {shape}
              </th>
              {SIZES.map((size) => (
                <td key={size} style={CELL}>
                  <IconContainer type={type} shape={shape} size={size} />
                </td>
              ))}
            </tr>
          )),
        )}
      </tbody>
    </table>
  ),
};
