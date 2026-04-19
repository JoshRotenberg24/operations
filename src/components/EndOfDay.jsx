import { useState, useEffect } from 'react'
import { useHistory } from '../hooks/useHistory'
import { useClaudeAPI } from '../hooks/useClaudeAPI'
import HistoryPanel from './HistoryPanel'

export default function EndOfDay({ onSwitchToStart }) {
  const [actualInput, setActualInput] = useState('')
  const [debrief, setDebrief] = useState(null)
  const [debriefError, setDebriefError] = useState(null)

  const { saveDay, getDay, getTodayKey, getYesterday } = useHistory()
  const { callDebrief, loading, error, getApiKey } = useClaudeAPI()

  const todayKey = getTodayKey()
  const today = getDay(new Date())
  const yesterday = getYesterday()

  useEffect(() => {
    if (today && today.actual) {
      setActualInput(today.actual)
    }
  }, [today])

  const handleGetDebrief = async () => {
    if (!actualInput.trim()) {
      alert('Please enter what you actually did today')
      return
    }

    if (!today || !today.plan) {
      alert('Please lock in your plan for today first')
      return
    }

    setDebriefError(null)

    try {
      const response = await callDebrief(
        today.plan,
        actualInput,
        yesterday
      )

      setDebrief(response)

      // Auto-save the day with debrief
      saveDay(new Date(), {
        plan: today.plan,
        actual: actualInput,
        debrief: response
      })
    } catch (err) {
      setDebriefError(err.message)
    }
  }

  return (
    <div className="container">
      <h1>🌙 End of Day Debrief</h1>

      <div className="card">
        <label htmlFor="actual-input" style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>
          What did you actually do today?
        </label>
        <textarea
          id="actual-input"
          value={actualInput}
          onChange={(e) => setActualInput(e.target.value)}
          placeholder="Describe what you accomplished and what got in the way..."
          style={{ width: '100%', minHeight: '120px', resize: 'vertical' }}
        />

        <div className="button-group">
          <button
            onClick={handleGetDebrief}
            className="primary"
            disabled={loading}
          >
            {loading ? 'Getting debrief...' : 'Get my debrief'}
          </button>
          <button onClick={onSwitchToStart}>
            Back to start of day
          </button>
        </div>

        {debriefError && (
          <div className="error-message">
            <strong>Error:</strong> {debriefError}
          </div>
        )}

        {error && (
          <div className="error-message">
            <strong>API Error:</strong> {error}
          </div>
        )}
      </div>

      {debrief && (
        <div className="debrief-card">
          {debrief}
        </div>
      )}

      <HistoryPanel />
    </div>
  )
}
