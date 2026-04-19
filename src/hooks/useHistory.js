import { useState, useCallback } from 'react'

const HISTORY_KEY = 'solenzo_history'

const getDateKey = (date) => {
  const d = new Date(date)
  return d.toISOString().split('T')[0]
}

export const useHistory = () => {
  const [history, setHistory] = useState(() => {
    try {
      const stored = localStorage.getItem(HISTORY_KEY)
      return stored ? JSON.parse(stored) : {}
    } catch {
      return {}
    }
  })

  const getHistory = useCallback(() => {
    return history
  }, [history])

  const saveDay = useCallback((date, { plan, actual, debrief }) => {
    const key = getDateKey(date)
    const updated = {
      ...history,
      [key]: {
        plan,
        actual: actual || null,
        debrief: debrief || null,
        timestamp: new Date().toISOString()
      }
    }
    setHistory(updated)
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updated))
    return updated[key]
  }, [history])

  const getDay = useCallback((date) => {
    const key = getDateKey(date)
    return history[key] || null
  }, [history])

  const getYesterdayKey = useCallback(() => {
    const today = new Date()
    const yesterday = new Date(today.getTime() - 24 * 60 * 60 * 1000)
    return getDateKey(yesterday)
  }, [])

  const getTodayKey = useCallback(() => {
    return getDateKey(new Date())
  }, [])

  const getYesterday = useCallback(() => {
    const key = getYesterdayKey()
    return history[key] || null
  }, [history, getYesterdayKey])

  return {
    getHistory,
    saveDay,
    getDay,
    getYesterdayKey,
    getTodayKey,
    getYesterday,
    allDays: history
  }
}
