import path from 'node:path';
import { federation } from '@module-federation/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const webUrl = env.VITE_WEB_URL;

  return {
    plugins: [
      react(),
      federation({
        name: 'web-shared-modules',
        filename: 'remoteEntry.js',
        exposes: {
          './App': './src/App.tsx',
        },
        shared: {
          react: { singleton: true, requiredVersion: '^18' },
          'react-dom': { singleton: true, requiredVersion: '^18' },
        },
        bundleAllCSS: true,
      }),
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    css: {
      modules: {
        localsConvention: 'camelCase',
        generateScopedName: '[name]__[local]___[hash:base64:5]',
      },
    },
    server: {
      origin: webUrl,
      port: 4173,
      open: true,
    },
    base: webUrl,
    build: {
      target: 'chrome89',
    },
  };
});
