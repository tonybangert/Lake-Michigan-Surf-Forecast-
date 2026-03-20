import { useMemo } from 'react'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { format, parseISO } from 'date-fns'

export default function ForecastChart({ hours, dataKey = 'waveHeight', label = 'Wave Height', unit = 'ft', color = '#06b6d4', dayIndex = 0 }) {
  const chartData = useMemo(() => {
    if (!hours?.length) return []
    // Show 24 hours for the selected day
    const startIdx = dayIndex * 24
    const slice = hours.slice(startIdx, startIdx + 24)
    return slice.map(h => ({
      ...h,
      hour: format(parseISO(h.time), 'ha'),
      displayTime: format(parseISO(h.time), 'h:mm a'),
    }))
  }, [hours, dayIndex, dataKey])

  if (!chartData.length) return null

  return (
    <div className="bg-ocean-dark/60 backdrop-blur-sm border border-ocean-foam/15 rounded-2xl p-4">
      <h4 className="text-sm font-medium text-text-secondary mb-3">{label}</h4>
      <ResponsiveContainer width="100%" height={180}>
        <AreaChart data={chartData} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
          <defs>
            <linearGradient id={`grad-${dataKey}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.3} />
              <stop offset="95%" stopColor={color} stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(42, 85, 128, 0.2)" strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="hour"
            tick={{ fill: '#5a7494', fontSize: 10 }}
            tickLine={false}
            axisLine={false}
            interval={2}
          />
          <YAxis
            tick={{ fill: '#5a7494', fontSize: 10 }}
            tickLine={false}
            axisLine={false}
            domain={[0, 'auto']}
          />
          <Tooltip content={<CustomTooltip unit={unit} label={label} />} />
          <Area
            type="monotone"
            dataKey={dataKey}
            stroke={color}
            strokeWidth={2}
            fill={`url(#grad-${dataKey})`}
            dot={false}
            activeDot={{ r: 4, fill: color, stroke: '#0a1628', strokeWidth: 2 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

function CustomTooltip({ active, payload, unit, label }) {
  if (!active || !payload?.length) return null
  const data = payload[0].payload

  return (
    <div className="bg-ocean-dark/95 backdrop-blur-md border border-ocean-foam/30 rounded-xl px-3 py-2 shadow-xl">
      <p className="text-xs text-text-muted mb-1">{data.displayTime}</p>
      <p className="text-sm font-semibold text-text-primary">
        {payload[0].value != null ? `${payload[0].value} ${unit}` : '--'}
      </p>
    </div>
  )
}
