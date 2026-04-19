import { useState, useCallback } from 'react'

const API_URL = 'https://api.anthropic.com/v1/messages'
const MODEL = 'claude-opus-4-7'

export const useClaudeAPI = () => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const getApiKey = useCallback(() => {
    return localStorage.getItem('claude_api_key') || null
  }, [])

  const setApiKey = useCallback((key) => {
    localStorage.setItem('claude_api_key', key)
  }, [])

  const buildDebriefPrompt = (plan, actual, yesterdayData) => {
    let prompt = `# Accountability Debrief\n\n`

    prompt += `## TODAY'S PLAN\n${plan}\n\n`

    prompt += `## WHAT ACTUALLY HAPPENED\n${actual}\n\n`

    if (yesterdayData) {
      prompt += `## YESTERDAY'S DATA (for pattern recognition)\n`
      prompt += `Plan: ${yesterdayData.plan || 'N/A'}\n`
      prompt += `Actual: ${yesterdayData.actual || 'N/A'}\n`
      if (yesterdayData.debrief) {
        prompt += `Debrief: ${yesterdayData.debrief.substring(0, 200)}...\n`
      }
      prompt += `\n`
    }

    prompt += `## YOUR TASK\nBe direct and incisive. Ask 2-3 hard-hitting questions about the gap between plan and reality. Offer 1 concrete recommendation. Keep it under 150 words. No fluff, no pleasantries.`

    return prompt
  }

  const callDebrief = useCallback(async (plan, actual, yesterdayData) => {
    const apiKey = getApiKey()

    if (!apiKey) {
      setError('API key not found. Please set your Claude API key.')
      throw new Error('Missing API key')
    }

    setLoading(true)
    setError(null)

    try {
      const prompt = buildDebriefPrompt(plan, actual, yesterdayData)

      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'x-api-key': apiKey,
          'content-type': 'application/json',
          'anthropic-version': '2023-06-01'
        },
        body: JSON.stringify({
          model: MODEL,
          max_tokens: 500,
          messages: [
            {
              role: 'user',
              content: prompt
            }
          ]
        })
      })

      if (!response.ok) {
        const errorData = await response.json()
        const errorMsg = errorData.error?.message || `API Error: ${response.status}`
        setError(errorMsg)
        throw new Error(errorMsg)
      }

      const data = await response.json()
      const debrief = data.content[0].text

      setLoading(false)
      return debrief
    } catch (err) {
      setLoading(false)
      setError(err.message)
      throw err
    }
  }, [getApiKey])

  return {
    callDebrief,
    getApiKey,
    setApiKey,
    loading,
    error,
    setError
  }
}
