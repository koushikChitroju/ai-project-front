import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import HeroSection from '../components/HeroSection'
import SearchBox from '../components/SearchBox'

function Home() {
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)

  const handleSearch = (symbol) => {
    setIsLoading(true)
    // Direct navigation to the results page for the given ticker or company name
    navigate(`/results/${encodeURIComponent(symbol)}`)
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] max-w-4xl mx-auto py-8 relative">
      {/* Visual background glow elements */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full bg-blue-500/10 blur-3xl -z-10" />
      
      {/* Content */}
      <HeroSection />
      
      <motion.div
        className="w-full"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <SearchBox onSearch={handleSearch} isLoading={isLoading} />
      </motion.div>
    </div>
  )
}

export default Home
