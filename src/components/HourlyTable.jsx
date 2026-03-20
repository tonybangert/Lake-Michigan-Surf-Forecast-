import { motion } from 'framer-motion'
import { format, parseISO } from 'date-fns'
import { getSurfRating, degreesToCardinal } from '../data/api'

const ratingDot = {
  'wave-flat': 'bg-slate-500',
  'wave-poor': 'bg-amber-500',
  'wave-fair': 'bg-cyan-500',
  'wave-good': 'bg-emerald-500',
  'wave-epic': 'bg-violet-500',
}

export default function HourlyTable({ hours }) {
  if (!hours?.length) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-ocean-dark/60 border border-ocean-foam/15 rounded-2xl overflow-hidden"
    >
      <div className="px-4 py-3 border-b border-ocean-foam/10">
        <h4 className="text-sm font-medium text-text-secondary">Hourly Breakdown</h4>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-[10px] uppercase tracking-wider text-text-muted border-b border-ocean-foam/10">
              <th className="text-left px-4 py-2 font-medium">Time</th>
              <th className="text-center px-3 py-2 font-medium">Rating</th>
              <th className="text-right px-3 py-2 font-medium">Waves</th>
              <th className="text-right px-3 py-2 font-medium">Period</th>
              <th className="text-right px-3 py-2 font-medium">Wind</th>
              <th className="text-right px-3 py-2 font-medium">Gust</th>
              <th className="text-center px-3 py-2 font-medium">Dir</th>
              <th className="text-right px-4 py-2 font-medium">Temp</th>
            </tr>
          </thead>
          <tbody>
            {hours.map((h, i) => {
              const rating = getSurfRating(h.waveHeight, h.wavePeriod, h.windSpeed)
              const isNow = isCurrentHour(h.time)

              return (
                <tr
                  key={h.time}
                  className={`border-b border-ocean-foam/5 transition-colors hover:bg-ocean-mid/20 ${
                    isNow ? 'bg-surf-teal/5' : ''
                  }`}
                >
                  <td className="px-4 py-2.5 text-text-primary font-medium">
                    {format(parseISO(h.time), 'h a')}
                    {isNow && <span className="ml-1.5 text-[9px] text-surf-teal font-semibold">NOW</span>}
                  </td>
                  <td className="px-3 py-2.5 text-center">
                    <span className="inline-flex items-center gap-1">
                      <span className={`w-1.5 h-1.5 rounded-full ${ratingDot[rating.color]}`} />
                      <span className="text-xs text-text-secondary">{rating.label}</span>
                    </span>
                  </td>
                  <td className="px-3 py-2.5 text-right text-text-primary">
                    {h.waveHeight != null ? `${h.waveHeight} ft` : '--'}
                  </td>
                  <td className="px-3 py-2.5 text-right text-text-secondary">
                    {h.wavePeriod != null ? `${h.wavePeriod}s` : '--'}
                  </td>
                  <td className="px-3 py-2.5 text-right text-text-primary">
                    {h.windSpeed != null ? `${Math.round(h.windSpeed)}` : '--'}
                  </td>
                  <td className="px-3 py-2.5 text-right text-text-secondary">
                    {h.windGust != null ? Math.round(h.windGust) : '--'}
                  </td>
                  <td className="px-3 py-2.5 text-center text-text-secondary">
                    {degreesToCardinal(h.windDirection)}
                  </td>
                  <td className="px-4 py-2.5 text-right text-text-secondary">
                    {h.temperature != null ? `${Math.round(h.temperature)}°` : '--'}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </motion.div>
  )
}

function isCurrentHour(timeStr) {
  const now = new Date()
  const hour = parseISO(timeStr)
  return now.getFullYear() === hour.getFullYear()
    && now.getMonth() === hour.getMonth()
    && now.getDate() === hour.getDate()
    && now.getHours() === hour.getHours()
}
