import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

const staticDirs = ['/pyq', '/crystallography', '/petrology/qapf'];

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'static-dir-index',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          if (!req.url) return next();
          const [pathname, search] = req.url.split('?');
          const query = search ? `?${search}` : '';

          if (staticDirs.includes(pathname)) {
            res.statusCode = 302;
            res.setHeader('Location', `${pathname}/${query}`);
            res.end();
            return;
          }

          if (staticDirs.some((dir) => pathname === `${dir}/`)) {
            req.url = `${pathname}index.html${query}`;
          }

          next();
        });
      },
    },
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
  server: {
    // HMR is disabled in AI Studio via DISABLE_HMR env var.
    // Do not modify—file watching is disabled to prevent flickering during agent edits.
    hmr: process.env.DISABLE_HMR !== 'true',
  },
  build: {
    chunkSizeWarningLimit: 3000,
  },
});
