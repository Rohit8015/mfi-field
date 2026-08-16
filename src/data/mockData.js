// All data in this prototype is hard-coded. There is no backend, no API and no
// device access — the camera, GPS, fingerprint reader, SMS and notifications
// are all simulated so the flow can be demonstrated end to end.
//
// Translatable strings are stored as { en, hi } pairs and resolved at render
// time with the L() helper from i18n. Numbers, currency, coordinates, Aadhaar
// masks and filenames are language-neutral and stay as plain strings.

import riskModel from './riskModel.json'

export { riskModel }

export const app = {
  name: 'MFI FieldGuard',
  tagline: 'Loan Verification & Risk Assessment',
  version: 'Prototype v1.0  |  Design Thinking — Group C4',
}

export const borrower = {
  initials: 'SD',
  name: { en: 'Savita Devi', hi: 'सविता देवी' },
  age: 34,
  aadhaar: 'XXXX-XXXX-4821',
  aadhaarShort: 'XXXX-4821',
  phone: '+91 XXXXX-67890',
  occupation: {
    en: 'Tailoring (self-employed)',
    hi: 'दर्ज़ीगिरी (स्व-रोज़गार)',
  },
  householdIncome: { en: '₹1,80,000/year', hi: '₹1,80,000/वर्ष' },
  customerSince: { en: '2 years', hi: '2 वर्ष' },
}

export const loan = {
  purpose: {
    en: 'Sewing machine for tailoring business',
    hi: 'दर्ज़ी व्यवसाय हेतु सिलाई मशीन',
  },
  purposeShort: { en: 'Sewing machine', hi: 'सिलाई मशीन' },
  assetTypeId: 'sewing',
  amount: '₹60,000',
  tenure: { en: '24 months', hi: '24 महीने' },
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
  activeLoans: { en: '3 (across 2 lenders)', hi: '3 (2 ऋणदाताओं में)' },
  outstanding: '₹1,45,000',
  foir: '48%',
}

// --- Risk model -------------------------------------------------------
// A weighted point model, deliberately not ML at the score layer: a branch
// manager must be able to say WHY a case was flagged (explainable), it must
// survive an RBI fair-lending audit, and a branch only sees a few hundred
// applications a month — nowhere near enough to train on.
//
// Each signal is scored 0-3, multiplied by its weight, then normalised:
//   score = (raw / MAX_RAW) * 10

export const signalDefinitions = [
  { id: 'loanJump', label: { en: 'Loan-size jump', hi: 'ऋण-आकार उछाल' }, weight: 3 },
  {
    id: 'householdLoans',
    label: { en: 'Household loan count', hi: 'घरेलू ऋण संख्या' },
    weight: 2.5,
  },
  { id: 'foir', label: { en: 'FOIR proximity', hi: 'एफओआईआर निकटता' }, weight: 2 },
  {
    id: 'activityMismatch',
    label: { en: 'Activity-amount mismatch', hi: 'गतिविधि-राशि बेमेल' },
    weight: 1.5,
  },
  { id: 'tenure', label: { en: 'Borrower tenure', hi: 'उधारकर्ता अवधि' }, weight: 0.5 },
  {
    id: 'coBorrower',
    label: { en: 'Co-borrower pattern', hi: 'सह-उधारकर्ता प्रवृत्ति' },
    weight: 1.5,
  },
]

export const MAX_RAW = signalDefinitions.reduce(
  (sum, s) => sum + s.weight * 3,
  0,
) // 33

export const thresholds = [
  { band: { en: 'LOW RISK', hi: 'कम जोखिम' }, tone: 'green', max: 3.0 },
  { band: { en: 'MEDIUM RISK', hi: 'मध्यम जोखिम' }, tone: 'amber', max: 6.0 },
  { band: { en: 'HIGH RISK', hi: 'उच्च जोखिम' }, tone: 'red', max: 10 },
]

export function scoreFromSignals(signals) {
  const raw = signalDefinitions.reduce(
    (sum, s) => sum + (signals[s.id] ?? 0) * s.weight,
    0,
  )
  return { raw, score: Math.round((raw / MAX_RAW) * 100) / 10 }
}

// Probabilistic layer: a real logistic-regression model whose coefficients were
// FITTED offline on synthetic data by scripts/train-risk-model.mjs and shipped
// in riskModel.json. The app only applies them, so scoring stays deterministic
// (same signals → same %) and explainable (each coefficient is an odds-ratio in
// log space). No training and no randomness happen at runtime.
//
//   logit = intercept + Σ coefficientᵢ · signalᵢ
//   p     = 1 / (1 + e^(-logit))
const sigmoid = (z) => 1 / (1 + Math.exp(-z))

