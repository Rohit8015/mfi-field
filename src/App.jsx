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
      <div className="flex min-h-screen items-center justify-center p-0 sm:p-6">
        {/* Phone frame — the whole prototype lives inside a 390px viewport */}
        <div
          className="relative flex h-screen w-full max-w-[390px] flex-col overflow-hidden bg-page ring-1 ring-slate-300 sm:h-[844px] sm:ring-8 sm:ring-slate-800"
          style={{ borderRadius: '40px', boxShadow: '0 24px 60px rgba(0,0,0,0.28)' }}
        >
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
          <ScreenMenu />
        </div>
      </div>
    </FlowProvider>
    </LanguageProvider>
  )
}
