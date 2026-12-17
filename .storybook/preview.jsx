// The real consumer output, so components here use exactly what apps get.
import '../build/css/tokens.css';
import '../build/css/tokens.lang-my.css';
// Inter 3.19, the version Figma draws with. Google Fonts serves Inter 4, whose
// letters sit slightly tighter (e.g. "Button" at 14px: 43.8px vs Figma's 44.6px).
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import './show-components.css';

// ---- "Show components" toolbar toggle ----
// Components mark their outer element with data-component="Name". When the
// toggle is on, CSS outlines them, and hovering one shows a label with its
// path, e.g. "Button › Circular Progress".
let label;
let inspected;

const clearInspected = () => {
  inspected?.classList.remove('is-inspected');
  inspected = null;
  label?.remove();
};

document.addEventListener('mouseover', (event) => {
  if (!document.documentElement.hasAttribute('data-show-components')) return;
  const target = event.target.closest?.('[data-component]');
  if (target === inspected) return;
  clearInspected();
  if (!target) return;

  const path = [];
  for (let el = target; el; el = el.parentElement?.closest('[data-component]')) {
    path.unshift(el.dataset.component);
  }

  inspected = target;
  inspected.classList.add('is-inspected');
  label ??= Object.assign(document.createElement('div'), { className: 'sb-component-label' });
  label.textContent = path.join(' › ');
  document.body.append(label);

  // Sit just above the component; drop below it if there is no room above.
  const box = target.getBoundingClientRect();
  const top = box.top - label.offsetHeight - 4;
  label.style.left = `${Math.max(box.left, 0)}px`;
  label.style.top = `${top >= 0 ? top : box.bottom + 4}px`;
});

/** @type { import('@storybook/react-vite').Preview } */
const preview = {
  globalTypes: {
    showComponents: {
      description: 'Outline the components inside each story',
      toolbar: {
        title: 'Show components',
        icon: 'component',
        items: [
          { value: 'off', title: 'Hide components', icon: 'eyeclose' },
          { value: 'on', title: 'Show components', icon: 'eye' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { showComponents: 'off' },
  decorators: [
    (Story, context) => {
      const on = context.globals.showComponents === 'on';
      document.documentElement.toggleAttribute('data-show-components', on);
      if (!on) clearInspected();
      return <Story />;
    },
  ],
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
    options: {
      // Tokens section first, then Components; pages A–Z inside each section.
      // Stories inside one component keep the order they are written in.
      // Storybook copies this function on its own, so it can't use outside variables.
      storySort: (a, b) => {
        const sections = ['Tokens', 'Components'];
        const sectionA = sections.indexOf(a.title.split('/')[0]);
        const sectionB = sections.indexOf(b.title.split('/')[0]);
        if (sectionA !== sectionB) return sectionA - sectionB;
        if (a.title === b.title) return 0;
        return a.title.localeCompare(b.title, undefined, { sensitivity: 'base' });
      },
    },
  },
};

export default preview;