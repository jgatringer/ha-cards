import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    lib: {
      entry: 'src/entity-table-card.ts',
      formats: ['es'],
      fileName: () => 'entity-table-card.js',
    },
    outDir: 'dist',
    emptyOutDir: true,
    minify: true,
    sourcemap: false,
  },
  test: {
    environment: 'happy-dom',
  },
});
