import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// singlefile inlines all JS + CSS into a single dist/index.html so the whole
// prototype can be embedded in the Streamlit wrapper (Streamlit Cloud can only
// run Python — it never builds the React app). Google Fonts stay as external
// links, which load fine inside the Streamlit iframe.
// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), viteSingleFile()],
})
