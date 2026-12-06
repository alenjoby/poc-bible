import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'
// @ts-expect-error ESM middleware without d.mts
import { bibleBrainMiddleware } from './server/bibleBrainMiddleware.mjs'
// @ts-expect-error ESM middleware without d.mts
import { edgeTtsMiddleware } from './server/edgeTtsMiddleware.mjs'

function edgeTtsPlugin(): Plugin {
  return {
    name: 'edge-tts-api',
    configureServer(server) {
      server.middlewares.use(edgeTtsMiddleware)
      server.middlewares.use(bibleBrainMiddleware)
    },
    configurePreviewServer(server) {
      server.middlewares.use(edgeTtsMiddleware)
      server.middlewares.use(bibleBrainMiddleware)
    },
  }
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    edgeTtsPlugin(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icon.svg', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'data/books.json'],
      manifest: {
        id: '/',
        name: 'POC Bible: Malayalam & English',
        short_name: 'POC Bible',
        description: '73-book Malayalam & English Catholic Bible PWA with Edge Neural Audio, Offline Reading, Manglish Search & Verse Cards.',
        theme_color: '#8B2635',
        background_color: '#FAF7F2',
        display: 'standalone',
        orientation: 'portrait-primary',
        scope: '/',
        start_url: '/',
        shortcuts: [
          {
            name: "Today's Word",
            short_name: 'Daily Word',
            url: '/?action=daily',
            icons: [{ src: '/icon-192.png', sizes: '192x192', type: 'image/png' }],
          },
          {
            name: 'Resume Audio',
            short_name: 'Listen',
            url: '/?action=resume',
            icons: [{ src: '/icon-192.png', sizes: '192x192', type: 'image/png' }],
          },
          {
            name: 'Rosary & Prayers',
            short_name: 'Prayers',
            url: '/?action=prayers',
            icons: [{ src: '/icon-192.png', sizes: '192x192', type: 'image/png' }],
          },
        ],
        icons: [
          {
            src: '/icon-192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: '/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable',
          },
          {
            src: '/icon.svg',
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'any',
          },
        ],
      },
      workbox: {
        cleanupOutdatedCaches: true,
        skipWaiting: true,
        clientsClaim: true,
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
        runtimeCaching: [
          {
            urlPattern: ({ url }) => url.pathname.startsWith('/data/'),
            handler: 'CacheFirst',
            options: {
              cacheName: 'bible-data-cache-v2',
              expiration: {
                maxEntries: 100,
                maxAgeSeconds: 60 * 60 * 24 * 365,
              },
            },
          },
        ],
      },
    }),
  ],
})
