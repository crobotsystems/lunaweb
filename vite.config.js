import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({isSsrBuild})=>({
  base:'./', // relative paths work on GitHub Pages and on a custom domain
  plugins:[react()],
  server:{host:'0.0.0.0'},
  build:isSsrBuild?{}:{rollupOptions:{input:{hr:'index.html',en:'en/index.html'}}},
}));
