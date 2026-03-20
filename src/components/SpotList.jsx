import { useState, useEffect, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Search, Filter, MapPin } from 'lucide-react'
import SpotCard from './SpotCard'
import { spots, getFeaturedSpots } from '../data/spots'
import { fetchSpotForecast } from '../data/api'
import { getCurrentConditions } from '../hooks/useForecast'

const shores = [
  { id: 'all', label: 'All Spots' },
  { id: 'east', label: 'Michigan' },
  { id: 'west', label: 'Wisconsin' },
  { id: 'south', label: 'IL / IN' },
]

export default function SpotList({ onSelectSpot }) {
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [conditions, setConditions] = useState({})

  // Fetch current conditions for all spots
  useEffect(() => {
    const featured = getFeaturedSpots()
    // Load featured spots first, then others
    const ordered = [...featured, ...spots.filter(s => !s.featured)]

    ordered.forEach(async (spot) => {
      try {
        const data = await fetchSpotForecast(spot.lat, spot.lng)
        const current = getCurrentConditions(data)
        setConditions(prev => ({ ...prev, [spot.id]: current }))
      } catch (e) {
        // Silently fail - card will show loading state
      }
    })
  }, [])

  const filtered = useMemo(() => {
    return spots.filter(s => {
      if (filter !== 'all' && s.shore !== filter) return false
      if (search && !s.name.toLowerCase().includes(search.toLowerCase()) &&
          !s.state.toLowerCase().includes(search.toLowerCase())) return false
      return true
    })
  }, [filter, search])

  return (
    <div className="space-y-6">
      {/* Hero section */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center pt-4 pb-2"
      >
        <h2 className="text-3xl sm:text-4xl font-heading font-bold text-text-primary mb-2">
          Surf Forecast
        </h2>
        <p className="text-sm text-text-secondary max-w-md mx-auto">
          Real-time wave, wind, and weather conditions for Lake Michigan's best surf spots.
          7-day forecasts updated hourly.
        </p>
      </motion.div>

      {/* Search + filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            placeholder="Search spots..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-ocean-dark/60 border border-ocean-foam/20 rounded-xl pl-9 pr-4 py-2.5 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:border-surf-teal/50 transition-colors"
          />
        </div>

        <div className="flex gap-1.5 bg-ocean-dark/40 rounded-xl p-1 border border-ocean-foam/10">
          {shores.map(shore => (
            <button
              key={shore.id}
              onClick={() => setFilter(shore.id)}
              className={`relative px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                filter === shore.id
                  ? 'text-text-primary'
                  : 'text-text-muted hover:text-text-secondary'
              }`}
            >
              {filter === shore.id && (
                <motion.div
                  layoutId="shore-filter"
                  className="absolute inset-0 bg-ocean-surface border border-ocean-foam/30 rounded-lg"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
              <span className="relative">{shore.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Spot grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((spot, i) => (
          <SpotCard
            key={spot.id}
            spot={spot}
            conditions={conditions[spot.id]}
            onClick={() => onSelectSpot(spot)}
            index={i}
          />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12">
          <MapPin size={32} className="text-text-muted mx-auto mb-3" />
          <p className="text-text-muted">No spots found matching your search.</p>
        </div>
      )}
    </div>
  )
}
