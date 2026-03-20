import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, MapPin, RefreshCw, ExternalLink } from 'lucide-react'
import { useForecast, getCurrentConditions, groupByDay } from '../hooks/useForecast'
import CurrentConditions from './CurrentConditions'
import ForecastChart from './ForecastChart'
import DaySelector from './DaySelector'
import HourlyTable from './HourlyTable'

export default function SpotDetail({ spot, onBack }) {
  const { data, loading, error, refetch } = useForecast(spot)
  const [dayIndex, setDayIndex] = useState(0)

  const current = data ? getCurrentConditions(data) : null
  const days = data ? groupByDay(data.hours) : []

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 rounded-xl bg-ocean-dark/60 border border-ocean-foam/20 hover:border-surf-teal/40 transition-colors"
          >
            <ArrowLeft size={18} className="text-text-secondary" />
          </button>
          <div>
            <h2 className="text-2xl font-heading font-bold text-text-primary">{spot.name}</h2>
            <div className="flex items-center gap-1.5 text-sm text-text-muted">
              <MapPin size={12} />
              <span>{spot.state} · {spot.shore} shore</span>
              <span className="mx-1">·</span>
              <span className="capitalize">{spot.difficulty}</span>
            </div>
          </div>
        </div>

        <button
          onClick={refetch}
          disabled={loading}
          className="p-2.5 rounded-xl bg-ocean-dark/60 border border-ocean-foam/20 hover:border-surf-teal/40 transition-colors disabled:opacity-50"
        >
          <RefreshCw size={16} className={`text-text-secondary ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      {/* Description */}
      <p className="text-sm text-text-secondary leading-relaxed">{spot.description}</p>

      {error && (
        <div className="bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3 text-sm text-red-400">
          Failed to load forecast: {error}
          <button onClick={refetch} className="ml-2 underline">Retry</button>
        </div>
      )}

      {/* Current Conditions */}
      <CurrentConditions conditions={current} spot={spot} daily={data?.daily} />

      {/* Day selector */}
      <DaySelector days={days} selectedIndex={dayIndex} onSelect={setDayIndex} />

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ForecastChart
          hours={data?.hours}
          dataKey="waveHeight"
          label="Wave Height"
          unit="ft"
          color="#06b6d4"
          dayIndex={dayIndex}
        />
        <ForecastChart
          hours={data?.hours}
          dataKey="windSpeed"
          label="Wind Speed"
          unit="mph"
          color="#f59e0b"
          dayIndex={dayIndex}
        />
        <ForecastChart
          hours={data?.hours}
          dataKey="wavePeriod"
          label="Wave Period"
          unit="s"
          color="#10b981"
          dayIndex={dayIndex}
        />
        <ForecastChart
          hours={data?.hours}
          dataKey="temperature"
          label="Temperature"
          unit="°F"
          color="#f97316"
          dayIndex={dayIndex}
        />
      </div>

      {/* Hourly breakdown */}
      {days[dayIndex] && (
        <HourlyTable hours={days[dayIndex].hours} />
      )}
    </motion.div>
  )
}