export function diversionProbability(signals) {
  let logit = riskModel.intercept
  for (const f of riskModel.features) {
    logit += riskModel.coefficients[f] * (signals[f] ?? 0)
  }
  return Math.round(sigmoid(logit) * 100)
}

export function probabilityContributions(signals) {
  return riskModel.features.map((f) => ({
    feature: f,
    label: signalDefinitions.find((s) => s.id === f)?.label ?? f,
    contribution: riskModel.coefficients[f] * (signals[f] ?? 0),
  }))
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
    probability: diversionProbability(signals),
    contributions: probabilityContributions(signals),
    band: threshold.band,
    tone: threshold.tone,
    breakdown: breakdownFromSignals(signals),
    reasons,
    action,
  }
}

export const riskProfiles = {
  high: buildProfile({
    key: 'high',
    label: { en: 'High Risk', hi: 'उच्च जोखिम' },
    signals: {
      loanJump: 3,
      householdLoans: 2,
      foir: 2,
      activityMismatch: 1,
      tenure: 1,
      coBorrower: 0,
    },
    reasons: [
      {
        tone: 'red',
        text: {
          en: 'Loan size 2.4x her previous loan',
          hi: 'ऋण राशि उसके पिछले ऋण की 2.4 गुना',
        },
      },
      {
        tone: 'red',
        text: {
          en: '3 active household loans (above threshold of 2)',
          hi: '3 सक्रिय घरेलू ऋण (2 की सीमा से अधिक)',
        },
      },
      {
        tone: 'amber',
        text: {
          en: 'Household FOIR at 48% (close to 50% RBI cap)',
          hi: 'घरेलू एफओआईआर 48% (50% RBI सीमा के निकट)',
        },
      },
      {
        tone: 'amber',
        text: {
          en: 'Loan amount slightly high for a tailoring unit',
          hi: 'दर्ज़ी इकाई हेतु ऋण राशि कुछ अधिक',
        },
      },
      {
        tone: 'green',
        text: {
          en: 'CIBIL score: 680 (acceptable)',
          hi: 'सिबिल स्कोर: 680 (स्वीकार्य)',
        },
      },
    ],
    action: {
      tone: 'red',
      title: {
        en: 'Enhanced verification required',
        hi: 'उन्नत सत्यापन आवश्यक',
      },
      body: {
        en: 'This application has been flagged for branch manager review',
        hi: 'यह आवेदन शाखा प्रबंधक समीक्षा हेतु चिह्नित किया गया है',
      },
      cta: { en: 'Send to Branch Manager', hi: 'शाखा प्रबंधक को भेजें' },
      to: '/manager-review',
    },
  }),
  medium: buildProfile({
    key: 'medium',
    label: { en: 'Medium Risk', hi: 'मध्यम जोखिम' },
    signals: {
      loanJump: 2,
      householdLoans: 1,
      foir: 2,
      activityMismatch: 2,
      tenure: 1,
      coBorrower: 0,
    },
    reasons: [
      {
        tone: 'amber',
        text: { en: 'Loan 1.6x previous loan', hi: 'ऋण पिछले ऋण का 1.6 गुना' },
      },
      {
        tone: 'amber',
        text: {
          en: '2 active household loans (at threshold)',
          hi: '2 सक्रिय घरेलू ऋण (सीमा पर)',
        },
      },
      {
        tone: 'amber',
        text: {
          en: 'Household FOIR at 43% (below 50% RBI cap)',
          hi: 'घरेलू एफओआईआर 43% (50% RBI सीमा से कम)',
        },
      },
      {
        tone: 'green',
        text: { en: 'CIBIL score: 712 (good)', hi: 'सिबिल स्कोर: 712 (अच्छा)' },
      },
    ],
    action: {
      tone: 'amber',
      title: { en: 'Asset verification advised', hi: 'संपत्ति सत्यापन सलाहित' },
      body: {
        en: 'Sanction may proceed, with a post-disbursement asset check auto-scheduled at the next home visit',
        hi: 'स्वीकृति आगे बढ़ सकती है, अगले घर दौरे पर वितरण-पश्चात संपत्ति जाँच स्वतः निर्धारित',
      },
      cta: {
        en: 'Approve with asset verification',
        hi: 'संपत्ति सत्यापन के साथ स्वीकृत करें',
      },
      to: '/manager-review',
    },
  }),
  low: buildProfile({
    key: 'low',
    label: { en: 'Low Risk', hi: 'कम जोखिम' },
    signals: {
      loanJump: 1,
      householdLoans: 0,
      foir: 1,
      activityMismatch: 1,
      tenure: 1,
      coBorrower: 0,
    },
    reasons: [
      {
        tone: 'green',
        text: {
          en: 'Loan 1.3x previous loan (normal progression)',
          hi: 'ऋण पिछले ऋण का 1.3 गुना (सामान्य वृद्धि)',
        },
      },
      {
        tone: 'green',
        text: {
          en: 'CIBIL score: 761 (excellent)',
          hi: 'सिबिल स्कोर: 761 (उत्कृष्ट)',
        },
      },
    ],
    action: {
      tone: 'green',
      title: {
        en: 'No diversion indicators found',
        hi: 'कोई डायवर्ज़न संकेत नहीं मिला',
      },
      body: {
        en: 'Standard sanction process applies — no extra step',
        hi: 'मानक स्वीकृति प्रक्रिया लागू — कोई अतिरिक्त चरण नहीं',
      },
      cta: { en: 'Proceed to sanction', hi: 'स्वीकृति हेतु आगे बढ़ें' },
      to: '/manager-review',
    },
  }),
}

