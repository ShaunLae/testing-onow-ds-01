import './button.css';
import { cx } from '../../utils/cx.js';
import { IconContainer } from '../IconContainer/IconContainer.jsx';
import { CircularProgress } from '../CircularProgress/CircularProgress.jsx';
import addIcon from './icons/add.svg';
import arrowIcon from './icons/keyboard-arrow-right.svg';

// Figma's "state" values that only change the look. Real buttons get these
// from the mouse and keyboard (:hover etc.); the prop lets docs show them.
const FORCED_STATES = ['hovered', 'focused', 'pressed'];

/**
 * A button triggers an event or action.
 * Prop names match the Button component in Figma: type, color, size, state,
 * disabled, iconOnly, startIcon, endIcon.
 *
 * <Button type="filled" color="brand" onClick={save}>Save</Button>
 */
export function Button({
  children,
  type = 'filled',
  color = 'brand',
  size = 'M',
  state = 'enabled',
  disabled = false,
  iconOnly = false,
  startIcon = false,
  endIcon = false,
  icon = addIcon,
  htmlType = 'button',
  className,
  ...rest
}) {
  const isLoading = state === 'loading';
  // Icons sit in an Icon Container, as in Figma; the loading ring is the
  // Circular Progress component at 16px, filled to 60%.
  const spinner = <CircularProgress value={60} size="16" label={null} className="tds-button__spinner" />;
  const iconSlot = (src) => <IconContainer size="16" icon={src} />;

  return (
    <button
      // `type` is the Figma style (filled, outlined…); the HTML button type is `htmlType`.
      type={htmlType}
      disabled={disabled}
      className={cx(
        'tds-button',
        `tds-button--${type}`,
        `tds-button--${color}`,
        `tds-button--${size.toLowerCase()}`,
        iconOnly && 'tds-button--icon-only',
        isLoading && 'is-loading',
        FORCED_STATES.includes(state) && `is-${state}`,
        className,
      )}
      // Names the component, so Storybook's "Show components" toggle can label it.
      data-component="Button"
      aria-busy={isLoading || undefined}
      // An icon-only button has no visible text, so its text becomes its name.
      aria-label={iconOnly && typeof children === 'string' ? children : undefined}
      {...rest}
    >
      {iconOnly ? (
        isLoading ? spinner : iconSlot(icon)
      ) : (
        <>
          {isLoading ? spinner : startIcon && iconSlot(icon)}
          <span className="tds-button__label">{children}</span>
          {endIcon && !isLoading && iconSlot(arrowIcon)}
        </>
      )}
    </button>
  );
}
