// Copies the single-file Vite build to a repo-tracked location that the
// Streamlit wrapper (app.py) reads. dist/ is gitignored and Streamlit Cloud
// cannot run `npm build`, so the built HTML must be committed.
//
//   npm run build:streamlit
//
// then commit streamlit_bundle.html.

import { copyFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const src = join(root, 'dist', 'index.html')
const dest = join(root, 'streamlit_bundle.html')

copyFileSync(src, dest)
console.log('Copied', src, '→', dest)
