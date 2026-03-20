import { Waves } from 'lucide-react'

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-ocean-deep/90 backdrop-blur-lg border-b border-ocean-foam/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-surf-teal to-surf-blue flex items-center justify-center">
            <Waves size={18} className="text-white" />
          </div>
          <div>
            <h1 className="text-base font-heading font-bold text-text-primary leading-tight">
              Lake Michigan Surf
            </h1>
            <p className="text-[10px] text-text-muted uppercase tracking-widest">
              Forecast
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-text-muted hidden sm:block">
            Real-time data via Open-Meteo
          </span>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs text-emerald-400 font-medium">Live</span>
          </div>
        </div>
      </div>
    </header>
  )
}
