// All data in this prototype is hard-coded. There is no backend, no API and no
// device access — the camera, GPS, fingerprint reader, SMS and notifications
// are all simulated so the flow can be demonstrated end to end.

export const app = {
  name: 'MFI FieldGuard',
  tagline: 'Loan Verification & Risk Assessment',
  version: 'Prototype v1.0  |  Design Thinking — Group C4',
}

export const borrower = {
  initials: 'SD',
  name: 'Savita Devi',
  age: 34,
  aadhaar: 'XXXX-XXXX-4821',
  aadhaarShort: 'XXXX-4821',
  phone: '+91 XXXXX-67890',
  occupation: 'Tailoring (self-employed)',
  householdIncome: '₹1,80,000/year',
  customerSince: '2 years',
}

export const loan = {
  purpose: 'Sewing machine for tailoring business',
  purposeShort: 'Sewing machine',
  assetTypeId: 'sewing',
  amount: '₹60,000',
  tenure: '24 months',
  emi: '₹3,200/month',
  previousLoan: '₹25,000',
}

// Screen 1 timeline — makes the loan-size jump visible before any score.
export const loanHistory = [
  { amount: '₹15K', year: '2023', state: 'verified' },
  { amount: '₹25K', year: '2024', state: 'verified' },
  { amount: '₹60K', year: '2026', state: 'flagged' },
]

export const householdDebt = {
  activeLoans: '3 (across 2 lenders)',
  outstanding: '₹1,45,000',
  foir: '48%',
}

// --- Risk model -------------------------------------------------------
// A weighted point model, deliberately not ML: a branch manager must be able
// to say WHY a case was flagged (explainable), it must survive an RBI
// fair-lending audit, and a branch only sees a few hundred applications a
// month — nowhere near enough to train on.
//
// Each signal is scored 0-3, multiplied by its weight, then normalised:
//   score = (raw / MAX_RAW) * 10

export const signalDefinitions = [
  { id: 'loanJump', label: 'Loan-size jump', weight: 3 },
  { id: 'householdLoans', label: 'Household loan count', weight: 2.5 },
  { id: 'foir', label: 'FOIR proximity', weight: 2 },
  { id: 'activityMismatch', label: 'Activity-amount mismatch', weight: 1.5 },
  { id: 'tenure', label: 'Borrower tenure', weight: 0.5 },
  { id: 'coBorrower', label: 'Co-borrower pattern', weight: 1.5 },
]

export const MAX_RAW = signalDefinitions.reduce(
  (sum, s) => sum + s.weight * 3,
  0,
) // 33

export const thresholds = [
  { band: 'LOW RISK', tone: 'green', max: 3.0 },
  { band: 'MEDIUM RISK', tone: 'amber', max: 6.0 },
  { band: 'HIGH RISK', tone: 'red', max: 10 },
]

export function scoreFromSignals(signals) {
  const raw = signalDefinitions.reduce(
    (sum, s) => sum + (signals[s.id] ?? 0) * s.weight,
    0,
  )
  // Round to one decimal — this is the number the ring displays.
  return { raw, score: Math.round((raw / MAX_RAW) * 100) / 10 }
}

export function breakdownFromSignals(signals) {
  return signalDefinitions.map((s) => ({
    label: s.label,
    value: (signals[s.id] ?? 0) * s.weight,
    max: s.weight * 3,
  }))
}

function buildProfile({ key, label, signals, reasons, action }) {
  const { raw, score } = scoreFromSignals(signals)
  const threshold = thresholds.find((t) => score <= t.max)
  return {
    key,
    label,
    signals,
    raw,
    score,
    band: threshold.band,
    tone: threshold.tone,
    breakdown: breakdownFromSignals(signals),
    reasons,
    action,
  }
}

