import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'
// @ts-expect-error ESM middleware without d.mts
import { edgeTtsMiddleware } from './server/edgeTtsMiddleware.mjs'

function edgeTtsPlugin(): Plugin {
  return {
    name: 'edge-tts-api',
    configureServer(server) {
      server.middlewares.use(edgeTtsMiddleware)
    },
    configurePreviewServer(server) {
      server.middlewares.use(edgeTtsMiddleware)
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
      includeAssets: ['icon.svg', 'data/books.json'],
      manifest: {
        name: 'POC Bible: Malayalam & English',
        short_name: 'POC Bible',
        description: '73-book Malayalam & English Catholic Bible PWA with Edge Neural Audio, Offline Reading, Manglish Search & Verse Cards.',
        theme_color: '#8B2635',
        background_color: '#FAF7F2',
        display: 'standalone',
        orientation: 'portrait-primary',
        start_url: '/',
        icons: [
          {
            src: '/icon.svg',
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'any maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,woff2}'],
        runtimeCaching: [
          {
            urlPattern: ({ url }) => url.pathname.startsWith('/data/'),
            handler: 'CacheFirst',
            options: {
              cacheName: 'bible-data-cache-v1',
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
