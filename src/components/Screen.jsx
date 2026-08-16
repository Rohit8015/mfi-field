import { useNavigationType } from 'react-router-dom'

// Scrollable body under the TopBar. Forward navigation slides left, browser /
// back-arrow navigation (POP) slides right.
export default function Screen({ children }) {
  const navType = useNavigationType()
  const anim = navType === 'POP' ? 'slide-back' : 'slide-forward'

  return (
    <div
      className={`phone-scroll flex-1 overflow-y-auto bg-page px-4 pb-24 pt-4 ${anim}`}
    >
      {children}
    </div>
  )
}
