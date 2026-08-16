import { assetTypes } from '../data/assetTypes'

// Standardises what is being checked. Pre-selected from the sanctioned loan
// purpose; the officer can correct it if what is on site differs.
export default function AssetPicker({ selectedId, onSelect }) {
  return (
    <section className="card p-4">
      <h2 className="mb-2.5 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
        Asset type being verified
      </h2>
      <div className="grid grid-cols-3 gap-2">
        {assetTypes.map((a) => {
          const active = a.id === selectedId
          return (
            <button
              key={a.id}
              onClick={() => onSelect(a.id)}
              className={`tap flex flex-col items-center justify-center gap-1 rounded-lg border px-1 py-2 text-center transition active:scale-[0.98] ${
                active
                  ? 'border-navy bg-navy/5 ring-1 ring-navy'
                  : 'border-hairline bg-white'
              }`}
            >
              <span className="text-lg leading-none">{a.emoji}</span>
              <span
                className={`text-[10px] leading-tight ${
                  active ? 'font-semibold text-navy' : 'text-slate-500'
                }`}
              >
                {a.label}
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
