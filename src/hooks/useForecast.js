import { useState, useEffect, useCallback } from 'react'
import { fetchSpotForecast } from '../data/api'

export function useForecast(spot) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const load = useCallback(async () => {
    if (!spot) return
    setLoading(true)
    setError(null)
    try {
      const result = await fetchSpotForecast(spot.lat, spot.lng)
      setData(result)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [spot?.id])

  useEffect(() => {
    load()
  }, [load])

  return { data, loading, error, refetch: load }
}

// Get the current hour's data from the forecast
export function getCurrentConditions(data) {
  if (!data?.hours?.length) return null
  const now = new Date()
  const currentHour = now.toISOString().slice(0, 13)

  // Find closest hour
  let closest = data.hours[0]
  let minDiff = Infinity
  for (const h of data.hours) {
    const diff = Math.abs(new Date(h.time) - now)
    if (diff < minDiff) {
      minDiff = diff
      closest = h
    }
  }
  return closest
}

// Group hourly data by day
export function groupByDay(hours) {
  if (!hours?.length) return []
  const groups = {}
  for (const h of hours) {
    const day = h.time.slice(0, 10)
    if (!groups[day]) groups[day] = []
    groups[day].push(h)
  }
  return Object.entries(groups).map(([date, hours]) => ({
    date,
    hours,
    maxWave: Math.max(...hours.map(h => h.waveHeight || 0)),
    avgWind: Math.round(hours.reduce((s, h) => s + (h.windSpeed || 0), 0) / hours.length),
    maxGust: Math.max(...hours.map(h => h.windGust || 0)),
  }))
}
