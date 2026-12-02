import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  return {
    server: {
      port: 3000,
      strictPort: false,
      host: '0.0.0.0',
      proxy: {
        '/.netlify/functions': {
          // Por defecto netlify dev (8888). Si ese puerto está ocupado, lanza
          // `netlify functions:serve --port 9999` y define FUNCTIONS_URL=http://127.0.0.1:9999
          target: env.FUNCTIONS_URL || 'http://127.0.0.1:8888',
          changeOrigin: true,
        },
      },
    },
    plugins: [react()],
    define: {
      'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      }
    }
  };
});
