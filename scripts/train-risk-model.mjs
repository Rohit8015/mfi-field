// Offline training for the diversion-probability model.
//
//   node scripts/train-risk-model.mjs
//
// This fits a logistic regression on SYNTHETIC data and writes the learned
// coefficients to src/data/riskModel.json. The app never trains at runtime —
// it only applies these fixed coefficients, so scoring stays deterministic and
// explainable (each coefficient is an odds-ratio you can read aloud).
//
// Everything here is seeded, so re-running reproduces byte-identical output.
// No real borrower data exists (see PRODUCT.md) — every row is invented and the
// UI labels the model as illustrative.

import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const FEATURES = [
  'loanJump',
  'householdLoans',
  'foir',
  'activityMismatch',
  'tenure',
  'coBorrower',
]

// --- Seeded PRNG (mulberry32) so training is fully reproducible -------
function mulberry32(seed) {
  let a = seed >>> 0
  return function () {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const rand = mulberry32(20260815)

// --- Synthetic ground truth ------------------------------------------
// A latent "true" diversion process the model has to recover from noisy
// labels. Weights echo the domain intuition (loan-size jump matters most) but
// the model does not see them — it only sees sampled (features, label) pairs.
const TRUE = {
  intercept: -4.6,
  loanJump: 1.15,
  householdLoans: 0.72,
  foir: 0.6,
  activityMismatch: 0.42,
  tenure: 0.15,
  coBorrower: 0.55,
}

const sigmoid = (z) => 1 / (1 + Math.exp(-z))

function sampleSignals() {
  // Each signal is an integer 0-3, skewed toward the low end like a real book.
  const draw = () => {
    const r = rand()
    if (r < 0.4) return 0
    if (r < 0.7) return 1
    if (r < 0.9) return 2
    return 3
  }
  const s = {}
  for (const f of FEATURES) s[f] = draw()
  // Co-borrower pattern is rarer and binary-ish (0 or 3 in the rubric).
  s.coBorrower = rand() < 0.15 ? 3 : 0
  return s
}

const N = 320
const rows = []
for (let i = 0; i < N; i++) {
  const s = sampleSignals()
  let z = TRUE.intercept
  for (const f of FEATURES) z += TRUE[f] * s[f]
  const p = sigmoid(z)
  const label = rand() < p ? 1 : 0
  rows.push({ x: FEATURES.map((f) => s[f]), y: label })
}

const positives = rows.filter((r) => r.y === 1).length

// --- Fit logistic regression by batch gradient descent ---------------
const LR = 0.08
const ITERS = 20000
const L2 = 0.002

let w = new Array(FEATURES.length).fill(0)
let b = 0

for (let it = 0; it < ITERS; it++) {
  const gradW = new Array(FEATURES.length).fill(0)
  let gradB = 0
  for (const { x, y } of rows) {
    let z = b
    for (let j = 0; j < w.length; j++) z += w[j] * x[j]
    const err = sigmoid(z) - y
    for (let j = 0; j < w.length; j++) gradW[j] += err * x[j]
    gradB += err
  }
  for (let j = 0; j < w.length; j++) {
    w[j] -= LR * (gradW[j] / N + L2 * w[j])
  }
  b -= LR * (gradB / N)
}

// --- Report fit quality ----------------------------------------------
let correct = 0
let logloss = 0
for (const { x, y } of rows) {
  let z = b
  for (let j = 0; j < w.length; j++) z += w[j] * x[j]
  const p = sigmoid(z)
  if ((p >= 0.5 ? 1 : 0) === y) correct++
  logloss += -(y * Math.log(p + 1e-9) + (1 - y) * Math.log(1 - p + 1e-9))
}

const coefficients = {}
FEATURES.forEach((f, j) => {
  coefficients[f] = Math.round(w[j] * 1e6) / 1e6
})

const model = {
  kind: 'logistic-regression',
  note: 'Fitted offline on synthetic data by scripts/train-risk-model.mjs. Coefficients are odds-ratios in log space. Illustrative only — no real borrower data was used.',
  features: FEATURES,
  intercept: Math.round(b * 1e6) / 1e6,
  coefficients,
  training: {
    seed: 20260815,
    samples: N,
    positives,
    iterations: ITERS,
    learningRate: LR,
    l2: L2,
    trainAccuracy: Math.round((correct / N) * 1000) / 1000,
    trainLogLoss: Math.round((logloss / N) * 1000) / 1000,
  },
}

const outPath = join(
  dirname(fileURLToPath(import.meta.url)),
  '..',
  'src',
  'data',
  'riskModel.json',
)
writeFileSync(outPath, JSON.stringify(model, null, 2) + '\n')

console.log('Trained logistic regression on', N, 'synthetic rows')
console.log('  positives:', positives, `(${Math.round((positives / N) * 100)}%)`)
console.log('  train accuracy:', model.training.trainAccuracy)
console.log('  train log-loss:', model.training.trainLogLoss)
console.log('  intercept:', model.intercept)
console.log('  coefficients:', coefficients)
console.log('written to', outPath)
