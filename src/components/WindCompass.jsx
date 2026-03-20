import { motion } from 'framer-motion'
import { degreesToCardinal } from '../data/api'

export default function WindCompass({ direction, speed, gust, size = 100 }) {
  const r = size / 2
  const innerR = r - 12

  return (
    <div className="flex flex-col items-center gap-2">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {/* Outer ring */}
        <circle cx={r} cy={r} r={r - 2} fill="none" stroke="rgba(42, 85, 128, 0.5)" strokeWidth="1" />
        <circle cx={r} cy={r} r={innerR} fill="rgba(15, 31, 56, 0.6)" stroke="rgba(42, 85, 128, 0.3)" strokeWidth="1" />

        {/* Cardinal markers */}
        {['N', 'E', 'S', 'W'].map((label, i) => {
          const angle = i * 90 - 90
          const rad = (angle * Math.PI) / 180
          const tx = r + (innerR + 6) * Math.cos(rad)
          const ty = r + (innerR + 6) * Math.sin(rad)
          return (
            <text
              key={label}
              x={tx}
              y={ty}
              textAnchor="middle"
              dominantBaseline="central"
              fill={label === 'N' ? '#06b6d4' : '#5a7494'}
              fontSize="9"
              fontWeight={label === 'N' ? '700' : '400'}
              fontFamily="Inter, sans-serif"
            >
              {label}
            </text>
          )
        })}

        {/* Wind direction arrow */}
        {direction != null && (
          <motion.g
            initial={{ rotate: 0 }}
            animate={{ rotate: direction }}
            transition={{ type: 'spring', stiffness: 60, damping: 15 }}
            style={{ originX: `${r}px`, originY: `${r}px` }}
          >
            <line
              x1={r} y1={r + innerR * 0.4}
              x2={r} y2={r - innerR * 0.65}
              stroke="#06b6d4"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <polygon
              points={`${r},${r - innerR * 0.65} ${r - 5},${r - innerR * 0.45} ${r + 5},${r - innerR * 0.45}`}
              fill="#06b6d4"
            />
          </motion.g>
        )}

        {/* Center speed label */}
        <text
          x={r}
          y={r - 3}
          textAnchor="middle"
          fill="#f0f6ff"
          fontSize="14"
          fontWeight="700"
          fontFamily="Space Grotesk, sans-serif"
        >
          {speed != null ? Math.round(speed) : '--'}
        </text>
        <text
          x={r}
          y={r + 10}
          textAnchor="middle"
          fill="#5a7494"
          fontSize="8"
          fontFamily="Inter, sans-serif"
        >
          mph
        </text>
      </svg>

      <div className="text-center">
        <span className="text-xs text-text-secondary">
          {degreesToCardinal(direction)}
        </span>
        {gust != null && (
          <span className="text-xs text-text-muted ml-2">
            G{Math.round(gust)}
          </span>
        )}
      </div>
    </div>
  )
}
