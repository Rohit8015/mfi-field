import { BatteryMedium, Signal, Wifi } from 'lucide-react'

// Mock device status bar so the frame reads as a real phone. The clock is
// frozen at the demo time used throughout the flow.
export default function StatusBar({ role = 'officer' }) {
  const bg =
    role === 'manager'
      ? 'bg-plum'
      : role === 'splash'
        ? 'bg-transparent'
        : 'bg-navy'

  return (
    <div
      className={`flex shrink-0 items-center justify-between px-5 pb-1 pt-2 text-[11px] font-semibold text-white ${bg}`}
    >
      <span>2:14 PM</span>
      <div className="flex items-center gap-1.5">
        <Signal size={13} />
        <Wifi size={13} />
        <BatteryMedium size={16} />
      </div>
    </div>
  )
}
