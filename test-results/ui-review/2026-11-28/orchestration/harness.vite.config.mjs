import { defineConfig } from 'vite';

export default defineConfig({
  root: process.cwd(),
  configFile: false,
  esbuild: { jsx: 'automatic' },
  server: { host: '127.0.0.1', port: 6206, strictPort: true, fs: { strict: true } },
  optimizeDeps: { include: ['react', 'react-dom/client'], exclude: ['@flaut-travel/react-md3e'] },
});
