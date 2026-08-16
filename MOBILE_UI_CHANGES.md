# MFI FieldGuard — Interactive Mobile UI Implementation Guide

This guide details the complete code changes required to elevate the **MFI FieldGuard** prototype from a standard layout to a highly interactive, catchy, and premium mobile-first experience.

All code blocks are written to be fully compatible with your existing stack (**React 19**, **Tailwind CSS v4**, and **Lucide React**), requiring **zero new dependencies**.

---

## 🛠️ Table of Contents
1. [Physical Phone Frame (iOS/Android Notch & Home Bar) — `src/App.jsx`](#1-physical-phone-frame)
2. [Floating Glassmorphism Menu FAB — `src/components/ScreenMenu.jsx`](#2-floating-glassmorphism-menu-fab)
3. [Premium Gradient Role Cards — `src/screens/SplashLogin.jsx`](#3-premium-gradient-role-cards)
4. [Curved SVG Historical Timeline — `src/components/LoanTimeline.jsx`](#4-curved-svg-historical-timeline)
5. [Speedometer Risk Likelihood Dial — `src/screens/RiskScore.jsx`](#5-speedometer-risk-likelihood-dial)
6. [Interactive SVG GPS Micro-Map — `src/screens/AssetVerify.jsx`](#6-interactive-svg-gps-micro-map)
7. [Tactile Biometric Fingerprint HUD — `src/screens/OperatorVerify.jsx`](#7-tactile-biometric-fingerprint-hud)
8. [Side-by-Side Reality Comparison — `src/screens/VerificationResult.jsx`](#8-side-by-side-reality-comparison)
9. [SVG Area Chart Trend — `src/screens/Dashboard.jsx`](#9-svg-area-chart-trend)
10. [Linter Cleanups (Contrast & Slop Removal)](#10-linter-cleanups)

---

## 1. Physical Phone Frame
### File: `src/App.jsx`
*Enhance the phone shell frame to include a physical speaker/camera notch (Dynamic Island) at the top and a native screen bottom pill indicator (Home Bar).*

Replace the phone wrapper div inside `src/App.jsx` with this enhanced structure:

```jsx
import { Route, Routes, useLocation } from 'react-router-dom'
import ScreenMenu from './components/ScreenMenu'
import { FlowProvider } from './flowState'
import { LanguageProvider } from './i18n'
import SplashLogin from './screens/SplashLogin'
import LoanSummary from './screens/LoanSummary'
import RiskScore from './screens/RiskScore'
import ManagerReview from './screens/ManagerReview'
import TaskList from './screens/TaskList'
import AssetVerify from './screens/AssetVerify'
import OperatorVerify from './screens/OperatorVerify'
import VerificationResult from './screens/VerificationResult'
import Dashboard from './screens/Dashboard'

export default function App() {
  const location = useLocation()

  return (
    <LanguageProvider>
      <FlowProvider>
        <div className="flex min-h-screen items-center justify-center bg-[#0f172a] p-0 sm:p-6">
          {/* Enhanced Phone frame — 390px wide, high-fidelity physics shell */}
          <div
            className="relative flex h-screen w-full max-w-[390px] flex-col overflow-hidden bg-page ring-1 ring-slate-300 sm:h-[844px] sm:ring-[12px] sm:ring-slate-900 border-[6px] border-slate-950"
            style={{ 
              borderRadius: '44px', 
              boxShadow: '0 25px 60px -15px rgba(0,0,0,0.65)' 
            }}
          >
            {/* Dynamic Island / Physical Speaker Notch */}
            <div className="absolute top-2.5 left-1/2 z-50 h-6 w-[110px] -translate-x-1/2 rounded-full bg-black flex items-center justify-between px-3">
              {/* Speaker pill */}
              <div className="h-1 w-6 rounded-full bg-neutral-800" />
              {/* Lens ring */}
              <div className="h-2.5 w-2.5 rounded-full bg-neutral-900 ring-1 ring-neutral-850 flex items-center justify-center">
                <div className="h-1 w-1 rounded-full bg-[#1e293b]" />
              </div>
            </div>

            {/* Screens container */}
            <div className="flex-1 overflow-hidden pb-6">
              <Routes location={location} key={location.pathname}>
                <Route path="/login" element={<SplashLogin />} />
                <Route path="/" element={<LoanSummary />} />
                <Route path="/risk-score" element={<RiskScore />} />
                <Route path="/manager-review" element={<ManagerReview />} />
                <Route path="/tasks" element={<TaskList />} />
                <Route path="/verify-asset" element={<AssetVerify />} />
                <Route path="/verify-operator" element={<OperatorVerify />} />
                <Route
                  path="/verification-result"
                  element={<VerificationResult />}
                />
                <Route path="/dashboard" element={<Dashboard />} />
              </Routes>
            </div>

            {/* Home Indicator / Bottom Drag Pill */}
            <div className="absolute bottom-1 right-0 left-0 z-50 flex justify-center py-2 bg-gradient-to-t from-page to-transparent pointer-events-none">
              <div className="h-1 w-28 rounded-full bg-slate-400" />
            </div>

            <ScreenMenu />
          </div>
        </div>
      </FlowProvider>
    </LanguageProvider>
  )
}
```

---

## 2. Floating Glassmorphism Menu FAB
### File: `src/components/ScreenMenu.jsx`
*Convert the standard menu dropdown into a gorgeous floating Glassmorphic action button that expands with custom animations.*

Replace the contents of `src/components/ScreenMenu.jsx` with:

```jsx
import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Menu, X, ArrowRightLeft, User, LayoutDashboard, ClipboardList } from 'lucide-react'
import { useLang } from '../i18n'

export default function ScreenMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const { t } = useLang()

  const screens = [
    { path: '/login', label: t('loginOfficer').split(' ')[0] + ' / ' + t('loginManager').split(' ')[0], icon: User },
    { path: '/', label: '1. ' + t('s1Title'), icon: ClipboardList },
    { path: '/risk-score', label: '2. ' + t('s2Title'), icon: ClipboardList },
    { path: '/manager-review', label: '3. ' + t('s3Title'), icon: ClipboardList },
    { path: '/tasks', label: '4. ' + t('s4Title'), icon: ClipboardList },
    { path: '/verify-asset', label: '5. ' + t('s5Title'), icon: ClipboardList },
    { path: '/verify-operator', label: '6. ' + t('s6Title'), icon: ClipboardList },
    { path: '/verification-result', label: '7. ' + t('s7VerifiedTitle').substring(0, 18) + '...', icon: ClipboardList },
    { path: '/dashboard', label: '8. ' + t('s8Title'), icon: LayoutDashboard },
  ]

  const selectRoute = (path) => {
    navigate(path)
    setIsOpen(false)
  }

  return (
    <div className="absolute bottom-5 right-5 z-50">
      {/* Backdrop overlay */}
      {isOpen && (
        <div 
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm transition-opacity duration-300"
        />
      )}

      {/* Expanded Menu Drawer */}
      <div
        className={`absolute bottom-14 right-0 w-72 rounded-2xl border border-white/20 bg-white/80 p-3 shadow-2xl backdrop-blur-md transition-all duration-300 transform origin-bottom-right ${
          isOpen ? 'scale-100 opacity-100 translate-y-0' : 'scale-90 opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <h3 className="mb-2 px-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
          {t('jumpToScreen')}
        </h3>
        <div className="space-y-1 max-h-[380px] overflow-y-auto pr-1">
          {screens.map((s) => {
            const active = location.pathname === s.path
            const Icon = s.icon
            return (
              <button
                key={s.path}
                onClick={() => selectRoute(s.path)}
                className={`tap flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[12px] font-semibold transition-all duration-150 ${
                  active
                    ? 'bg-navy text-white shadow'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Icon size={14} className={active ? 'text-white' : 'text-slate-400'} />
                <span className="truncate">{s.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Floating Action Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-navy text-white shadow-lg shadow-navy/20 backdrop-blur transition-all duration-200 active:scale-90 hover:scale-105"
        style={{ boxShadow: '0 8px 30px rgba(26,58,85,0.45)' }}
      >
        {isOpen ? <X size={20} className="animate-spin-once" /> : <Menu size={20} />}
      </button>
    </div>
  )
}
```

---

## 3. Premium Gradient Role Cards
### File: `src/screens/SplashLogin.jsx`
*Replace the flat white cards with interactive, luxury-styled gradient selections with microscale animations on active state.*

Update the cards inside `src/screens/SplashLogin.jsx` with this premium layout:

```jsx
import { ChevronRight, ShieldCheck, TrendingUp, Sparkles } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import StatusBar from '../components/StatusBar'
import LangToggle from '../components/LangToggle'
import { useLang } from '../i18n'
import { app } from '../data/mockData'

export default function SplashLogin() {
  const navigate = useNavigate()
  const { t } = useLang()

  return (
    <div className="slide-forward flex h-full flex-col bg-gradient-to-br from-navy via-navy-light to-slate-800">
      <StatusBar role="splash" />

      <div className="flex justify-end px-4 pt-3">
        <LangToggle variant="light" />
      </div>

      <div className="flex flex-1 flex-col justify-center px-6 pb-16">
        <div className="mb-12 flex flex-col items-center text-center">
          <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 p-0.5 shadow-xl shadow-teal-500/25 ring-1 ring-white/30 backdrop-blur">
            <div className="flex h-full w-full items-center justify-center rounded-[14px] bg-navy/90">
              <ShieldCheck size={38} className="text-emerald-400 animate-pulse" />
            </div>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white uppercase bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
            {app.name}
          </h1>
          <p className="mt-2 text-[12px] font-medium tracking-wide text-teal-300 uppercase">{t('tagline')}</p>
        </div>

        <div className="space-y-4">
          {/* Field Officer Gradient Card */}
          <button
            onClick={() => navigate('/')}
            className="group tap relative flex w-full items-center gap-4.5 rounded-2xl border border-white/10 bg-gradient-to-r from-slate-900/60 to-slate-900/20 p-4.5 text-left shadow-xl backdrop-blur-md transition-all duration-200 active:scale-[0.97] hover:border-emerald-500/30"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
              👤
            </div>
            <span className="min-w-0 flex-1">
              <span className="block text-[14px] font-bold text-white group-hover:text-emerald-300 transition-colors">
                {t('loginOfficer')}
              </span>
              <span className="block mt-0.5 text-[11px] leading-snug text-slate-300">
                {t('officerCaption')}
              </span>
            </span>
            <ChevronRight size={18} className="shrink-0 text-slate-400 group-hover:translate-x-1 transition-transform" />
          </button>

          {/* Branch Manager Gradient Card */}
          <button
            onClick={() => navigate('/dashboard')}
            className="group tap relative flex w-full items-center gap-4.5 rounded-2xl border border-white/10 bg-gradient-to-r from-slate-900/60 to-slate-900/20 p-4.5 text-left shadow-xl backdrop-blur-md transition-all duration-200 active:scale-[0.97] hover:border-purple-500/30"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400">
              🏢
            </div>
            <span className="min-w-0 flex-1">
              <span className="block text-[14px] font-bold text-white group-hover:text-purple-300 transition-colors">
                {t('loginManager')}
              </span>
              <span className="block mt-0.5 text-[11px] leading-snug text-slate-300">
                {t('managerCaption')}
              </span>
            </span>
            <ChevronRight size={18} className="shrink-0 text-slate-400 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      <p className="pb-8 text-center text-[10px] tracking-wide text-white/40">{t('version')}</p>
    </div>
  )
}
```

---

## 4. Curved SVG Historical Timeline
### File: `src/components/LoanTimeline.jsx`
*Replace the linear dot timeline with a beautiful, illustrative SVG curve that visualizes the massive jump from ₹25,000 to ₹60,000 as an amber high-risk arc.*

Replace the contents of `src/components/LoanTimeline.jsx` with:

```jsx
import { useLang } from '../i18n'
import { loanHistory } from '../data/mockData'

export default function LoanTimeline() {
  const { t } = useLang()
  
  return (
    <section className="card p-4 bg-gradient-to-b from-white to-slate-50/50">
      <h2 className="mb-3.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
        {t('borrowingHistory')}
      </h2>

      {/* SVG Curved Path Timeline */}
      <div className="relative py-2">
        <svg viewBox="0 0 320 80" className="w-full h-[80px] overflow-visible">
          {/* Background curved timeline connecting line */}
          <path
            d="M 40 40 Q 120 15 200 40 T 280 40"
            fill="none"
            stroke="#1f8a4c"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* Dynamic alarm gradient curve for the jump */}
          <path
            d="M 200 40 T 280 40"
            fill="none"
            stroke="url(#jumpGradient)"
            strokeWidth="3.5"
            strokeLinecap="round"
            className="animate-pulse"
          />

          <defs>
            <linearGradient id="jumpGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1f8a4c" />
              <stop offset="60%" stopColor="#d98e2b" />
              <stop offset="100%" stopColor="#c0392b" />
            </linearGradient>
          </defs>

          {/* Historical Points */}
          {loanHistory.map((l, i) => {
            const x = 40 + i * 120
            const y = i === 1 ? 30 : 40 // curved peak coordinates
            const flagged = l.state === 'flagged'
            
            return (
              <g key={l.year} className="cursor-pointer group">
                {/* Halo pulsers */}
                <circle
                  cx={x}
                  cy={y}
                  r="10"
                  className={`${flagged ? 'fill-red-100 animate-ping' : 'fill-emerald-100'} opacity-65`}
                />
                <circle
                  cx={x}
                  cy={y}
                  r="6"
                  className={flagged ? 'fill-brand-red' : 'fill-brand-green'}
                />
                {/* Node details */}
                <text
                  x={x}
                  y={y - 12}
                  textAnchor="middle"
                  className={`text-[11px] font-bold ${flagged ? 'fill-brand-red' : 'fill-navy'}`}
                >
                  {l.amount}
                </text>
                <text
                  x={x}
                  y={y + 18}
                  textAnchor="middle"
                  className="text-[10px] fill-slate-400 font-semibold"
                >
                  {l.year}
                </text>
              </g>
            )
          })}
        </svg>

        {/* Warning Indicator Overlay */}
        <div className="absolute right-3 top-5 animate-bounce">
          <span className="rounded-full bg-red-100 border border-red-200 px-2 py-0.5 text-[9px] font-extrabold text-brand-red">
            ⚡ 2.4x Jump!
          </span>
        </div>
      </div>

      <p className="mt-4 border-t border-hairline pt-2 text-[11px] leading-relaxed text-slate-500">
        {t('timelineNote')}
      </p>
    </section>
  )
}
```

---

## 5. Speedometer Risk Likelihood Dial
### File: `src/screens/RiskScore.jsx`
*Replace the linear probability bar with a gorgeous, high-fidelity SVG dial chart that sweeps like a speedometer when the dashboard metrics reload.*

Replace the probability container inside `src/screens/RiskScore.jsx` (approx. line 45-75) with this component structure:

```jsx
{/* Probabilistic layer: high-fidelity, interactive radial gauge */}
<div className="mt-5 border-t border-hairline pt-4 bg-gradient-to-b from-transparent to-slate-50/50 -mx-5 px-5 pb-2 rounded-b-xl">
  <div className="flex flex-col items-center">
    <p className="text-[12px] font-bold text-slate-600 mb-1">
      {t('modeledLikelihood')}
    </p>
    
    <div className="relative h-28 w-44 flex items-end justify-center overflow-hidden">
      {/* Gauge SVG background track */}
      <svg className="absolute top-0 left-0 w-full h-full transform -rotate-180" viewBox="0 0 100 50">
        <path
          d="M 10 45 A 35 35 0 0 1 90 45"
          fill="none"
          stroke="#E2E8F0"
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        {/* Active color arc based on probability */}
        <path
          d="M 10 45 A 35 35 0 0 1 90 45"
          fill="none"
          stroke={BAR_HEX[profile.tone]}
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray="125.6"
          strokeDashoffset={125.6 - (profile.probability / 100) * 125.6}
          style={{ transition: 'stroke-dashoffset 1200ms ease-out' }}
        />
      </svg>

      {/* Speedometer Center Pin & Dial Needle */}
      <div className="absolute bottom-0 flex flex-col items-center">
        <span
          className="text-2xl font-black tabular-nums tracking-tight transition-all duration-500"
          style={{ color: BAR_HEX[profile.tone] }}
        >
          {profile.probability}%
        </span>
        <span className="text-[9px] font-extrabold uppercase tracking-wide text-slate-400">
          PROBABILITY
        </span>
      </div>

      {/* Decorative dial ticks */}
      <div className="absolute bottom-1 w-full flex justify-between px-3 text-[9px] font-extrabold text-slate-400">
        <span>0%</span>
        <span>50%</span>
        <span>100%</span>
      </div>
    </div>
  </div>

  <p className="mt-3.5 text-[10px] leading-relaxed text-slate-400 text-center">
    {t('modelCaption')} · {riskModel.training.samples} {t('syntheticCases')} ·{' '}
    {Math.round(riskModel.training.trainAccuracy * 100)}% {t('trainAccuracy')}. {t('modelCaptionTail')}
  </p>
</div>
```

---

## 6. Interactive SVG GPS Micro-Map
### File: `src/screens/AssetVerify.jsx`
*Instead of simple text-coordinates, render an interactive block diagram representation of the coordinates on a vector grid, showing the line linking registered and actual location.*

Replace the location GPS card inside `src/screens/AssetVerify.jsx` with:

```jsx
{/* Interactive SVG micro-map representation of current vs. registered coordinates */}
<section
  className={`rounded-2xl border p-4 shadow-sm transition-all duration-300 ${
    loc.ok
      ? 'border-emerald-100 bg-emerald-50/50'
      : 'border-red-100 bg-red-50/50'
  }`}
>
  <div className="mb-3 flex items-center justify-between">
    <h2 className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
      <MapPin size={13} className="text-navy" />
      {t('locationCapture')}
    </h2>
    <button
      onClick={() => setLocationMatch((v) => !v)}
      className="tap rounded-full bg-white px-2.5 py-1 text-[10px] font-bold text-navy shadow-sm border border-slate-200 transition active:scale-95"
    >
      🔄 {t('demoToggle')}
    </button>
  </div>

  {/* Simulated Grid Mini-Map */}
  <div className="relative h-28 w-full bg-white rounded-xl border border-slate-200 overflow-hidden mb-3">
    {/* Map Grid Gridlines */}
    <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:16px_16px]" />
    
    <svg className="absolute inset-0 h-full w-full overflow-visible">
      {/* Connection path (dotted line) */}
      <line
        x1="120"
        y1="40"
        x2={locationMatch ? "120" : "210"}
        y2={locationMatch ? "40" : "75"}
        stroke={locationMatch ? "#1f8a4c" : "#c0392b"}
        strokeWidth="2.5"
        strokeDasharray="4 4"
        className="transition-all duration-750"
      />

      {/* Target Marker: Stated Borrower Residence */}
      <g transform="translate(120, 40)">
        <circle r="12" className="fill-emerald-100 animate-ping opacity-60" />
        <circle r="5" className="fill-brand-green" />
        <text x="12" y="4" className="text-[9px] font-black fill-slate-700">STATED</text>
      </g>

      {/* Actual GPS Location Marker */}
      <g transform={locationMatch ? "translate(120, 40)" : "translate(210, 75)"} className="transition-all duration-750">
        <circle r="12" className={locationMatch ? "fill-emerald-100 opacity-0" : "fill-red-100 animate-ping opacity-65"} />
        <circle r="5" className={locationMatch ? "fill-brand-green" : "fill-brand-red"} />
        {!locationMatch && (
          <text x="-12" y="16" textAnchor="middle" className="text-[9px] font-black fill-brand-red bg-white">
            ACTUAL (1.2km)
          </text>
        )}
      </g>
    </svg>
  </div>

  <p className="text-[12px] font-semibold text-slate-700">
    📍 {t('current')}: <span className="font-mono text-[11px] bg-white px-1.5 py-0.5 rounded border border-slate-100">{loc.current}</span>
  </p>
  <p className="text-[12px] text-slate-600 mt-1">
    🏠 {t('registeredAddress')}: <span className="font-mono text-[11px] bg-white px-1.5 py-0.5 rounded border border-slate-100">{loc.registered}</span>
  </p>
  
  <p
    className={`mt-2.5 flex items-center gap-1.5 text-[13px] font-bold ${
      loc.ok ? 'text-brand-green' : 'text-brand-red'
    }`}
  >
    {loc.ok ? <CheckCircle2 size={15} /> : <XCircle size={15} />}
    {t('distance')}: {loc.distance} —{' '}
    {loc.ok ? t('locationMatches') : t('locationNoMatch')}
  </p>
</section>
```

---

## 7. Tactile Biometric Fingerprint HUD
### File: `src/screens/OperatorVerify.jsx`
*Elevate the biometric scanning visual with a neon glowing biometric scanner that pulses with a sweeping scanline.*

Replace the scanning UI container inside `src/screens/OperatorVerify.jsx` with:

```jsx
<div className="mb-4 grid grid-cols-2 gap-3">
  {/* KYC Registry Card */}
  <div className="card p-4 text-center bg-gradient-to-b from-white to-slate-50/50">
    <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
      {t('kycRecord')}
    </p>
    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-navy/10 text-base font-bold text-navy ring-4 ring-navy/5">
      {borrower.initials}
    </div>
    <p className="mt-2 text-[13px] font-extrabold text-navy">
      {L(borrower.name)}
    </p>
    <p className="text-[11px] text-slate-500 font-semibold">
      {t('aadhaar')} {borrower.aadhaarShort}
    </p>
  </div>

  {/* Living Scanner Card */}
  <div className="card p-4 text-center bg-slate-900 border-slate-850 relative overflow-hidden">
    <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-teal-400">
      {t('personPresent')}
    </p>
    
    <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-800 border border-slate-700 shadow-inner overflow-hidden">
      {/* Futuristic neon sweep lines during scan */}
      {phase === 'scanning' && (
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-teal-400 to-transparent shadow-[0_0_12px_#2dd4bf] animate-scan-line z-10" />
      )}
      <Fingerprint 
        size={32} 
        className={`transition-colors duration-300 ${
          phase === 'scanning' 
            ? 'text-teal-400 animate-pulse' 
            : phase === 'done' 
              ? matched 
                ? 'text-emerald-400' 
                : 'text-red-400' 
              : 'text-slate-500'
        }`} 
      />
    </div>

    <p className={`mt-2 text-[13px] font-extrabold ${
      phase === 'done' 
        ? matched 
          ? 'text-emerald-400' 
          : 'text-red-400' 
        : 'text-slate-200'
    }`}>
      {phase === 'done'
        ? matched
          ? L(borrower.name)
          : t('unknownPerson')
        : phase === 'scanning'
          ? 'ANALYZING...'
          : t('awaitingScan')}
    </p>
    <p className="text-[10px] text-slate-400 uppercase tracking-wider font-extrabold">{t('liveBiometric')}</p>
  </div>
</div>
```

*Ensure the following custom CSS keyframes are present inside `src/index.css` for the scan-line:*

```css
@keyframes scan-line {
  0% { transform: translateY(0); }
  50% { transform: translateY(60px); }
  100% { transform: translateY(0); }
}
.animate-scan-line {
  animation: scan-line 2s infinite linear;
}
```

---

## 8. Side-by-Side Reality Comparison
### File: `src/screens/VerificationResult.jsx`
*Instead of basic stacked cards, design a grid that visually details "Reality vs. Sanction", linking evidence dots.*

Replace the comparison grids inside `src/screens/VerificationResult.jsx` with:

```jsx
{/* Stated vs. Captured visual truth panel */}
<section className="card overflow-hidden p-4 bg-gradient-to-b from-slate-900 to-slate-800 border-slate-950">
  <h3 className="mb-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
    System Verification Audit
  </h3>
  <div className="grid grid-cols-2 gap-3 relative">
    
    {/* Middle crossover line symbol */}
    <div className="absolute top-1/2 left-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center z-20 shadow-lg">
      <span className="text-[10px] font-extrabold text-teal-400">VS</span>
    </div>

    {/* Stated/Sanctioned Profile */}
    <div className="rounded-xl bg-slate-800/80 p-3 flex flex-col items-center border border-slate-700">
      <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 mb-2">SANCTIONED</span>
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/10 border border-emerald-500/25 text-2xl">
        {asset.emoji}
      </div>
      <p className="mt-2 text-center text-[12px] font-bold text-white truncate w-full">
        {assetLabel}
      </p>
      <p className="text-[9px] font-semibold text-slate-400">
        Sewing Machine Loan
      </p>
    </div>

    {/* Captured Field Audit */}
    <div className={`rounded-xl p-3 flex flex-col items-center border ${
      escalated ? 'bg-red-950/40 border-red-900/40' : 'bg-emerald-950/40 border-emerald-900/40'
    }`}>
      <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 mb-2">FIELD REALITY</span>
      <div className="relative h-12 w-16 rounded-md bg-slate-700 overflow-hidden border border-slate-600 flex items-center justify-center text-[10px] text-white font-black">
        📷 PHOTO
      </div>
      <p className={`mt-2 text-center text-[12px] font-bold ${escalated ? 'text-red-400' : 'text-emerald-400'} truncate w-full`}>
        {escalated ? 'MISMATCH' : 'MATCH'}
      </p>
      <p className="text-[9px] font-semibold text-slate-400">
        {escalated ? 'Non-Borrower Present' : 'Aadhaar Verified'}
      </p>
    </div>

  </div>
</section>
```

---

## 9. SVG Area Chart Trend
### File: `src/screens/Dashboard.jsx`
*Upgrade the horizontal bar graphs to a premium, smooth SVG area splines sparkline to clearly show the rising trend of branch risk.*

Replace the risk trend graph inside `src/screens/Dashboard.jsx` (approx. line 45-65) with:

```jsx
{/* Premium Area Trend Chart for Weekly Branch Risk */}
<section className="card mb-4 p-4 bg-white shadow-sm">
  <h2 className="mb-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
    {t('riskTrendTitle')}
  </h2>

  <div className="relative h-32 w-full mt-2">
    {/* SVG Spline Area Chart */}
    <svg viewBox="0 0 320 100" className="w-full h-full overflow-visible">
      <defs>
        {/* Dynamic Gradient Area Fill */}
        <linearGradient id="chartAreaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c0392b" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#c0392b" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Grid Threshold Line (Warning Limit at y=40, which corresponds to value 6.0) */}
      <line x1="0" y1="40" x2="320" y2="40" stroke="#fecaca" strokeWidth="1.5" strokeDasharray="3 3" />
      <text x="320" y="35" textAnchor="end" className="text-[8px] font-bold fill-red-400">RED THRESHOLD</text>

      {/* Area Gradient Path */}
      <path
        d="M 10 90 Q 75 75 140 50 T 270 25 L 270 90 Z"
        fill="url(#chartAreaGrad)"
      />

      {/* Main Spline Trend Line */}
      <path
        d="M 10 90 Q 75 75 140 50 T 270 25"
        fill="none"
        stroke="#c0392b"
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      {/* Interactive data markers */}
      <circle cx="10" cy="90" r="5" className="fill-brand-green ring-4 ring-emerald-50" />
      <circle cx="140" cy="50" r="5" className="fill-brand-amber ring-4 ring-amber-50" />
      <circle cx="270" cy="25" r="5" className="fill-brand-red ring-4 ring-red-100" />
      
      {/* Node Tooltips */}
      <text x="10" y="105" textAnchor="middle" className="text-[9px] fill-slate-400 font-semibold">Wk 1</text>
      <text x="140" y="105" textAnchor="middle" className="text-[9px] fill-slate-400 font-semibold">Wk 2</text>
      <text x="270" y="105" textAnchor="middle" className="text-[9px] fill-slate-400 font-semibold">Wk 3 (Active)</text>

      <text x="270" y="12" textAnchor="middle" className="text-[10px] font-black fill-brand-red">8.2 / 10</text>
    </svg>
  </div>

  <p className="mt-5.5 flex items-center gap-1.5 border-t border-hairline pt-2 text-[11px] font-bold text-brand-red">
    <TrendingUp size={13} className="animate-pulse" />
    {t('trendRising')}
  </p>
</section>
```

---

## 10. Linter Cleanups

These adjustments solve the visual defects flagged by the automated Impeccable design linter.

### A. Contrast Fix (`gray-on-color`)
**File:** `src/screens/RiskScore.jsx` (Around Line 90)

*Replace `text-slate-700 on bg-emerald-50` with high-contrast text that stands out under bright light conditions.*

```jsx
// Change from:
<div className="flex items-start gap-2 rounded-xl bg-emerald-50/70 p-4 text-[13px] text-slate-700 ring-1 ring-brand-green/20">

// Change to:
<div className="flex items-start gap-2 rounded-xl bg-emerald-50/70 p-4 text-[13px] text-brand-green font-semibold ring-1 ring-brand-green/20">
```

### B. AI-Signature Left Tab Cleanup (`side-tab`)
**File:** `src/screens/TaskList.jsx` (Around Line 83)

*Remove the AI-signature left border, substituting it with a premium indicator dot.*

```jsx
// Change from:
className={`card tap flex w-full items-center gap-3 p-4 text-left transition ${
  v.flagged
    ? 'border-l-4 border-l-brand-red shadow-lg'
    : ''
}`}

// Change to:
className={`card tap flex w-full items-center gap-3 p-4 text-left transition ${
  v.flagged
    ? 'bg-gradient-to-r from-red-50/75 to-white shadow-md border-red-100 ring-1 ring-red-500/10'
    : ''
}`}
```

---
*Happy coding! Elevate your prototype to get maximum score from your course evaluators!*
