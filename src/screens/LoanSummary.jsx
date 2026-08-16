import { ArrowRight, ShieldAlert } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import LoanTimeline from '../components/LoanTimeline'
import Screen from '../components/Screen'
import TopBar from '../components/TopBar'
import { useLang } from '../i18n'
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
  const { t, L } = useLang()

  return (
    <>
      <TopBar title={t('s1Title')} subtitle={t('s1Subtitle')} back={false} />
      <Screen>
        <div className="space-y-3">
          <Card>
            <div className="flex items-center gap-3">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-navy/10 text-lg font-bold text-navy">
                {borrower.initials}
              </div>
              <div className="min-w-0">
                <p className="text-base font-semibold text-navy">
                  {L(borrower.name)}
                </p>
                <p className="text-xs text-slate-500">
                  {t('age')} {borrower.age} &nbsp;|&nbsp; {t('aadhaar')}{' '}
                  {borrower.aadhaar}
                </p>
              </div>
            </div>
            <div className="mt-3 border-t border-hairline pt-2">
              <Row label={t('occupation')} value={L(borrower.occupation)} />
              <Row
                label={t('householdIncome')}
                value={L(borrower.householdIncome)}
              />
              <Row label={t('customerSince')} value={L(borrower.customerSince)} />
            </div>
          </Card>

          <LoanTimeline />

          <Card title={t('loanDetails')}>
            <Row label={t('purpose')} value={L(loan.purpose)} />
            <Row label={t('amountRequested')} value={loan.amount} strong />
            <Row label={t('tenure')} value={L(loan.tenure)} />
            <Row label={t('emiEstimated')} value={loan.emi} />
          </Card>

          <section className="rounded-xl border border-brand-amber/25 bg-amber-50 p-4 shadow-sm">
            <h2 className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-brand-amber">
              <ShieldAlert size={13} />
              {t('householdDebtSummary')}
            </h2>
            <Row
              label={t('activeMfiLoans')}
              value={L(householdDebt.activeLoans)}
            />
            <Row label={t('totalOutstanding')} value={householdDebt.outstanding} />
            <Row label={t('householdFoir')} value={householdDebt.foir} strong />
          </section>

          <button
            onClick={() => navigate('/risk-score')}
            className="tap flex w-full items-center justify-center gap-2 rounded-lg bg-brand-green px-4 py-3.5 text-[15px] font-semibold text-white shadow-md transition active:scale-[0.98]"
          >
            {t('runRiskCheck')}
            <ArrowRight size={18} />
          </button>
        </div>
      </Screen>
    </>
  )
}
