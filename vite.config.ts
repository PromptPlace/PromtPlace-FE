import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import svgr from 'vite-plugin-svgr';
import { VitePWA } from 'vite-plugin-pwa';

const PAYPLE_SDK_URLS = {
  test: 'https://democpay.payple.kr/js/v1/payment.js',
  production: 'https://cpay.payple.kr/js/v1/payment.js',
};

const PAYPLE_SDK_PLACEHOLDER = '__PAYPLE_SDK_URL__';

const paypleSdk = (paypleEnv: string | undefined): Plugin => {
  if (paypleEnv !== 'test' && paypleEnv !== 'production') {
    throw new Error("VITE_PAYPLE_ENV 환경변수는 'test' 또는 'production'이어야 합니다.");
  }

  return {
    name: 'payple-sdk',
    transformIndexHtml: {
      order: 'pre',
      handler: (html) => {
        if (!html.includes(PAYPLE_SDK_PLACEHOLDER)) {
          throw new Error(`index.html에 ${PAYPLE_SDK_PLACEHOLDER} 자리표시자가 없습니다.`);
        }

        return html.replace(PAYPLE_SDK_PLACEHOLDER, PAYPLE_SDK_URLS[paypleEnv]);
      },
    },
  };
};

// https://vite.dev/config/
export default defineConfig(({ mode, isPreview }) => ({
  plugins: [
    !isPreview && paypleSdk(loadEnv(mode, '.', 'VITE_').VITE_PAYPLE_ENV),
    react(),
    tailwindcss(),
    svgr(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: null,
      includeAssets: [
        'favicon.svg',
        'apple-touch-icon.png',
        'favicon-96x96.png',
        'web-app-manifest-192x192.png',
        'web-app-manifest-512x512.png',
      ],
      manifest: {
        name: 'PromptPlace',
        short_name: 'PromptPlace',
        start_url: '/',
        theme_color: '#ffffff',
        background_color: '#ffffff',
        display: 'standalone',
        icons: [
          {
            src: 'web-app-manifest-192x192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any maskable',
          },
          {
            src: 'web-app-manifest-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable',
          },
        ],
      },
      workbox: {
        runtimeCaching: [
          {
            urlPattern: ({ request }) => request.mode === 'navigate',
            handler: 'NetworkFirst',
            options: {
              cacheName: 'pages-cache',
            },
          },
        ],
      },
    }),
  ],
  server: {
    proxy: {
      // '/api'로 시작하는 모든 요청을
      '/api': {
        target: 'http://localhost:5000', // 백엔드 서버의 새 주소로 변경
        changeOrigin: true,
      },
    },
    headers: {
      'Cross-Origin-Opener-Policy': 'same-origin-allow-popups',
    },
  },
  resolve: {
    alias: [
      { find: '@', replacement: '/src' },
      { find: '@apis', replacement: '/src/apis' },
      { find: '@assets', replacement: '/src/assets' },
      { find: '@components', replacement: '/src/components' },
      { find: '@constants', replacement: '/src/constants' },
      { find: '@enums', replacement: '/src/enums' },
      { find: '@hooks', replacement: '/src/hooks' },
      { find: '@layouts', replacement: '/src/layouts' },
      { find: '@pages', replacement: '/src/pages' },
      { find: '@routes', replacement: '/src/routes' },
      { find: '@types', replacement: '/src/types' },
      { find: '@utils', replacement: '/src/utils' },
      { find: '@data', replacement: '/src/data' },
    ],
  },
}));
