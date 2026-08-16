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

function CapturedPhoto({ filename, timestamp, onRetake, height, t, coords }) {
  return (
    <section className="card overflow-hidden p-0">
      <div
        className="relative flex items-center justify-center bg-gradient-to-br from-slate-600 to-slate-900"
        style={{ height }}
      >
        {/* Corner framing brackets */}
        <span className="pointer-events-none absolute inset-3 rounded-lg [background:linear-gradient(#fff_0_0)_left_top,linear-gradient(#fff_0_0)_left_top,linear-gradient(#fff_0_0)_right_top,linear-gradient(#fff_0_0)_right_top,linear-gradient(#fff_0_0)_left_bottom,linear-gradient(#fff_0_0)_left_bottom,linear-gradient(#fff_0_0)_right_bottom,linear-gradient(#fff_0_0)_right_bottom] [background-repeat:no-repeat] [background-size:14px_2px,2px_14px] opacity-40" />
        <span className="px-6 text-center text-[13px] font-medium text-white/85">
          📷 {filename}
        </span>
        {/* GPS overlay, top-left */}
        {coords && (
          <span className="absolute left-2 top-2 rounded bg-black/55 px-2 py-1 font-mono text-[9px] leading-tight text-white">
            📍 {coords}
            <br />
            {timestamp}
          </span>
        )}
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
              from the device. Rendered as an interactive vector micro-map. */}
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
                className="tap rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[10px] font-bold text-navy shadow-sm transition active:scale-95"
              >
                🔄 {t('demoToggle')}
              </button>
            </div>

            {/* Simulated grid mini-map */}
            <div className="relative mb-3 h-28 w-full overflow-hidden rounded-xl border border-slate-200 bg-white">
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    'linear-gradient(to right,#f1f5f9 1px,transparent 1px),linear-gradient(to bottom,#f1f5f9 1px,transparent 1px)',
                  backgroundSize: '16px 16px',
                }}
              />

              <svg className="absolute inset-0 h-full w-full overflow-visible">
                {/* Connection path */}
                <line
                  x1="120"
                  y1="40"
                  x2={locationMatch ? '120' : '210'}
                  y2={locationMatch ? '40' : '75'}
                  stroke={locationMatch ? '#1f8a4c' : '#c0392b'}
                  strokeWidth="2.5"
                  strokeDasharray="4 4"
                  className="transition-all duration-[750ms]"
                />

                {/* Registered residence marker */}
                <g transform="translate(120, 40)">
                  <circle r="12" className="animate-ping fill-emerald-100 opacity-60" />
                  <circle r="5" className="fill-brand-green" />
                  <text x="12" y="4" className="text-[9px] font-black fill-slate-700">
                    STATED
                  </text>
                </g>

                {/* Actual GPS marker */}
                <g
                  transform={
                    locationMatch ? 'translate(120, 40)' : 'translate(210, 75)'
                  }
                  className="transition-all duration-[750ms]"
                >
                  <circle
                    r="12"
                    className={
                      locationMatch
                        ? 'fill-emerald-100 opacity-0'
                        : 'animate-ping fill-red-100 opacity-65'
                    }
                  />
                  <circle
                    r="5"
                    className={locationMatch ? 'fill-brand-green' : 'fill-brand-red'}
                  />
                  {!locationMatch && (
                    <text
                      x="-12"
                      y="16"
                      textAnchor="middle"
                      className="text-[9px] font-black fill-brand-red"
                    >
                      ACTUAL ({loc.distance})
                    </text>
                  )}
                </g>
              </svg>
            </div>

            <p className="text-[12px] font-semibold text-slate-700">
              📍 {t('current')}:{' '}
              <span className="rounded border border-slate-100 bg-white px-1.5 py-0.5 font-mono text-[11px]">
                {loc.current}
              </span>
            </p>
            <p className="mt-1 text-[12px] text-slate-600">
              🏠 {t('registeredAddress')}:{' '}
              <span className="rounded border border-slate-100 bg-white px-1.5 py-0.5 font-mono text-[11px]">
                {loc.registered}
              </span>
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

          <AssetPicker selectedId={assetTypeId} onSelect={setAssetTypeId} />

          {/* Simulated camera — tapping swaps the dashed area for a placeholder
              image with a burned-in timestamp. */}
          {!photoCaptured ? (
            <button
              onClick={() => setPhotoCaptured(true)}
              className="relative flex h-60 w-full flex-col items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-br from-slate-800 to-slate-950 px-6 text-center transition active:scale-[0.99]"
            >
              {/* Viewfinder corner brackets */}
              <span className="pointer-events-none absolute inset-4 rounded-lg [background:linear-gradient(#fff_0_0)_left_top,linear-gradient(#fff_0_0)_left_top,linear-gradient(#fff_0_0)_right_top,linear-gradient(#fff_0_0)_right_top,linear-gradient(#fff_0_0)_left_bottom,linear-gradient(#fff_0_0)_left_bottom,linear-gradient(#fff_0_0)_right_bottom,linear-gradient(#fff_0_0)_right_bottom] [background-repeat:no-repeat] [background-size:18px_2px,2px_18px] opacity-50" />
              {/* GPS overlay */}
              <span className="absolute left-3 top-3 rounded bg-black/50 px-2 py-1 font-mono text-[9px] leading-tight text-white/90">
                📍 {loc.current}
                <br />
                {photo.timestamp}
              </span>
              <Camera size={34} className="text-white/70" />
              <span className="text-[13px] font-semibold text-white">
                {t('tapPhotographAsset')}
              </span>
              <span className="max-w-[85%] text-[11px] leading-snug text-white/60">
                {t('ensureAsset').replace('{asset}', assetLabel)}
              </span>
              {/* Shutter button */}
              <span className="mt-2 flex h-12 w-12 items-center justify-center rounded-full bg-white/20 ring-2 ring-white/70">
                <span className="h-9 w-9 rounded-full bg-white" />
              </span>
            </button>
          ) : (
            <CapturedPhoto
              t={t}
              coords={loc.current}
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
