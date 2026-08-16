import {
  ArrowRight,
  Camera,
  CheckCircle2,
  MapPin,
  SwitchCamera,
  XCircle,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import AssetPicker from '../components/AssetPicker'
import ProgressStepper from '../components/ProgressStepper'
import Screen from '../components/Screen'
import TopBar from '../components/TopBar'
import { useFlow } from '../flowState'
import { useLang } from '../i18n'
import { assetTypes } from '../data/assetTypes'
import { borrower, gps, photo, selfie } from '../data/mockData'

function CapturedPhoto({ filename, timestamp, onRetake, height, t }) {
  return (
    <section className="card overflow-hidden p-0">
      <div
        className="relative flex items-center justify-center bg-gradient-to-br from-slate-500 to-slate-700"
        style={{ height }}
      >
        <span className="px-6 text-center text-[13px] font-medium text-white/90">
          📷 {filename}
        </span>
        <span className="absolute bottom-2 right-2 rounded bg-black/60 px-2 py-1 text-[10px] font-medium text-white">
          {timestamp}
        </span>
      </div>
      <div className="flex items-center justify-between px-4 py-2">
        <span className="flex items-center gap-1.5 text-[12px] font-semibold text-brand-green">
          <CheckCircle2 size={14} />
          {t('captured')}
        </span>
        <button
          onClick={onRetake}
          className="tap px-2 text-[11px] font-semibold text-slate-400"
        >
          {t('retake')}
        </button>
      </div>
    </section>
  )
}

export default function AssetVerify() {
  const navigate = useNavigate()
  const { t, L } = useLang()
  const {
    locationMatch,
    setLocationMatch,
    photoCaptured,
    setPhotoCaptured,
    selfieCaptured,
    setSelfieCaptured,
    assetTypeId,
    setAssetTypeId,
  } = useFlow()

  const loc = locationMatch ? gps.match : gps.mismatch
  const asset = assetTypes.find((a) => a.id === assetTypeId) ?? assetTypes[0]
  const assetLabel = L(asset.label)

  return (
    <>
      <TopBar
        title={`${t('s5Title')} — ${L(borrower.name)}`}
        subtitle={t('s5Subtitle')}
        backTo="/tasks"
      />
      <Screen>
        <ProgressStepper current={1} />

        <div className="space-y-3">
          <section className="card flex items-center gap-3 p-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy/10 text-base font-bold text-navy">
              {borrower.initials}
            </div>
            <div className="min-w-0">
              <p className="text-[14px] font-semibold text-navy">
                {L(borrower.name)}
              </p>
              <p className="text-[12px] text-slate-500">
                {t('aadhaar')} {borrower.aadhaarShort}
              </p>
              <p className="text-[12px] text-slate-500">
                {t('purpose')}: {assetLabel}
              </p>
            </div>
          </section>

          {/* Simulated GPS capture — coordinates are pre-set, nothing is read
              from the device. */}
          <section
            className={`rounded-xl border p-4 ${
              loc.ok
                ? 'border-brand-green/25 bg-emerald-50'
                : 'border-brand-red/25 bg-red-50'
            }`}
          >
            <div className="mb-2 flex items-center justify-between">
              <h2 className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                <MapPin size={13} />
                {t('locationCapture')}
              </h2>
              <button
                onClick={() => setLocationMatch((v) => !v)}
                className="rounded-full bg-white/70 px-2.5 py-1.5 text-[10px] font-semibold text-slate-500 ring-1 ring-slate-300"
              >
                {t('demoToggle')}
              </button>
            </div>
            <p className="text-[12px] text-slate-700">
              📍 {t('current')}: {loc.current}
            </p>
            <p className="text-[12px] text-slate-600">
              {t('registeredAddress')}: {loc.registered}
            </p>
            <p
              className={`mt-2 flex items-center gap-1.5 text-[13px] font-semibold ${
                loc.ok ? 'text-brand-green' : 'text-brand-red'
              }`}
            >
              {loc.ok ? <CheckCircle2 size={15} /> : <XCircle size={15} />}
              {t('distance')}: {loc.distance} —{' '}
              {loc.ok ? t('locationMatches') : t('locationNoMatch')}
            </p>
          </section>

          <AssetPicker selectedId={assetTypeId} onSelect={setAssetTypeId} />

          {/* Simulated camera — tapping swaps the dashed area for a placeholder
              image with a burned-in timestamp. */}
          {!photoCaptured ? (
            <button
              onClick={() => setPhotoCaptured(true)}
              className="flex h-56 w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 bg-white/60 px-6 text-center transition active:scale-[0.99]"
            >
              <Camera size={40} className="text-navy/60" />
              <span className="text-[14px] font-semibold text-navy">
                {t('tapPhotographAsset')}
              </span>
              <span className="text-[12px] leading-snug text-slate-500">
                {t('ensureAsset').replace('{asset}', assetLabel)}
              </span>
            </button>
          ) : (
            <CapturedPhoto
              t={t}
              filename={photo.filename}
              timestamp={photo.timestamp}
              height={224}
              onRetake={() => {
                setPhotoCaptured(false)
                setSelfieCaptured(false)
              }}
            />
          )}

          {/* Second capture stops the check being gamed with a photo of some
              other machine somewhere else. */}
          {photoCaptured &&
            (!selfieCaptured ? (
              <button
                onClick={() => setSelfieCaptured(true)}
                className="flex h-36 w-full flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-dashed border-slate-300 bg-white/60 px-6 text-center transition active:scale-[0.99]"
              >
                <SwitchCamera size={28} className="text-navy/60" />
                <span className="text-[13px] font-semibold text-navy">
                  {t('takeSelfie')}
                </span>
                <span className="text-[11px] leading-snug text-slate-500">
                  {t('selfieCaption')}
                </span>
              </button>
            ) : (
              <CapturedPhoto
                t={t}
                filename={selfie.filename}
                timestamp={selfie.timestamp}
                height={144}
                onRetake={() => setSelfieCaptured(false)}
              />
            ))}

          {photoCaptured && selfieCaptured && (
            <button
              onClick={() => navigate('/verify-operator')}
              className="tap flex w-full items-center justify-center gap-2 rounded-lg bg-navy px-4 py-3.5 text-[15px] font-semibold text-white shadow-md transition active:scale-[0.98]"
            >
              {t('verifyOperator')}
              <ArrowRight size={18} />
            </button>
          )}
        </div>
      </Screen>
    </>
  )
}
