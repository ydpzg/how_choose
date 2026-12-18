import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  publicDir: false,
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  build: {
    outDir: 'public/build',
    emptyOutDir: true,
    lib: {
      entry: 'src/main.jsx',
      name: 'HowChoose',
      formats: ['es'],
      fileName: () => 'ui.js',
      cssFileName: 'ui'
    },
    rollupOptions: { output: { assetFileNames: '[name][extname]' } }
  }
});
