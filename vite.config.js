import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// `npm run build` → normal multi-file build for your host (BrowserRouter, base "/").
// `npm run build:artifact` → one self-contained HTML file with HashRouter and relative image paths.
export default defineConfig(({ mode }) => {
  const artifact = mode === 'artifact';
  return {
    base: artifact ? './' : '/',
    plugins: artifact ? [react(), viteSingleFile()] : [react()],
    build: artifact
      ? { outDir: 'dist-artifact' }
      : {
          rollupOptions: {
            output: {
              manualChunks: {
                react: ['react', 'react-dom', 'react-router-dom'],
                mui: ['@mui/material', '@emotion/react', '@emotion/styled'],
                gsap: ['gsap'],
              },
            },
          },
        },
  };
});
