import { motion } from 'framer-motion'
import { format, parseISO, isToday, isTomorrow } from 'date-fns'

export default function DaySelector({ days, selectedIndex, onSelect }) {
  if (!days?.length) return null

  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
      {days.map((day, i) => {
        const date = parseISO(day.date)
        const isActive = i === selectedIndex
        const dayLabel = isToday(date) ? 'Today' : isTomorrow(date) ? 'Tomorrow' : format(date, 'EEE')

        return (
          <button
            key={day.date}
            onClick={() => onSelect(i)}
            className={`relative flex flex-col items-center min-w-[72px] px-3 py-2.5 rounded-xl transition-colors ${
              isActive
                ? 'text-text-primary'
                : 'text-text-muted hover:text-text-secondary hover:bg-ocean-mid/30'
            }`}
          >
            {isActive && (
              <motion.div
                layoutId="day-indicator"
                className="absolute inset-0 bg-ocean-surface border border-surf-teal/30 rounded-xl"
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              />
            )}
            <span className="relative text-xs font-medium">{dayLabel}</span>
            <span className="relative text-[10px] mt-0.5 opacity-60">
              {format(date, 'M/d')}
            </span>
            <span className="relative text-sm font-bold font-heading mt-1">
              {day.maxWave > 0 ? `${day.maxWave}ft` : 'Flat'}
            </span>
          </button>
        )
      })}
    </div>
  )
}
