import { motion } from 'framer-motion'
import { Waves, Wind, Thermometer, Droplets, Eye, Clock } from 'lucide-react'
import { getSurfRating, degreesToCardinal, weatherCodeToInfo } from '../data/api'
import WindCompass from './WindCompass'
import { format, parseISO } from 'date-fns'

const ratingBg = {
  'wave-flat': 'from-slate-600/20 to-slate-700/10 border-slate-500/30',
  'wave-poor': 'from-amber-600/20 to-amber-700/10 border-amber-500/30',
  'wave-fair': 'from-cyan-600/20 to-cyan-700/10 border-cyan-500/30',
  'wave-good': 'from-emerald-600/20 to-emerald-700/10 border-emerald-500/30',
  'wave-epic': 'from-violet-600/20 to-violet-700/10 border-violet-500/30',
}

const ratingText = {
  'wave-flat': 'text-slate-400',
  'wave-poor': 'text-amber-400',
  'wave-fair': 'text-cyan-400',
  'wave-good': 'text-emerald-400',
  'wave-epic': 'text-violet-400',
}

export default function CurrentConditions({ conditions, spot, daily }) {
  if (!conditions) return <LoadingSkeleton />

  const rating = getSurfRating(conditions.waveHeight, conditions.wavePeriod, conditions.windSpeed)
  const weather = weatherCodeToInfo(conditions.weatherCode)
  const todayDaily = daily?.[0]

  return (
    <div className="space-y-4">
      {/* Hero rating banner */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`relative overflow-hidden bg-gradient-to-br ${ratingBg[rating.color]} border rounded-2xl p-6`}
      >
        <div className="flex items-center justify-between">
          <div>
            <div className={`text-sm font-medium uppercase tracking-wider mb-1 ${ratingText[rating.color]}`}>
              Current Conditions
            </div>
            <div className={`text-4xl font-heading font-bold ${ratingText[rating.color]}`}>
              {rating.label}
            </div>
            <div className="text-sm text-text-secondary mt-1">
              {weather.desc} · {conditions.temperature != null ? `${Math.round(conditions.temperature)}°F` : ''}
            </div>
          </div>

          <div className="text-right">
            <div className="text-5xl font-heading font-bold text-text-primary">
              {conditions.waveHeight != null ? conditions.waveHeight : '--'}
              <span className="text-lg text-text-secondary ml-1">ft</span>
            </div>
            <div className="text-xs text-text-muted mt-1">
              {conditions.wavePeriod != null ? `${conditions.wavePeriod}s period` : ''}
              {conditions.waveDirection != null ? ` · ${degreesToCardinal(conditions.waveDirection)}` : ''}
            </div>
          </div>
        </div>

        {/* Decorative wave line */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-current to-transparent opacity-30"
          style={{ color: rating.color === 'wave-epic' ? '#8b5cf6' : rating.color === 'wave-good' ? '#10b981' : '#06b6d4' }}
        />
      </motion.div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard
          icon={<Wind size={16} />}
          label="Wind"
          value={conditions.windSpeed != null ? `${Math.round(conditions.windSpeed)} mph` : '--'}
          detail={`${degreesToCardinal(conditions.windDirection)}${conditions.windGust ? ` · G${Math.round(conditions.windGust)}` : ''}`}
          delay={0}
        />
        <StatCard
          icon={<Waves size={16} />}
          label="Swell"
          value={conditions.swellHeight != null ? `${conditions.swellHeight} ft` : '--'}
          detail={conditions.swellPeriod ? `${conditions.swellPeriod}s · ${degreesToCardinal(conditions.swellDirection)}` : ''}
          delay={0.05}
        />
        <StatCard
          icon={<Thermometer size={16} />}
          label="Temperature"
          value={conditions.temperature != null ? `${Math.round(conditions.temperature)}°F` : '--'}
          detail={conditions.feelsLike != null ? `Feels ${Math.round(conditions.feelsLike)}°F` : ''}
          delay={0.1}
        />
        <StatCard
          icon={<Droplets size={16} />}
          label="Precip"
          value={conditions.precipProbability != null ? `${conditions.precipProbability}%` : '--'}
          detail={conditions.cloudCover != null ? `${conditions.cloudCover}% clouds` : ''}
          delay={0.15}
        />
      </div>

      {/* Wind compass + daily summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-ocean-dark/60 border border-ocean-foam/15 rounded-2xl p-5 flex items-center justify-center"
        >
          <WindCompass
            direction={conditions.windDirection}
            speed={conditions.windSpeed}
            gust={conditions.windGust}
            size={130}
          />
        </motion.div>

        {todayDaily && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="bg-ocean-dark/60 border border-ocean-foam/15 rounded-2xl p-5 space-y-3"
          >
            <h4 className="text-sm font-medium text-text-secondary">Today's Summary</h4>
            <div className="space-y-2">
              <SummaryRow label="High / Low" value={`${Math.round(todayDaily.tempMax)}° / ${Math.round(todayDaily.tempMin)}°`} />
              <SummaryRow label="Max Wind" value={`${Math.round(todayDaily.windMax)} mph`} />
              <SummaryRow label="Max Gusts" value={`${Math.round(todayDaily.gustMax)} mph`} />
              {todayDaily.sunrise && (
                <SummaryRow label="Sunrise" value={format(parseISO(todayDaily.sunrise), 'h:mm a')} />
              )}
              {todayDaily.sunset && (
                <SummaryRow label="Sunset" value={format(parseISO(todayDaily.sunset), 'h:mm a')} />
              )}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}

function StatCard({ icon, label, value, detail, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="bg-ocean-dark/60 border border-ocean-foam/15 rounded-2xl px-4 py-3"
    >
      <div className="flex items-center gap-1.5 text-text-muted text-[10px] uppercase tracking-wider mb-1.5">
        {icon}
        {label}
      </div>
      <div className="text-lg font-heading font-bold text-text-primary">{value}</div>
      {detail && <div className="text-xs text-text-muted mt-0.5">{detail}</div>}
    </motion.div>
  )
}

function SummaryRow({ label, value }) {
  return (
    <div className="flex justify-between items-center text-sm">
      <span className="text-text-muted">{label}</span>
      <span className="text-text-primary font-medium">{value}</span>
    </div>
  )
}

function LoadingSkeleton() {
  return (
    <div className="space-y-4">
      <div className="bg-ocean-dark/60 border border-ocean-foam/15 rounded-2xl p-6 h-36 animate-pulse" />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[0, 1, 2, 3].map(i => (
          <div key={i} className="bg-ocean-dark/60 border border-ocean-foam/15 rounded-2xl p-4 h-20 animate-pulse" />
        ))}
      </div>
    </div>
  )
}
