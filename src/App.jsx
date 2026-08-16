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
          {/* Phone frame — 390px wide, high-fidelity physics shell */}
          <div
            className="relative flex h-screen w-full max-w-[390px] flex-col overflow-hidden border-[6px] border-slate-950 bg-page ring-1 ring-slate-300 sm:h-[844px] sm:ring-[12px] sm:ring-slate-900"
            style={{
              borderRadius: '44px',
              boxShadow: '0 25px 60px -15px rgba(0,0,0,0.65)',
            }}
          >
            {/* Dynamic Island / physical speaker + lens notch */}
            <div className="absolute left-1/2 top-2.5 z-50 flex h-6 w-[110px] -translate-x-1/2 items-center justify-between rounded-full bg-black px-3">
              <div className="h-1 w-6 rounded-full bg-neutral-800" />
              <div className="flex h-2.5 w-2.5 items-center justify-center rounded-full bg-neutral-900 ring-1 ring-neutral-700">
                <div className="h-1 w-1 rounded-full bg-[#1e293b]" />
              </div>
            </div>

            {/* Screens container */}
            <div className="relative flex flex-1 flex-col overflow-hidden">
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

            {/* Home indicator / bottom drag pill */}
            <div className="pointer-events-none absolute bottom-1 left-0 right-0 z-40 flex justify-center bg-gradient-to-t from-page to-transparent py-2">
              <div className="h-1 w-28 rounded-full bg-slate-400" />
            </div>

            <ScreenMenu />
          </div>
        </div>
      </FlowProvider>
    </LanguageProvider>
  )
}
