import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  // Relative URLs, so the page works at any address or subfolder.
  base: './',
  plugins: [react()],
  // The package is linked from the repo root, which has its own React.
  resolve: { dedupe: ['react', 'react-dom', '@base-ui/react'] },
  server: { port: 5190, strictPort: true, fs: { allow: ['..'] } },
  preview: { port: 5191, strictPort: true },
});
