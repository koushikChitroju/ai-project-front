import React from 'react'
import { Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'

function HeroSection() {
  return (
    <div className="text-center py-12 md:py-20">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-6"
      >
        <Sparkles className="h-3.5 w-3.5" />
        <span>Powered by Gemini 2.5 & LangChain</span>
      </motion.div>
      
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent"
      >
        AI-Powered Investment <br className="hidden md:inline" />
        <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-emerald-400 bg-clip-text text-transparent">
          Research Agent
        </span>
      </motion.h1>
      
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="max-w-2xl mx-auto text-lg text-gray-400 leading-relaxed px-4"
      >
        Enter any public company name or stock ticker. Our AI agent compiles real-time market data, reviews recent news, and generates an investment thesis in seconds.
      </motion.p>
    </div>
  )
}

export default HeroSection
