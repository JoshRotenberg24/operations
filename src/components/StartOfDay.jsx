import { useState } from 'react'
import { useHistory } from '../hooks/useHistory'
import HistoryPanel from './HistoryPanel'

export default function StartOfDay({ onSwitchToDebrief, onPlanSaved }) {
  const [planInput, setPlanInput] = useState('')
  const [confirmed, setConfirmed] = useState(false)
  const { saveDay, getYesterday, getTodayKey } = useHistory()

  const yesterday = getYesterday()
  const unfinishedItems = yesterday?.actual ? yesterday.plan : null

  const handleLockInPlan = () => {
    if (!planInput.trim()) {
      alert('Please enter your priorities for today')
      return
    }

    saveDay(new Date(), {
      plan: planInput,
      actual: null,
      debrief: null
    })

    setConfirmed(true)
    onPlanSaved?.(planInput)

    setTimeout(() => {
      setConfirmed(false)
    }, 3000)
  }

  return (
    <div className="container">
      <h1>🌅 Start of Day</h1>

      {unfinishedItems && (
        <div className="warning-bg">
          <strong>⚡ Unfinished from yesterday:</strong>
          <p style={{ marginTop: '8px', fontSize: '0.95rem' }}>
            {unfinishedItems}
          </p>
        </div>
      )}

      <div className="card">
        <label htmlFor="plan-input" style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>
          What are your 3 priorities for today?
        </label>
        <textarea
          id="plan-input"
          value={planInput}
          onChange={(e) => setPlanInput(e.target.value)}
          placeholder="1. Priority 1&#10;2. Priority 2&#10;3. Priority 3"
          style={{ width: '100%', minHeight: '120px', resize: 'vertical' }}
        />

        <div className="button-group">
          <button
            onClick={handleLockInPlan}
            className="primary"
          >
            Lock in plan
            {confirmed && <span className="confirm-icon">✓</span>}
          </button>
          <button onClick={onSwitchToDebrief}>
            Jump to debrief
          </button>
        </div>
      </div>

      <HistoryPanel />
    </div>
  )
}
