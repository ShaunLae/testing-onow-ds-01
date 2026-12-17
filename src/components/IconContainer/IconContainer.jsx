import './icon-container.css';
import { cx } from '../../utils/cx.js';
import add12 from './icons/add-12.svg';
import add16 from './icons/add-16.svg';
import add24 from './icons/add-24.svg';
import add32 from './icons/add-32.svg';

const ADD_BY_SIZE = { 12: add12, 16: add16, 24: add24, 32: add32 };

/**
 * Holds one icon at 12, 16, 24 or 32px.
 * `icon` is any single-colour SVG URL (the Figma "swap icon" slot). It takes
 * the container's text color, so a parent can recolor it with `color`.
 */
export function IconContainer({
  type = 'standard',
  shape = 'rounded',
  size = '16',
  icon,
  className,
  ...rest
}) {
  return (
    <span
      className={cx(
        'tds-icon-container',
        `tds-icon-container--${type}`,
        `tds-icon-container--${shape}`,
        `tds-icon-container--${size}`,
        className,
      )}
      // Names the component, so Storybook's "Show components" toggle can label it.
      data-component="Icon Container"
      aria-hidden="true"
      {...rest}
    >
      <span
        className="tds-icon-container__icon"
        style={{ '--tds-icon': `url("${icon ?? ADD_BY_SIZE[size]}")` }}
      />
    </span>
  );
}
