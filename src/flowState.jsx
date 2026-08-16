import { createContext, useContext, useState } from 'react'
import { loan } from './data/mockData'

// Shared demo state: the toggles an evaluator flips on one screen need to be
// visible on later screens (e.g. an operator mismatch on Screen 6 must produce
// the escalated version of Screen 7).
const FlowContext = createContext(null)

export function FlowProvider({ children }) {
  const [riskLevel, setRiskLevel] = useState('high')
  const [operatorResult, setOperatorResult] = useState('match') // 'match' | 'mismatch'
  const [locationMatch, setLocationMatch] = useState(true)
  const [photoCaptured, setPhotoCaptured] = useState(false)
  const [selfieCaptured, setSelfieCaptured] = useState(false)
  const [assetTypeId, setAssetTypeId] = useState(loan.assetTypeId)

  return (
    <FlowContext.Provider
      value={{
        riskLevel,
        setRiskLevel,
        operatorResult,
        setOperatorResult,
        locationMatch,
        setLocationMatch,
        photoCaptured,
        setPhotoCaptured,
        selfieCaptured,
        setSelfieCaptured,
        assetTypeId,
        setAssetTypeId,
      }}
    >
      {children}
    </FlowContext.Provider>
  )
}

export function useFlow() {
  const ctx = useContext(FlowContext)
  if (!ctx) throw new Error('useFlow must be used inside FlowProvider')
  return ctx
}
