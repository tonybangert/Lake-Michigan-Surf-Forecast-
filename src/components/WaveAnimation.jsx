import { motion } from 'framer-motion'

// Animated SVG wave background
export default function WaveAnimation({ intensity = 1, className = '' }) {
  const height = 120
  const duration = Math.max(3, 8 - intensity * 1.5)

  return (
    <div className={`absolute inset-x-0 bottom-0 overflow-hidden pointer-events-none ${className}`}>
      <motion.svg
        viewBox={`0 0 1440 ${height}`}
        className="w-[200%] min-w-[800px]"
        style={{ height }}
        animate={{ x: [0, '-50%'] }}
        transition={{ duration, repeat: Infinity, ease: 'linear' }}
      >
        <defs>
          <linearGradient id="wave-grad-1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(6, 182, 212, 0.15)" />
            <stop offset="100%" stopColor="rgba(6, 182, 212, 0.02)" />
          </linearGradient>
          <linearGradient id="wave-grad-2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(59, 130, 246, 0.1)" />
            <stop offset="100%" stopColor="rgba(59, 130, 246, 0.01)" />
          </linearGradient>
        </defs>
        <path
          d={`M0,${height * 0.6} C180,${height * 0.3} 360,${height * 0.8} 720,${height * 0.5} C1080,${height * 0.2} 1260,${height * 0.7} 1440,${height * 0.5} L1440,${height} L0,${height} Z`}
          fill="url(#wave-grad-1)"
        />
        <path
          d={`M0,${height * 0.7} C240,${height * 0.4} 480,${height * 0.9} 720,${height * 0.6} C960,${height * 0.3} 1200,${height * 0.8} 1440,${height * 0.6} L1440,${height} L0,${height} Z`}
          fill="url(#wave-grad-2)"
        />
      </motion.svg>
    </div>
  )
}
