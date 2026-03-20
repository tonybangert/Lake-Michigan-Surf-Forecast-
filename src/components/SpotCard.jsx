import { motion } from 'framer-motion'
import { MapPin, Waves, Wind, ArrowRight } from 'lucide-react'
import { getSurfRating, degreesToCardinal } from '../data/api'

const ratingColors = {
  'wave-flat': 'bg-slate-500/20 text-slate-400',
  'wave-poor': 'bg-amber-500/20 text-amber-400',
  'wave-fair': 'bg-cyan-500/20 text-cyan-400',
  'wave-good': 'bg-emerald-500/20 text-emerald-400',
  'wave-epic': 'bg-violet-500/20 text-violet-400',
}

const ratingDots = {
  'wave-flat': 'bg-slate-500',
  'wave-poor': 'bg-amber-500',
  'wave-fair': 'bg-cyan-500',
  'wave-good': 'bg-emerald-500',
  'wave-epic': 'bg-violet-500',
}

export default function SpotCard({ spot, conditions, onClick, index = 0 }) {
  const rating = conditions
    ? getSurfRating(conditions.waveHeight, conditions.wavePeriod, conditions.windSpeed)
    : null

  return (
    <motion.button
      onClick={onClick}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      className="w-full text-left bg-ocean-dark/80 backdrop-blur-sm border border-ocean-foam/20 rounded-2xl p-5 hover:border-surf-teal/40 transition-colors group cursor-pointer"
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-heading text-lg font-semibold text-text-primary">
              {spot.name}
            </h3>
            {spot.featured && (
              <span className="text-[10px] font-medium px-1.5 py-0.5 bg-surf-teal/20 text-surf-teal rounded-full uppercase tracking-wider">
                Popular
              </span>
            )}
          </div>
          <div className="flex items-center gap-1 text-text-muted text-xs">
            <MapPin size={11} />
            <span>{spot.state}</span>
            <span className="mx-1">·</span>
            <span className="capitalize">{spot.shore} shore</span>
          </div>
        </div>

        {rating && (
          <span className={`text-xs font-medium px-2.5 py-1 rounded-full flex items-center gap-1.5 ${ratingColors[rating.color]}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${ratingDots[rating.color]}`} />
            {rating.label}
          </span>
        )}
      </div>

      {conditions ? (
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-ocean-mid/50 rounded-xl px-3 py-2.5">
            <div className="flex items-center gap-1 text-text-muted text-[10px] uppercase tracking-wider mb-1">
              <Waves size={10} />
              Waves
            </div>
            <div className="text-xl font-heading font-bold text-text-primary">
              {conditions.waveHeight != null ? `${conditions.waveHeight}` : '--'}
              <span className="text-xs font-body text-text-secondary ml-0.5">ft</span>
            </div>
          </div>

          <div className="bg-ocean-mid/50 rounded-xl px-3 py-2.5">
            <div className="flex items-center gap-1 text-text-muted text-[10px] uppercase tracking-wider mb-1">
              <Wind size={10} />
              Wind
            </div>
            <div className="text-xl font-heading font-bold text-text-primary">
              {conditions.windSpeed != null ? Math.round(conditions.windSpeed) : '--'}
              <span className="text-xs font-body text-text-secondary ml-0.5">mph</span>
            </div>
          </div>

          <div className="bg-ocean-mid/50 rounded-xl px-3 py-2.5">
            <div className="text-text-muted text-[10px] uppercase tracking-wider mb-1">
              Period
            </div>
            <div className="text-xl font-heading font-bold text-text-primary">
              {conditions.wavePeriod != null ? `${conditions.wavePeriod}` : '--'}
              <span className="text-xs font-body text-text-secondary ml-0.5">s</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-3">
          {[0, 1, 2].map(i => (
            <div key={i} className="bg-ocean-mid/50 rounded-xl px-3 py-2.5 h-16 animate-pulse" />
          ))}
        </div>
      )}

      <div className="flex items-center justify-between mt-3 pt-3 border-t border-ocean-foam/10">
        <span className="text-xs text-text-muted">
          Best: {spot.bestSwell} swell · {spot.bestWind} wind
        </span>
        <ArrowRight size={14} className="text-text-muted group-hover:text-surf-teal transition-colors" />
      </div>
    </motion.button>
  )
}
