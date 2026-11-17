import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  // react-helmet-async is CommonJS; bundling it into the SSR output avoids
  // Node's ESM named-export interop error during prerendering.
  ssr: {
    noExternal: ['react-helmet-async'],
  },
  build: {
    rollupOptions: {
      output: isSsrBuild
        ? {}
        : {
            // Split vendor code from app code so it caches separately.
            // Skipped for the SSR bundle, where React is external.
            manualChunks(id) {
              if (/node_modules\/(react|react-dom|react-router|react-router-dom|scheduler)\//.test(id)) return 'react'
              // Icons are shared across routes; left alone, Rollup gives
              // each one its own tiny file, so a page fetched a dozen
              // separate requests before it could hydrate.
              if (/node_modules\/(lucide-react|react-icons)\//.test(id)) return 'icons'
            },
            // Fold any remaining small shared chunks into their importers
            // rather than shipping them as separate requests.
            experimentalMinChunkSize: 10_000,
          },
    },
  },
}))