// Screen 2 carries all three bands so an evaluator can see every state
// without restarting the flow. Savita is the high-risk demo case: raw 20 of a
// possible 33, which lands just over the 6.0 line — a borderline case rather
// than an obvious fraud.
export const riskProfiles = {
  high: buildProfile({
    key: 'high',
    label: 'High Risk',
    signals: {
      loanJump: 3, // ₹60K against a previous ₹25K = 2.4x
      householdLoans: 2, // three active
      foir: 2, // 48%
      activityMismatch: 1, // a ₹60K sewing machine is slightly high
      tenure: 1, // customer 2 years
      coBorrower: 0, // no second applicant in the household
    },
    reasons: [
      { tone: 'red', text: 'Loan size 2.4x her previous loan' },
      { tone: 'red', text: '3 active household loans (above threshold of 2)' },
      { tone: 'amber', text: 'Household FOIR at 48% (close to 50% RBI cap)' },
      { tone: 'amber', text: 'Loan amount slightly high for a tailoring unit' },
      { tone: 'green', text: 'CIBIL score: 680 (acceptable)' },
    ],
    action: {
      tone: 'red',
      title: 'Enhanced verification required',
      body: 'This application has been flagged for branch manager review',
      cta: 'Send to Branch Manager',
      to: '/manager-review',
    },
  }),
  medium: buildProfile({
    key: 'medium',
    label: 'Medium Risk',
    signals: {
      loanJump: 2, // 1.6x previous
      householdLoans: 1, // two active
      foir: 2, // 43%
      activityMismatch: 2, // high for the stated activity
      tenure: 1, // customer 2 years
      coBorrower: 0,
    },
    reasons: [
      { tone: 'amber', text: 'Loan 1.6x previous loan' },
      { tone: 'amber', text: '2 active household loans (at threshold)' },
      { tone: 'amber', text: 'Household FOIR at 43% (below 50% RBI cap)' },
      { tone: 'green', text: 'CIBIL score: 712 (good)' },
    ],
    action: {
      tone: 'amber',
      title: 'Asset verification advised',
      body: 'Sanction may proceed, with a post-disbursement asset check auto-scheduled at the next home visit',
      cta: 'Approve with asset verification',
      to: '/manager-review',
    },
  }),
  low: buildProfile({
    key: 'low',
    label: 'Low Risk',
    signals: {
      loanJump: 1, // 1.3x previous
      householdLoans: 0, // one active
      foir: 1, // 32%
      activityMismatch: 1,
      tenure: 1,
      coBorrower: 0,
    },
    reasons: [
      { tone: 'green', text: 'Loan 1.3x previous loan (normal progression)' },
      { tone: 'green', text: 'CIBIL score: 761 (excellent)' },
    ],
    action: {
      tone: 'green',
      title: 'No diversion indicators found',
      body: 'Standard sanction process applies — no extra step',
      cta: 'Proceed to sanction',
      to: '/manager-review',
    },
  }),
}

export const officerNote =
  "Borrower's husband was present during KYC and appeared to be directing the conversation. Loan size is significantly larger than her previous ₹25,000 loan."

export const visitDate = '15 Aug 2026'

export const visits = [
  {
    id: 1,
    name: 'Meera Kumari',
    task: 'EMI collection',
    time: '9:30 AM',
    status: 'done',
  },
  {
    id: 2,
    name: 'Priya Singh',
    task: 'New KYC',
    time: '11:00 AM',
    status: 'done',
  },
  {
    id: 3,
    name: 'Savita Devi',
    task: 'Asset Verification (flagged)',
    time: '2:00 PM',
    status: 'pending',
    flagged: true,
    to: '/verify-asset',
  },
  {
    id: 4,
    name: 'Anita Yadav',
    task: 'Follow-up',
    time: '3:30 PM',
    status: 'upcoming',
  },
  {
    id: 5,
    name: 'Rekha Sharma',
    task: 'EMI collection',
    time: '4:30 PM',
    status: 'upcoming',
  },
]