export const officerNote = {
  en: "Borrower's husband was present during KYC and appeared to be directing the conversation. Loan size is significantly larger than her previous ₹25,000 loan.",
  hi: 'केवाईसी के दौरान उधारकर्ता का पति उपस्थित था और बातचीत को निर्देशित करता प्रतीत हुआ। ऋण राशि उसके पिछले ₹25,000 ऋण से काफ़ी बड़ी है।',
}

export const visitDate = '15 Aug 2026'

export const visits = [
  {
    id: 1,
    name: { en: 'Meera Kumari', hi: 'मीरा कुमारी' },
    task: { en: 'EMI collection', hi: 'ईएमआई वसूली' },
    time: '9:30 AM',
    status: 'done',
  },
  {
    id: 2,
    name: { en: 'Priya Singh', hi: 'प्रिया सिंह' },
    task: { en: 'New KYC', hi: 'नई केवाईसी' },
    time: '11:00 AM',
    status: 'done',
  },
  {
    id: 3,
    name: { en: 'Savita Devi', hi: 'सविता देवी' },
    task: {
      en: 'Asset Verification (flagged)',
      hi: 'संपत्ति सत्यापन (चिह्नित)',
    },
    time: '2:00 PM',
    status: 'pending',
    flagged: true,
    to: '/verify-asset',
  },
  {
    id: 4,
    name: { en: 'Anita Yadav', hi: 'अनिता यादव' },
    task: { en: 'Follow-up', hi: 'अनुवर्ती' },
    time: '3:30 PM',
    status: 'upcoming',
  },
  {
    id: 5,
    name: { en: 'Rekha Sharma', hi: 'रेखा शर्मा' },
    task: { en: 'EMI collection', hi: 'ईएमआई वसूली' },
    time: '4:30 PM',
    status: 'upcoming',
  },
]

export const gps = {
  match: {
    current: '19.0422°N, 72.8826°E',
    registered: '19.0419°N, 72.8830°E',
    distance: '35m',
    ok: true,
  },
  mismatch: {
    current: '19.0631°N, 72.8994°E',
    registered: '19.0419°N, 72.8830°E',
    distance: '2.3km',
    ok: false,
  },
}

export const photo = {
  filename: 'sewing_machine_savita_01.jpg',
  timestamp: '15 Aug 2026, 2:14 PM',
}

export const selfie = {
  filename: 'officer_selfie_savita_01.jpg',
  timestamp: '15 Aug 2026, 2:15 PM',
}

export const fingerprint = {
  match: {
    confidence: '97.3%',
    title: {
      en: 'Fingerprint MATCH — 97.3% confidence',
      hi: 'फ़िंगरप्रिंट मेल — 97.3% विश्वास',
    },
    banner: {
      en: 'Operator confirmed as KYC applicant',
      hi: 'संचालक केवाईसी आवेदक के रूप में पुष्ट',
    },
  },
  mismatch: {
    title: {
      en: 'Fingerprint MISMATCH — different person detected',
      hi: 'फ़िंगरप्रिंट बेमेल — भिन्न व्यक्ति पाया गया',
    },
    banner: {
      en: 'Operator does NOT match KYC applicant',
      hi: 'संचालक केवाईसी आवेदक से मेल नहीं खाता',
    },
    detail: {
      en: 'The person operating the sewing machine is not Savita Devi',
      hi: 'सिलाई मशीन चला रहा व्यक्ति सविता देवी नहीं है',
    },
  },
}

