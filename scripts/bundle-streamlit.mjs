// Builds the single-file Streamlit bundle and copies it to a repo-tracked
// location that app.py reads. dist/ is gitignored and Streamlit Cloud cannot
// run `npm build`, so the built HTML must be committed.
//
//   npm run build:streamlit
//   git commit streamlit_bundle.html && git push
//
// STREAMLIT=1 makes vite.config emit a classic IIFE script (see vite.config.js
// for why that matters inside Streamlit's srcdoc iframe). We set it here and
// invoke Vite's Node API so it works the same on Windows and POSIX without a
// cross-env dependency.

import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { build } from 'vite'

process.env.STREAMLIT = '1'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

await build({ root })

const src = join(root, 'dist', 'index.html')
const dest = join(root, 'streamlit_bundle.html')

// Vite/singlefile stamp the inlined bundle as `<script type="module"
// crossorigin>`, which does not execute in Streamlit's opaque-origin srcdoc
// iframe. The code is already IIFE (STREAMLIT=1), so downgrade the tag to a
// classic script and drop any modulepreload links.
let html = readFileSync(src, 'utf8')
html = html
  .replace(/<script type="module" crossorigin>/g, '<script>')
  .replace(/<script type="module">/g, '<script>')
  .replace(/<link[^>]*rel="modulepreload"[^>]*>/g, '')

writeFileSync(dest, html)
console.log('Wrote classic-script bundle →', dest)
