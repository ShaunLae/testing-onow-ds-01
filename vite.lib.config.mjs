// Bakes src/ (React components, their CSS and icons) into dist/:
//   dist/index.mjs  – all components as plain JavaScript, icons built in
//   dist/style.css  – all component styles in one file
// Run with: npm run build:components
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // public/ holds Storybook-only files; keep them out of the package.
  publicDir: false,
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    lib: {
      entry: 'src/index.js',
      formats: ['es'],
      fileName: () => 'index.mjs',
      cssFileName: 'style',
    },
    rolldownOptions: {
      // The app brings its own React; never bundle a second copy.
      external: ['react', 'react-dom', 'react/jsx-runtime'],
    },
  },
});
