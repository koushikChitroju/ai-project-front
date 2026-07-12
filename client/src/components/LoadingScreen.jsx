import React, { useState, useEffect } from 'react'
import { Loader2 } from 'lucide-react'

const LOADING_STEPS = [
  "Connecting to financial databases...",
  "Retrieving stock metrics from Yahoo Finance...",
  "Fetching recent company headlines via RSS news feeds...",
  "Parsing collected sources...",
  "Invoking LangChain analysis agent...",
  "Reasoning through business model strengths & weaknesses...",
  "Evaluating risks and growth opportunities...",
  "Structuring final investment recommendation..."
]

function LoadingScreen({ company }) {
  const [stepIndex, setStepIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setStepIndex((prevIndex) => (prevIndex + 1) % LOADING_STEPS.length)
    }, 2800)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 max-w-lg mx-auto text-center animate-fade-in">
      <div className="p-6 rounded-2xl glass-panel relative mb-6">
        <div className="absolute inset-0 bg-blue-500/10 rounded-2xl blur-xl" />
        <Loader2 className="h-10 w-10 text-blue-500 animate-spin relative z-10" />
      </div>
      
      <h3 className="text-xl font-bold text-white mb-2">
        Analyzing {company}...
      </h3>
      
      <div className="h-6 overflow-hidden">
        <p className="text-sm text-gray-400 animate-pulse transition-all duration-500">
          {LOADING_STEPS[stepIndex]}
        </p>
      </div>

      <div className="w-48 h-1 bg-[#161D30] rounded-full mt-6 mx-auto overflow-hidden">
        <div className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 animate-infinite-loading rounded-full" style={{ width: '40%', animation: 'loadingBar 1.8s infinite ease-in-out' }} />
      </div>

      <style>{`
        @keyframes loadingBar {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(250%); }
        }
      `}</style>
    </div>
  )
}

export default LoadingScreen
