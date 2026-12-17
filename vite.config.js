import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

import { ROUTE_SEO } from './src/data/routes.js';

// Social crawlers read the first HTML response before React runs.
const routeMetadata = {
  name: 'route-metadata',
  apply: 'build',
  enforce: 'post',
  generateBundle(_, bundle) {
    const html = bundle['index.html'].source;
    const escape = text => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
    for (const [path, meta] of Object.entries(ROUTE_SEO)) {
      if (path === '/') continue;
      const url = 'https://www.aloosmp.fun' + path;
      const source = html
        .replace(/<title>.*?<\/title>/, '<title>' + escape(meta.title) + '</title>')
        .replace(/(<meta (?:name|property)="(?:og:|twitter:)?(title|description|url)" content=")[^"]*/g,
          (_, prefix, key) => prefix + escape(key === 'url' ? url : meta[key]))
        .replace(/(<link rel="canonical" href=")[^"]*/, '$1' + url);
      this.emitFile({ type: 'asset', fileName: path.slice(1) + '/index.html', source });
    }
  },
};

export default defineConfig({
  plugins: [react(), routeMetadata],
  server: {
    proxy: {
      // 1. Leaderboard / Players / Server API Proxy
      '/api/proxy': {
        target: 'http://slu1.mxcraft.fun:19146',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/proxy/, '/api'),
        configure: (proxy, options) => {
          proxy.on('proxyReq', (proxyReq, req) => {
            console.log('[VITE PROXY →]', req.method, req.url, '  →  ', options.target + proxyReq.path);
          });
          proxy.on('proxyRes', (proxyRes, req) => {
            console.log('[VITE PROXY ←]', proxyRes.statusCode, req.url);
          });
          proxy.on('error', (err, req) => {
            console.error('[VITE PROXY ERROR]', req.url, '→', err.message);
          });
        },
      },

      // 2. Live Map Proxy
      '/live-map-proxy': {
        target: 'http://play.mralooyt.fun:25880',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/live-map-proxy/, ''),
        configure: (proxy) => {
          proxy.on('error', (err, req) => {
            console.error('[MAP PROXY ERROR]', req.url, '→', err.message);
          });
        },
      },
    },
  },
});