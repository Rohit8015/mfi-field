import { ArrowRight, ShieldAlert } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import LoanTimeline from '../components/LoanTimeline'
import Screen from '../components/Screen'
import TopBar from '../components/TopBar'
import { borrower, householdDebt, loan } from '../data/mockData'

function Row({ label, value, strong }) {
  return (
    <div className="flex items-baseline justify-between gap-3 py-1.5">
      <span className="text-[13px] text-slate-500">{label}</span>
      <span
        className={`text-right text-[13px] ${
          strong ? 'font-semibold text-navy' : 'text-slate-700'
        }`}
      >
        {value}
      </span>
    </div>
  )
}

function Card({ title, children }) {
  return (
    <section className="card p-4">
      {title && (
        <h2 className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
          {title}
        </h2>
      )}
      {children}
    </section>
  )
}

export default function LoanSummary() {
  const navigate = useNavigate()

  return (
    <>
      <TopBar
        title="New Loan Application"
        subtitle="KYC completed"
        back={false}
      />
      <Screen>
        <div className="space-y-3">
          <Card>
            <div className="flex items-center gap-3">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-navy/10 text-lg font-bold text-navy">
                {borrower.initials}
              </div>
              <div className="min-w-0">
                <p className="text-base font-semibold text-navy">
                  {borrower.name}
                </p>
                <p className="text-xs text-slate-500">
                  Age {borrower.age} &nbsp;|&nbsp; Aadhaar {borrower.aadhaar}
                </p>
              </div>
            </div>
            <div className="mt-3 border-t border-hairline pt-2">
              <Row label="Occupation" value={borrower.occupation} />
              <Row label="Household income" value={borrower.householdIncome} />
              <Row label="Customer since" value={borrower.customerSince} />
            </div>
          </Card>

          <LoanTimeline />

          <Card title="Loan details">
            <Row label="Purpose" value={loan.purpose} />
            <Row label="Amount requested" value={loan.amount} strong />
            <Row label="Tenure" value={loan.tenure} />
            <Row label="EMI (estimated)" value={loan.emi} />
          </Card>

          <section className="rounded-xl border border-brand-amber/25 bg-amber-50 p-4 shadow-sm">
            <h2 className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-brand-amber">
              <ShieldAlert size={13} />
              Household debt summary
            </h2>
            <Row label="Active MFI loans" value={householdDebt.activeLoans} />
            <Row label="Total outstanding" value={householdDebt.outstanding} />
            <Row label="Household FOIR" value={householdDebt.foir} strong />
          </section>

          <button
            onClick={() => navigate('/risk-score')}
            className="tap flex w-full items-center justify-center gap-2 rounded-lg bg-brand-green px-4 py-3.5 text-[15px] font-semibold text-white shadow-md transition active:scale-[0.98]"
          >
            Run Diversion-Risk Check
            <ArrowRight size={18} />
          </button>
        </div>
      </Screen>
    </>
  )
}
