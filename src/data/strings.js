// UI string dictionary. Every user-visible interface label lives here keyed by
// a stable id, with an English and Hindi variant. Domain acronyms are kept in
// their common Indian-app forms; ₹, digits, coordinates and filenames are not
// translated.

export const STRINGS = {
  // --- App / chrome ---------------------------------------------------
  appName: { en: 'MFI FieldGuard', hi: 'MFI फ़ील्डगार्ड' },
  tagline: {
    en: 'Loan Verification & Risk Assessment',
    hi: 'ऋण सत्यापन और जोखिम आकलन',
  },
  version: {
    en: 'Prototype v1.0  |  Design Thinking — Group C4',
    hi: 'प्रोटोटाइप v1.0  |  डिज़ाइन थिंकिंग — ग्रुप C4',
  },
  roleBadgeManager: { en: 'Branch Manager', hi: 'शाखा प्रबंधक' },
  back: { en: 'Go back', hi: 'वापस जाएँ' },
  jumpToScreen: { en: 'Jump to screen', hi: 'स्क्रीन पर जाएँ' },

  // --- Splash ---------------------------------------------------------
  loginOfficer: { en: 'Login as Field Officer', hi: 'फ़ील्ड अधिकारी के रूप में लॉगिन' },
  loginManager: { en: 'Login as Branch Manager', hi: 'शाखा प्रबंधक के रूप में लॉगिन' },
  officerCaption: {
    en: 'Applications, home visits, asset verification',
    hi: 'आवेदन, घर का दौरा, संपत्ति सत्यापन',
  },
  managerCaption: {
    en: 'Flagged reviews and branch dashboard',
    hi: 'चिह्नित समीक्षाएँ और शाखा डैशबोर्ड',
  },

  // --- Screen 1: Loan summary ----------------------------------------
  s1Title: { en: 'New Loan Application', hi: 'नया ऋण आवेदन' },
  s1Subtitle: { en: 'KYC completed', hi: 'केवाईसी पूर्ण' },
  age: { en: 'Age', hi: 'आयु' },
  aadhaar: { en: 'Aadhaar', hi: 'आधार' },
  occupation: { en: 'Occupation', hi: 'व्यवसाय' },
  householdIncome: { en: 'Household income', hi: 'घरेलू आय' },
  customerSince: { en: 'Customer since', hi: 'ग्राहक अवधि' },
  loanDetails: { en: 'Loan details', hi: 'ऋण विवरण' },
  purpose: { en: 'Purpose', hi: 'उद्देश्य' },
  amountRequested: { en: 'Amount requested', hi: 'माँगी गई राशि' },
  tenure: { en: 'Tenure', hi: 'अवधि' },
  emiEstimated: { en: 'EMI (estimated)', hi: 'ईएमआई (अनुमानित)' },
  borrowingHistory: { en: 'Borrowing history', hi: 'उधार इतिहास' },
  timelineNote: {
    en: 'Current request is 2.4x her last loan — the single largest contributor to the risk score.',
    hi: 'वर्तमान माँग उसके पिछले ऋण की 2.4 गुना है — जोखिम स्कोर में सबसे बड़ा योगदानकर्ता।',
  },
  flagged: { en: 'Flagged', hi: 'चिह्नित' },
  householdDebtSummary: { en: 'Household debt summary', hi: 'घरेलू ऋण सारांश' },
  activeMfiLoans: { en: 'Active MFI loans', hi: 'सक्रिय MFI ऋण' },
  totalOutstanding: { en: 'Total outstanding', hi: 'कुल बकाया' },
  householdFoir: { en: 'Household FOIR', hi: 'घरेलू एफओआईआर' },
  runRiskCheck: { en: 'Run Diversion-Risk Check', hi: 'डायवर्ज़न-जोखिम जाँच चलाएँ' },

  // --- Screen 2: Risk score ------------------------------------------
  s2Title: { en: 'Diversion-Risk Assessment', hi: 'डायवर्ज़न-जोखिम आकलन' },
  s2Subtitle: {
    en: 'Auto-scored from KYC + bureau data',
    hi: 'केवाईसी + ब्यूरो डेटा से स्वतः स्कोर',
  },
  outOf10: { en: 'out of 10', hi: '10 में से' },
  weightedModelRaw: { en: 'Weighted model · raw', hi: 'भारित मॉडल · कच्चा' },
  ofPoints: { en: 'of', hi: 'में से' },
  points: { en: 'points', hi: 'अंक' },
  modeledLikelihood: {
    en: 'Modeled likelihood of diversion',
    hi: 'डायवर्ज़न की अनुमानित संभावना',
  },
  probabilityShort: { en: 'PROBABILITY', hi: 'संभावना' },
  deterministicProbability: {
    en: 'Deterministic probability',
    hi: 'नियतात्मक संभावना',
  },
  gaugeLow: { en: 'LOW', hi: 'कम' },
  gaugeHigh: { en: 'HIGH', hi: 'उच्च' },
  modelCaption: {
    en: 'Logistic regression on the six signals',
    hi: 'छह संकेतों पर लॉजिस्टिक रिग्रेशन',
  },
  syntheticCases: { en: 'synthetic cases', hi: 'कृत्रिम मामले' },
  trainAccuracy: { en: 'train accuracy', hi: 'प्रशिक्षण सटीकता' },
  modelCaptionTail: {
    en: 'Deterministic and explainable — coefficients are fixed. Dashed line marks 50%.',
    hi: 'नियतात्मक और व्याख्येय — गुणांक निश्चित हैं। बिंदीदार रेखा 50% दर्शाती है।',
  },
  whyThisScore: { en: 'Why this score?', hi: 'यह स्कोर क्यों?' },
  noFlags: {
    en: 'No diversion-risk flags raised on this application.',
    hi: 'इस आवेदन पर कोई डायवर्ज़न-जोखिम चिह्न नहीं उठा।',
  },
  scoreBreakdown: { en: 'Score breakdown', hi: 'स्कोर विश्लेषण' },
  scoreBreakdownNote: {
    en: 'Six signals, each scored 0–3 and weighted. Explainable by design — a manager must be able to say exactly why a case was flagged.',
    hi: 'छह संकेत, प्रत्येक 0–3 पर स्कोर और भारित। डिज़ाइन से व्याख्येय — प्रबंधक को यह बताने में सक्षम होना चाहिए कि मामला क्यों चिह्नित हुआ।',
  },
  bandsLegend: {
    en: 'Bands: 0–3.0 low · 3.1–6.0 medium · 6.1–10 high',
    hi: 'श्रेणियाँ: 0–3.0 कम · 3.1–6.0 मध्यम · 6.1–10 उच्च',
  },

  // --- Screen 3: Manager review --------------------------------------
  s3Title: { en: 'Flagged Application Review', hi: 'चिह्नित आवेदन समीक्षा' },
  s3Subtitle: { en: 'Pre-sanction decision', hi: 'स्वीकृति-पूर्व निर्णय' },
  score: { en: 'Score', hi: 'स्कोर' },
  amount: { en: 'Amount', hi: 'राशि' },
  riskReasons: { en: 'Risk reasons', hi: 'जोखिम कारण' },
  officerNote: { en: "Field officer's note", hi: 'फ़ील्ड अधिकारी की टिप्पणी' },
  approveSchedule: {
    en: 'Approve — Schedule Asset Verification',
    hi: 'स्वीकृत करें — संपत्ति सत्यापन निर्धारित करें',
  },
  returnForInfo: {
    en: 'Return for More Information',
    hi: 'अधिक जानकारी हेतु लौटाएँ',
  },
  toastScheduled: {
    en: 'Asset verification scheduled for next home visit',
    hi: 'अगले घर दौरे हेतु संपत्ति सत्यापन निर्धारित',
  },
  toastReturned: {
    en: 'Returned to field officer',
    hi: 'फ़ील्ड अधिकारी को लौटाया गया',
  },

  // --- Screen 4: Task list -------------------------------------------
  s4Title: { en: "Today's Visits", hi: 'आज के दौरे' },
  demo: { en: 'Demo', hi: 'डेमो' },
  todaysList: { en: "Today's list", hi: 'आज की सूची' },
  noFlaggedCases: { en: 'No flagged cases', hi: 'कोई चिह्नित मामला नहीं' },
  visitsSummary: {
    en: '5 visits scheduled  |  1 asset verification pending',
    hi: '5 दौरे निर्धारित  |  1 संपत्ति सत्यापन लंबित',
  },
  statusDone: { en: 'Done', hi: 'पूर्ण' },
  statusPending: { en: 'Pending', hi: 'लंबित' },
  statusUpcoming: { en: 'Upcoming', hi: 'आगामी' },
  emptyTitle: {
    en: 'No pending verifications today ✅',
    hi: 'आज कोई लंबित सत्यापन नहीं ✅',
  },
  emptyBody: {
    en: 'All cases verified this week. Great work!',
    hi: 'इस सप्ताह सभी मामले सत्यापित। बढ़िया काम!',
  },

  // --- Screen 5: Asset verify ----------------------------------------
  s5Title: { en: 'Asset Verification', hi: 'संपत्ति सत्यापन' },
  s5Subtitle: { en: 'Home visit · 2:00 PM', hi: 'घर दौरा · 2:00 PM' },
  stepLocationPhoto: { en: 'Location & Asset Photo', hi: 'स्थान और संपत्ति फ़ोटो' },
  stepOperatorCheck: { en: 'Operator Check', hi: 'संचालक जाँच' },
  stepResult: { en: 'Result', hi: 'परिणाम' },
  locationCapture: { en: 'Location auto-capture', hi: 'स्थान स्वतः-कैप्चर' },
  demoToggle: { en: 'Demo: toggle', hi: 'डेमो: बदलें' },
  current: { en: 'Current', hi: 'वर्तमान' },
  registeredAddress: { en: 'Registered address', hi: 'पंजीकृत पता' },
  distance: { en: 'Distance', hi: 'दूरी' },
  locationMatches: { en: 'Location matches', hi: 'स्थान मेल खाता है' },
  locationNoMatch: {
    en: 'Location does NOT match — 2.3km away',
    hi: 'स्थान मेल नहीं खाता — 2.3 किमी दूर',
  },
  assetTypeVerifying: {
    en: 'Asset type being verified',
    hi: 'सत्यापित की जा रही संपत्ति का प्रकार',
  },
  tapPhotographAsset: {
    en: 'Tap to photograph the funded asset',
    hi: 'वित्तपोषित संपत्ति की फ़ोटो लेने हेतु टैप करें',
  },
  ensureAsset: {
    en: 'Ensure the {asset} is visible and clearly identifiable',
    hi: 'सुनिश्चित करें कि {asset} स्पष्ट रूप से दिखाई एवं पहचान योग्य हो',
  },
  captured: { en: 'Captured', hi: 'कैप्चर किया' },
  retake: { en: 'Retake', hi: 'फिर लें' },
  takeSelfie: {
    en: 'Take a verification selfie with the borrower',
    hi: 'उधारकर्ता के साथ सत्यापन सेल्फ़ी लें',
  },
  selfieCaption: {
    en: 'Front camera · confirms the officer was at the asset location',
    hi: 'फ्रंट कैमरा · पुष्टि करता है कि अधिकारी संपत्ति स्थल पर था',
  },
  verifyOperator: { en: 'Verify Operator Identity', hi: 'संचालक पहचान सत्यापित करें' },

  // --- Screen 6: Operator verify -------------------------------------
  s6Title: { en: 'Operator Verification', hi: 'संचालक सत्यापन' },
  s6Subtitle: {
    en: 'Confirm the borrower runs the business',
    hi: 'पुष्टि करें कि उधारकर्ता व्यवसाय चलाती है',
  },
  match: { en: 'Match', hi: 'मेल' },
  mismatch: { en: 'Mismatch', hi: 'बेमेल' },
  kycRecord: { en: 'KYC Record', hi: 'केवाईसी रिकॉर्ड' },
  personPresent: { en: 'Person Present', hi: 'उपस्थित व्यक्ति' },
  awaitingScan: { en: 'Awaiting scan', hi: 'स्कैन प्रतीक्षित' },
  analyzing: { en: 'ANALYZING…', hi: 'विश्लेषण हो रहा…' },
  unknownPerson: { en: 'Unknown person', hi: 'अज्ञात व्यक्ति' },
  liveBiometric: { en: 'Live biometric', hi: 'लाइव बायोमेट्रिक' },
  scanFingerprint: { en: 'Scan Fingerprint', hi: 'फ़िंगरप्रिंट स्कैन करें' },
  scanning: { en: 'Scanning…', hi: 'स्कैन हो रहा…' },
  completeVerification: { en: 'Complete Verification', hi: 'सत्यापन पूर्ण करें' },
  escalate: { en: 'Escalate to Branch Manager', hi: 'शाखा प्रबंधक को भेजें' },
  rescan: { en: 'Rescan', hi: 'पुनः स्कैन' },

  // --- Screen 7: Result ----------------------------------------------
  s7VerifiedTitle: { en: 'Verification Complete ✅', hi: 'सत्यापन पूर्ण ✅' },
  s7FailedTitle: { en: '⚠️ Verification Failed', hi: '⚠️ सत्यापन विफल' },
  capturedPhoto: { en: 'Captured photo', hi: 'ली गई फ़ोटो' },
  statedPurpose: { en: 'Stated purpose', hi: 'घोषित उद्देश्य' },
  systemAudit: { en: 'System Verification Audit', hi: 'सिस्टम सत्यापन ऑडिट' },
  sanctioned: { en: 'SANCTIONED', hi: 'स्वीकृत' },
  fieldReality: { en: 'FIELD REALITY', hi: 'क्षेत्र वास्तविकता' },
  vsMatch: { en: 'MATCH', hi: 'मेल' },
  vsMismatch: { en: 'MISMATCH', hi: 'बेमेल' },
  aadhaarVerified: { en: 'Aadhaar verified', hi: 'आधार सत्यापित' },
  nonBorrower: { en: 'Non-borrower present', hi: 'गैर-उधारकर्ता उपस्थित' },
  photoLabel: { en: 'PHOTO', hi: 'फ़ोटो' },
  assetPresent: { en: 'Asset present', hi: 'संपत्ति मौजूद' },
  verified: { en: 'Verified', hi: 'सत्यापित' },
  locationMatch: { en: 'Location match', hi: 'स्थान मेल' },
  locationVerified: {
    en: 'Verified (35m from registered address)',
    hi: 'सत्यापित (पंजीकृत पते से 35 मी)',
  },
  locationMismatchVal: {
    en: 'MISMATCH — 2.3km away',
    hi: 'बेमेल — 2.3 किमी दूर',
  },
  operatorMatch: { en: 'Operator match', hi: 'संचालक मेल' },
  operatorMismatchVal: {
    en: 'MISMATCH — Different person operating the asset',
    hi: 'बेमेल — संपत्ति कोई अन्य व्यक्ति चला रहा',
  },
  operatorVerifiedVal: {
    en: 'Verified (97.3% confidence)',
    hi: 'सत्यापित (97.3% विश्वास)',
  },
  photoCaptured: { en: 'Photo captured', hi: 'फ़ोटो ली गई' },
  statusVerified: {
    en: 'Loan file status: VERIFIED — No diversion detected',
    hi: 'ऋण फ़ाइल स्थिति: सत्यापित — कोई डायवर्ज़न नहीं मिला',
  },
  statusEscalated: {
    en: 'ESCALATED to branch manager — Reason: Operator mismatch',
    hi: 'शाखा प्रबंधक को भेजा गया — कारण: संचालक बेमेल',
  },
  managerNotified: {
    en: 'The branch manager has been notified',
    hi: 'शाखा प्रबंधक को सूचित कर दिया गया',
  },
  completed: { en: 'Completed', hi: 'पूर्ण हुआ' },
  backToTaskList: { en: 'Back to Task List', hi: 'कार्य सूची पर लौटें' },
  viewDashboard: { en: 'View branch dashboard', hi: 'शाखा डैशबोर्ड देखें' },
  smsSentTo: { en: 'SMS sent to', hi: 'एसएमएस भेजा गया' },
  smsVerified: {
    en: 'Your loan verification for {asset} has been completed. Status: Verified ✅. Thank you',
    hi: 'आपके {asset} हेतु ऋण सत्यापन पूर्ण हो गया है। स्थिति: सत्यापित ✅। धन्यवाद',
  },
  smsEscalated: {
    en: 'Your loan verification for {asset} needs a follow-up visit. Our branch team will contact you.',
    hi: 'आपके {asset} हेतु ऋण सत्यापन के लिए अनुवर्ती दौरा आवश्यक है। हमारी शाखा टीम आपसे संपर्क करेगी।',
  },

  // --- Screen 8: Dashboard -------------------------------------------
  s8Title: { en: 'Branch Dashboard', hi: 'शाखा डैशबोर्ड' },
  s8Subtitle: { en: 'Verification overview', hi: 'सत्यापन अवलोकन' },
  statVerified: { en: 'Verified', hi: 'सत्यापित' },
  statPending: { en: 'Pending', hi: 'लंबित' },
  statEscalated: { en: 'Escalated', hi: 'भेजे गए' },
  riskTrendTitle: {
    en: 'Branch risk score trend (4 weeks)',
    hi: 'शाखा जोखिम स्कोर प्रवृत्ति (4 सप्ताह)',
  },
  trendRising: {
    en: 'Rising — review branch-level sourcing, not just individual cases',
    hi: 'बढ़ रहा — केवल व्यक्तिगत मामले नहीं, शाखा-स्तरीय स्रोत की समीक्षा करें',
  },
  weeksActivity: { en: "This week's activity", hi: 'इस सप्ताह की गतिविधि' },
  badgeVerified: { en: 'Verified', hi: 'सत्यापित' },
  badgeEscalated: { en: '🔴 Escalated', hi: '🔴 भेजा गया' },
  scheduleFollowUp: { en: 'Schedule follow-up visit', hi: 'अनुवर्ती दौरा निर्धारित करें' },
  issueWarning: { en: 'Issue formal warning', hi: 'औपचारिक चेतावनी जारी करें' },

  // --- Weeks (trend + dates share these) -----------------------------
  week: { en: 'Week', hi: 'सप्ताह' },
}
