import { useHistory } from '../hooks/useHistory'

export default function HistoryPanel() {
  const { getYesterday, getDay, getTodayKey } = useHistory()

  const yesterday = getYesterday()
  const todayKey = getTodayKey()
  const today = getDay(new Date())

  const truncate = (text, maxLength = 150) => {
    if (!text) return 'Not logged'
    if (text.length <= maxLength) return text
    return text.substring(0, maxLength) + '...'
  }

  return (
    <div className="card">
      <h3 className="section-title">📊 History</h3>
      <div className="history-grid">
        <div className="history-column">
          <h3>Yesterday</h3>
          {yesterday ? (
            <>
              <div className="history-item">
                <div className="history-item-label">Plan</div>
                <div>{truncate(yesterday.plan)}</div>
              </div>
              <div className="history-item">
                <div className="history-item-label">Actual</div>
                <div>{truncate(yesterday.actual)}</div>
              </div>
              {yesterday.debrief && (
                <div className="history-item">
                  <div className="history-item-label">Debrief</div>
                  <div>{truncate(yesterday.debrief)}</div>
                </div>
              )}
            </>
          ) : (
            <div style={{ color: '#999', fontSize: '0.9rem' }}>No data yet</div>
          )}
        </div>

        <div className="history-column">
          <h3>Today</h3>
          {today ? (
            <>
              <div className="history-item">
                <div className="history-item-label">Plan</div>
                <div>{truncate(today.plan)}</div>
              </div>
              {today.actual && (
                <div className="history-item">
                  <div className="history-item-label">Actual</div>
                  <div>{truncate(today.actual)}</div>
                </div>
              )}
              {today.debrief && (
                <div className="history-item">
                  <div className="history-item-label">Debrief</div>
                  <div>{truncate(today.debrief)}</div>
                </div>
              )}
            </>
          ) : (
            <div style={{ color: '#999', fontSize: '0.9rem' }}>No data yet</div>
          )}
        </div>
      </div>
    </div>
  )
}