export const gps = {
  match: {
    current: '19.0422°N, 72.8826°E',
    registered: '19.0419°N, 72.8830°E',
    distance: '35m',
    verdict: 'Location matches',
    ok: true,
  },
  mismatch: {
    current: '19.0631°N, 72.8994°E',
    registered: '19.0419°N, 72.8830°E',
    distance: '2.3km',
    verdict: 'Location does NOT match — 2.3km away',
    ok: false,
  },
}

export const photo = {
  filename: 'sewing_machine_savita_01.jpg',
  timestamp: '15 Aug 2026, 2:14 PM',
}

// The selfie exists to stop the check being gamed: an officer could otherwise
// photograph any machine anywhere.
export const selfie = {
  filename: 'officer_selfie_savita_01.jpg',
  timestamp: '15 Aug 2026, 2:15 PM',
}

export const fingerprint = {
  match: {
    confidence: '97.3%',
    title: 'Fingerprint MATCH — 97.3% confidence',
    banner: 'Operator confirmed as KYC applicant',
  },
  mismatch: {
    title: 'Fingerprint MISMATCH — different person detected',
    banner: 'Operator does NOT match KYC applicant',
    detail: 'The person operating the sewing machine is not Savita Devi',
  },
}

export const completionTime = '15 Aug 2026, 2:17 PM'

export const dashboardStats = [
  { label: 'Verified', count: 12, tone: 'green' },
  { label: 'Pending', count: 3, tone: 'amber' },
  { label: 'Escalated', count: 2, tone: 'red' },
]

// Screen 8 trend: a climbing branch average means something systemic, not one
// bad case.
export const riskTrend = [
  { label: 'Week 1', value: 4.2 },
  { label: 'Week 2', value: 5.1 },
  { label: 'Week 3', value: 6.3 },
  { label: 'Week 4', value: 7.0, rising: true },
]

export const dashboardActivity = [
  {
    id: 'savita',
    name: 'Savita Devi',
    purpose: 'Sewing machine',
    date: '15 Aug',
    status: 'escalated',
    statusLabel: 'Escalated (operator mismatch)',
    expandable: true,
    detail: {
      photo,
      reason:
        'Operator mismatch: different person detected at business location',
      note: 'Field officer note: Husband appeared to be operating the machine',
    },
  },
  {
    id: 'kavita',
    name: 'Kavita Rani',
    purpose: 'Vegetable cart',
    date: '13 Aug',
    status: 'escalated',
    statusLabel: 'Escalated (asset not found)',
  },
  {
    id: 'meera',
    name: 'Meera Kumari',
    purpose: 'Tea stall inventory',
    date: '14 Aug',
    status: 'verified',
    statusLabel: 'Verified',
  },
  {
    id: 'priya',
    name: 'Priya Singh',
    purpose: 'Dairy cattle',
    date: '14 Aug',
    status: 'verified',
    statusLabel: 'Verified',
  },
  {
    id: 'anita',
    name: 'Anita Yadav',
    purpose: 'Embroidery machine',
    date: '12 Aug',
    status: 'verified',
    statusLabel: 'Verified',
  },
  {
    id: 'rekha',
    name: 'Rekha Sharma',
    purpose: 'Grocery stock',
    date: '12 Aug',
    status: 'verified',
    statusLabel: 'Verified',
  },
  {
    id: 'sunita',
    name: 'Sunita Pal',
    purpose: 'Beauty parlour kit',
    date: '11 Aug',
    status: 'verified',
    statusLabel: 'Verified',
  },
]

export const screens = [
  { n: 0, label: 'Login', to: '/login' },
  { n: 1, label: 'Application', to: '/' },
  { n: 2, label: 'Risk Score', to: '/risk-score' },
  { n: 3, label: 'Manager Review', to: '/manager-review' },
  { n: 4, label: 'Task List', to: '/tasks' },
  { n: 5, label: 'Asset Check', to: '/verify-asset' },
  { n: 6, label: 'Operator Check', to: '/verify-operator' },
  { n: 7, label: 'Result', to: '/verification-result' },
  { n: 8, label: 'Dashboard', to: '/dashboard' },
]
