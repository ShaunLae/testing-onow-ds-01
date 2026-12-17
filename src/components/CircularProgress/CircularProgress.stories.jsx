import { CircularProgress, CIRCULAR_PROGRESS_VALUES, CIRCULAR_PROGRESS_SIZES } from './CircularProgress.jsx';

// Story layout only; these styles also use tokens.
const LABEL = {
  margin: 0,
  fontFamily: 'var(--font-family-label)',
  fontSize: 'var(--typography-size-label)',
  lineHeight: 'var(--typography-line-height-label)',
  fontWeight: 'var(--typography-weight-label)',
  color: 'var(--color-text-subtle)',
};

export default {
  title: 'Components/Circular Progress',
  component: CircularProgress,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A ring that fills up to show how far a task has progressed. ' +
          'Built only from the design tokens, matching the Circular Progress Indicator in the TDS UI Kit Figma file.',
      },
    },
  },
  argTypes: {
    value: { control: 'inline-radio', options: CIRCULAR_PROGRESS_VALUES },
    size: { control: 'inline-radio', options: CIRCULAR_PROGRESS_SIZES },
    label: { control: 'text', description: 'What screen readers announce. Use null when the ring is only decoration.' },
  },
  args: { value: 20, size: '32', label: 'Loading' },
};

export const Default = {};
export const Half = { args: { value: 50 } };
export const Complete = { args: { value: 100 } };

export const AllVariants = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-24)' }}>
      {[...CIRCULAR_PROGRESS_SIZES].reverse().map((size) => (
        <div key={size} style={{ display: 'flex', gap: 'var(--spacing-24)', alignItems: 'flex-end' }}>
          {CIRCULAR_PROGRESS_VALUES.map((value) => (
            <div
              key={value}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--spacing-8)' }}
            >
              <CircularProgress value={value} size={size} />
              <p style={LABEL}>
                {value}% · {size}
              </p>
            </div>
          ))}
        </div>
      ))}
    </div>
  ),
};