export const completionTime = '15 Aug 2026, 2:17 PM'

// Labels come from the string dictionary at render time; tone keys the label.
export const dashboardStats = [
  { count: 12, tone: 'green' },
  { count: 3, tone: 'amber' },
  { count: 2, tone: 'red' },
]

export const riskTrend = [
  { value: 4.2 },
  { value: 5.1 },
  { value: 6.3 },
  { value: 7.0, rising: true },
]

export const dashboardActivity = [
  {
    id: 'savita',
    name: { en: 'Savita Devi', hi: 'सविता देवी' },
    purpose: { en: 'Sewing machine', hi: 'सिलाई मशीन' },
    date: '15 Aug',
    status: 'escalated',
    statusLabel: {
      en: 'Escalated (operator mismatch)',
      hi: 'भेजा गया (संचालक बेमेल)',
    },
    expandable: true,
    detail: {
      photo,
      reason: {
        en: 'Operator mismatch: different person detected at business location',
        hi: 'संचालक बेमेल: व्यवसाय स्थल पर भिन्न व्यक्ति पाया गया',
      },
      note: {
        en: 'Field officer note: Husband appeared to be operating the machine',
        hi: 'फ़ील्ड अधिकारी टिप्पणी: पति मशीन चलाता प्रतीत हुआ',
      },
    },
  },
  {
    id: 'kavita',
    name: { en: 'Kavita Rani', hi: 'कविता रानी' },
    purpose: { en: 'Vegetable cart', hi: 'सब्ज़ी ठेला' },
    date: '13 Aug',
    status: 'escalated',
    statusLabel: {
      en: 'Escalated (asset not found)',
      hi: 'भेजा गया (संपत्ति नहीं मिली)',
    },
  },
  {
    id: 'meera',
    name: { en: 'Meera Kumari', hi: 'मीरा कुमारी' },
    purpose: { en: 'Tea stall inventory', hi: 'चाय स्टॉल सामग्री' },
    date: '14 Aug',
    status: 'verified',
  },
  {
    id: 'priya',
    name: { en: 'Priya Singh', hi: 'प्रिया सिंह' },
    purpose: { en: 'Dairy cattle', hi: 'डेयरी पशु' },
    date: '14 Aug',
    status: 'verified',
  },
  {
    id: 'anita',
    name: { en: 'Anita Yadav', hi: 'अनिता यादव' },
    purpose: { en: 'Embroidery machine', hi: 'कढ़ाई मशीन' },
    date: '12 Aug',
    status: 'verified',
  },
  {
    id: 'rekha',
    name: { en: 'Rekha Sharma', hi: 'रेखा शर्मा' },
    purpose: { en: 'Grocery stock', hi: 'किराना स्टॉक' },
    date: '12 Aug',
    status: 'verified',
  },
  {
    id: 'sunita',
    name: { en: 'Sunita Pal', hi: 'सुनीता पाल' },
    purpose: { en: 'Beauty parlour kit', hi: 'ब्यूटी पार्लर किट' },
    date: '11 Aug',
    status: 'verified',
  },
]

export const screens = [
  { n: 0, label: { en: 'Login', hi: 'लॉगिन' }, to: '/login' },
  { n: 1, label: { en: 'Application', hi: 'आवेदन' }, to: '/' },
  { n: 2, label: { en: 'Risk Score', hi: 'जोखिम स्कोर' }, to: '/risk-score' },
  { n: 3, label: { en: 'Manager Review', hi: 'प्रबंधक समीक्षा' }, to: '/manager-review' },
  { n: 4, label: { en: 'Task List', hi: 'कार्य सूची' }, to: '/tasks' },
  { n: 5, label: { en: 'Asset Check', hi: 'संपत्ति जाँच' }, to: '/verify-asset' },
  { n: 6, label: { en: 'Operator Check', hi: 'संचालक जाँच' }, to: '/verify-operator' },
  { n: 7, label: { en: 'Result', hi: 'परिणाम' }, to: '/verification-result' },
  { n: 8, label: { en: 'Dashboard', hi: 'डैशबोर्ड' }, to: '/dashboard' },
]
