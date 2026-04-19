import { useState, useEffect } from 'react'
import { useClaudeAPI } from './hooks/useClaudeAPI'
import StartOfDay from './components/StartOfDay'
import EndOfDay from './components/EndOfDay'

export default function App() {
  const [mode, setMode] = useState('start') // 'start' or 'debrief'
  const [apiKeySet, setApiKeySet] = useState(false)
  const [showApiKeyModal, setShowApiKeyModal] = useState(false)
  const [tempApiKey, setTempApiKey] = useState('')

  const { getApiKey, setApiKey } = useClaudeAPI()

  useEffect(() => {
    const key = getApiKey()
    if (key) {
      setApiKeySet(true)
    } else {
      setShowApiKeyModal(true)
    }
  }, [getApiKey])

  const handleSaveApiKey = () => {
    if (!tempApiKey.trim()) {
      alert('Please enter your API key')
      return
    }

    setApiKey(tempApiKey)
    setApiKeySet(true)
    setShowApiKeyModal(false)
    setTempApiKey('')
  }

  const handleChangeApiKey = () => {
    setShowApiKeyModal(true)
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--color-bg-primary)' }}>
      {showApiKeyModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: 'var(--color-bg-primary)',
            padding: '32px',
            borderRadius: '8px',
            maxWidth: '400px',
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)'
          }}>
            <h2 style={{ marginBottom: '16px' }}>🔑 API Key Setup</h2>
            <p style={{ marginBottom: '16px', color: 'var(--color-text-secondary)' }}>
              Enter your Claude API key from{' '}
              <a href="https://console.anthropic.com/account/keys" target="_blank" rel="noopener noreferrer">
                console.anthropic.com
              </a>
            </p>
            <input
              type="password"
              value={tempApiKey}
              onChange={(e) => setTempApiKey(e.target.value)}
              placeholder="sk-ant-..."
              style={{ width: '100%', marginBottom: '16px' }}
            />
            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                onClick={handleSaveApiKey}
                className="primary"
                style={{ flex: 1 }}
              >
                Save Key
              </button>
              {apiKeySet && (
                <button onClick={() => setShowApiKeyModal(false)}>
                  Cancel
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '16px',
        borderBottom: '1px solid var(--color-border)',
        backgroundColor: 'var(--color-bg-secondary)'
      }}>
        <h1 style={{ fontSize: '1.5rem', margin: 0 }}>📋 Solenzo</h1>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <div className="button-group" style={{ margin: 0 }}>
            <button
              onClick={() => setMode('start')}
              style={{
                backgroundColor: mode === 'start' ? 'var(--color-accent)' : 'transparent',
                color: mode === 'start' ? 'white' : 'var(--color-text-primary)',
                borderColor: mode === 'start' ? 'var(--color-accent)' : 'var(--color-border)'
              }}
            >
              🌅 Start
            </button>
            <button
              onClick={() => setMode('debrief')}
              style={{
                backgroundColor: mode === 'debrief' ? 'var(--color-accent)' : 'transparent',
                color: mode === 'debrief' ? 'white' : 'var(--color-text-primary)',
                borderColor: mode === 'debrief' ? 'var(--color-accent)' : 'var(--color-border)'
              }}
            >
              🌙 Debrief
            </button>
          </div>
          <button onClick={handleChangeApiKey} style={{ fontSize: '0.85rem', padding: '6px 12px' }}>
            🔑
          </button>
        </div>
      </div>

      {mode === 'start' ? (
        <StartOfDay onSwitchToDebrief={() => setMode('debrief')} />
      ) : (
        <EndOfDay onSwitchToStart={() => setMode('start')} />
      )}
    </div>
  )
}
