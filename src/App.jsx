import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Header from './components/Header'
import SpotList from './components/SpotList'
import SpotDetail from './components/SpotDetail'
import WaveAnimation from './components/WaveAnimation'

export default function App() {
  const [selectedSpot, setSelectedSpot] = useState(null)

  return (
    <div className="min-h-screen bg-ocean-deep relative">
      {/* Background wave animation */}
      <WaveAnimation intensity={1} className="fixed z-0 opacity-40" />

      {/* Content */}
      <div className="relative z-10">
        <Header />

        <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
          <AnimatePresence mode="wait">
            {selectedSpot ? (
              <SpotDetail
                key={selectedSpot.id}
                spot={selectedSpot}
                onBack={() => setSelectedSpot(null)}
              />
            ) : (
              <SpotList onSelectSpot={setSelectedSpot} />
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}
