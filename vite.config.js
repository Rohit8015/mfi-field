import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// STREAMLIT=1 builds a single self-contained HTML whose script is a classic
// IIFE (not an ES module). Streamlit embeds the page in an `about:srcdoc`
// iframe with an opaque origin, where `<script type="module" crossorigin>`
// silently fails to execute — a classic script runs fine there.
// The default (module) build is kept for real static hosts.
// https://vite.dev/config/
const streamlit = process.env.STREAMLIT === '1'

export default defineConfig({
  plugins: [react(), tailwindcss(), viteSingleFile()],
  // In the Streamlit build the page lives at about:srcdoc, where react-router's
  // HashRouter throws on window.location. MemoryRouter keeps routing in memory.
  define: { __STREAMLIT__: JSON.stringify(streamlit) },
  build: streamlit
    ? {
        target: 'es2015',
        modulePreload: false,
        rollupOptions: {
          output: {
            format: 'iife',
            inlineDynamicImports: true,
            entryFileNames: 'app.js',
          },
        },
      }
    : {},
})
