// Joins class names, skipping empty ones: cx('a', false && 'b', 'c') -> 'a c'.
export const cx = (...names) => names.filter(Boolean).join(' ');
