import { Button } from './Button.jsx';

const TYPES = ['filled', 'outlined', 'standard', 'text'];
const COLORS = ['brand', 'neutral', 'danger', 'success'];
const STATES = ['enabled', 'hovered', 'focused', 'pressed', 'loading'];

// Story layout only; these styles also use tokens.
const LABEL = {
  padding: 'var(--spacing-8) var(--spacing-12)',
  textAlign: 'left',
  fontFamily: 'var(--font-family-label)',
  fontSize: 'var(--typography-size-label)',
  lineHeight: 'var(--typography-line-height-label)',
  fontWeight: 'var(--typography-weight-label)',
  color: 'var(--color-text-subtle)',
  textTransform: 'capitalize',
};
const TITLE = {
  fontFamily: 'var(--font-family-heading)',
  fontSize: 'var(--typography-size-heading6)',
  lineHeight: 'var(--typography-line-height-heading6)',
  fontWeight: 'var(--typography-weight-heading6)',
  color: 'var(--color-text-bold)',
  margin: 'var(--spacing-24) 0 var(--spacing-4)',
  textTransform: 'capitalize',
};
const CELL = { padding: 'var(--spacing-8) var(--spacing-12)' };

export default {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A button triggers an event or action. They let users know what will happen next. ' +
          'Built only from the design tokens, matching the Button component in the TDS UI Kit Figma file.',
      },
    },
  },
  argTypes: {
    children: { control: 'text', description: 'The button text (for icon-only buttons, its accessible name).' },
    type: { control: 'inline-radio', options: TYPES },
    color: { control: 'inline-radio', options: COLORS },
    size: { control: 'inline-radio', options: ['M', 'S'] },
    state: {
      control: 'select',
      options: STATES,
      description: 'Hovered, focused and pressed are forced here for preview; real buttons react to the mouse and keyboard.',
    },
    disabled: { control: 'boolean' },
    iconOnly: { control: 'boolean' },
    startIcon: { control: 'boolean' },
    endIcon: { control: 'boolean' },
    icon: { control: false, description: 'Swap the icon: any single-colour SVG URL. Default is the plus icon.' },
    htmlType: { control: false, description: 'The HTML button type (button, submit, reset).' },
    onClick: { action: 'clicked' },
  },
  args: {
    children: 'Button',
    type: 'filled',
    color: 'brand',
    size: 'M',
    state: 'enabled',
    disabled: false,
    iconOnly: false,
    startIcon: false,
    endIcon: false,
  },
};

export const Filled = {};
export const Outlined = { args: { type: 'outlined' } };
export const Standard = { args: { type: 'standard' } };
export const Text = { args: { type: 'text' } };
export const Small = { args: { size: 'S' } };
export const WithIcons = { args: { startIcon: true, endIcon: true } };
export const IconOnly = { args: { iconOnly: true, children: 'Add' } };
export const Loading = { args: { state: 'loading', children: 'Loading' } };
export const Disabled = { args: { disabled: true } };

// Every state as its own table; "disabled" is Figma's separate disabled=yes.
const SECTIONS = [...STATES.map((state) => ({ state, disabled: false })), { state: 'enabled', disabled: true }];

export const AllVariants = {
  parameters: { controls: { disable: true }, actions: { disable: true } },
  render: () => (
    <div>
      {['M', 'S'].map((size) =>
        SECTIONS.map(({ state, disabled }) => (
          <section key={`${size}-${state}-${disabled}`}>
            <h3 style={TITLE}>
              Size {size} · {disabled ? 'disabled' : state}
            </h3>
            <table>
              <tbody>
                <tr>
                  <th style={LABEL} />
                  {COLORS.map((color) => (
                    <th key={color} style={LABEL}>
                      {color}
                    </th>
                  ))}
                  <th style={LABEL}>icon only</th>
                </tr>
                {TYPES.map((type) => (
                  <tr key={type}>
                    <th style={LABEL}>{type}</th>
                    {COLORS.map((color) => (
                      <td key={color} style={CELL}>
                        <Button type={type} color={color} size={size} state={state} disabled={disabled}>
                          {state === 'loading' ? 'Loading' : 'Button'}
                        </Button>
                      </td>
                    ))}
                    <td style={CELL}>
                      <Button type={type} size={size} state={state} disabled={disabled} iconOnly>
                        Add
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )),
      )}
    </div>
  ),
};
