import './circular-progress.css';
import { cx } from '../../utils/cx.js';
import loading20 from './icons/loading-20.svg';
import loading30 from './icons/loading-30.svg';
import loading40 from './icons/loading-40.svg';
import loading50 from './icons/loading-50.svg';
import loading60 from './icons/loading-60.svg';
import loading75 from './icons/loading-75.svg';
import loading85 from './icons/loading-85.svg';
import loading100 from './icons/loading-100.svg';

// Figma's "state" variants: icon_loading_20% … icon_loading_100%.
const RING_BY_VALUE = {
  20: loading20,
  30: loading30,
  40: loading40,
  50: loading50,
  60: loading60,
  75: loading75,
  85: loading85,
  100: loading100,
};

export const CIRCULAR_PROGRESS_VALUES = Object.keys(RING_BY_VALUE).map(Number);
export const CIRCULAR_PROGRESS_SIZES = ['16', '32'];

/**
 * A ring that fills up to show progress. The ring is drawn as a mask filled
 * with the current text color, so the color comes from a token
 * (icon/info/default) and a parent can change it.
 * Pass `label={null}` when the ring is only decoration (e.g. inside a Button,
 * which announces itself as busy instead).
 */
export function CircularProgress({ value = 20, size = '32', label = 'Loading', className, ...rest }) {
  const a11y =
    label === null
      ? { 'aria-hidden': true }
      : {
          role: 'progressbar',
          'aria-label': label,
          'aria-valuemin': 0,
          'aria-valuemax': 100,
          'aria-valuenow': value,
        };

  return (
    <span
      className={cx('tds-circular-progress', `tds-circular-progress--${size}`, className)}
      // Names the component, so Storybook's "Show components" toggle can label it.
      data-component="Circular Progress"
      {...a11y}
      {...rest}
    >
      <span
        className="tds-circular-progress__ring"
        style={{ '--tds-ring': `url("${RING_BY_VALUE[value] ?? loading20}")` }}
      />
    </span>
  );
}
