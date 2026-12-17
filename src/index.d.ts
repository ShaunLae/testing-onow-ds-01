// Types for the TDS React components. Prop names and values match the
// components in the TDS UI Kit Figma file.
import type { ButtonHTMLAttributes, HTMLAttributes, JSX, ReactNode } from 'react';

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type' | 'color'> {
  /** The button text. For icon-only buttons it becomes the accessible name. */
  children?: ReactNode;
  /** Figma "type": the button style. Default "filled". */
  type?: 'filled' | 'outlined' | 'standard' | 'text';
  /** Figma "color". Default "brand". */
  color?: 'brand' | 'neutral' | 'danger' | 'success';
  /** Figma "size". Default "M". */
  size?: 'M' | 'S';
  /**
   * Figma "state". Use "loading" while an action runs. "hovered", "focused"
   * and "pressed" only force the look (for docs); real buttons react to the
   * mouse and keyboard on their own. Default "enabled".
   */
  state?: 'enabled' | 'hovered' | 'focused' | 'pressed' | 'loading';
  /** Figma "disabled". */
  disabled?: boolean;
  /** Figma "iconOnly": shows only the icon; `children` becomes its accessible name. */
  iconOnly?: boolean;
  /** Figma "startIcon": shows `icon` before the text. */
  startIcon?: boolean;
  /** Figma "endIcon": shows an arrow after the text. */
  endIcon?: boolean;
  /** Swaps the icon used for iconOnly and startIcon: any single-colour SVG URL. Default plus icon. */
  icon?: string;
  /** The HTML button type, because `type` is the Figma style. Default "button". */
  htmlType?: 'button' | 'submit' | 'reset';
}
export function Button(props: ButtonProps): JSX.Element;

export interface IconContainerProps extends HTMLAttributes<HTMLSpanElement> {
  /** Default "standard". */
  type?: 'standard' | 'outlined';
  /** Default "rounded". */
  shape?: 'rounded' | 'circle';
  /** Icon size in px. Default "16". */
  size?: '12' | '16' | '24' | '32';
  /** The swap-icon slot: any single-colour SVG URL. Default plus icon. */
  icon?: string;
}
export function IconContainer(props: IconContainerProps): JSX.Element;

export interface CircularProgressProps extends HTMLAttributes<HTMLSpanElement> {
  /** How full the ring is, in percent. Default 20. */
  value?: 20 | 30 | 40 | 50 | 60 | 75 | 85 | 100;
  /** Default "32". */
  size?: '16' | '32';
  /** What screen readers announce. Use null when the ring is only decoration. Default "Loading". */
  label?: string | null;
}
export function CircularProgress(props: CircularProgressProps): JSX.Element;
