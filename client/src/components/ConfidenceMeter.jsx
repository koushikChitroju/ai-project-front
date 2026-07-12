import React from 'react'
import { ShieldCheck } from 'lucide-react'

function ConfidenceMeter({ confidence = 0 }) {
  // Clamp value between 0 and 100
  const score = Math.min(Math.max(parseInt(confidence) || 0, 0), 100)
  
  // SVG Arc calculation parameters
  const radius = 50
  const strokeWidth = 10
  const normalizedRadius = radius - strokeWidth * 2
  const circumference = normalizedRadius * 2 * Math.PI
  const strokeDashoffset = circumference - (score / 100) * circumference

  // Conviction label
  let conviction = 'Moderate Conviction'
  let textColorClass = 'text-blue-400'
  if (score >= 80) {
    conviction = 'High Conviction'
    textColorClass = 'text-emerald-400'
  } else if (score < 50) {
    conviction = 'Low Conviction'
    textColorClass = 'text-red-400'
  }

  return (
    <div className="glass-panel p-6 rounded-2xl flex flex-col items-center justify-center text-center animate-fade-in shadow-xl h-full">
      <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-4 flex items-center space-x-2">
        <ShieldCheck className="h-4 w-4 text-blue-400" />
        <span>Confidence Score</span>
      </h3>

      <div className="relative flex items-center justify-center my-2">
        <svg
          height={radius * 2}
          width={radius * 2}
          className="transform -rotate-90"
        >
          {/* Background circle */}
          <circle
            stroke="#1E293B"
            fill="transparent"
            strokeWidth={strokeWidth}
            r={normalizedRadius}
            cx={radius}
            cy={radius}
          />
          {/* Progress circle */}
          <circle
            stroke="url(#confidenceGradient)"
            fill="transparent"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference + ' ' + circumference}
            style={{ strokeDashoffset }}
            strokeLinecap="round"
            r={normalizedRadius}
            cx={radius}
            cy={radius}
            className="transition-all duration-1000 ease-out"
          />
          <defs>
            <linearGradient id="confidenceGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#10B981" />
            </linearGradient>
          </defs>
        </svg>

        {/* Score label inside circle */}
        <div className="absolute text-2xl font-black text-white">
          {score}%
        </div>
      </div>

      <p className={`text-sm font-semibold tracking-wide ${textColorClass} mt-4`}>
        {conviction}
      </p>
    </div>
  )
}

export default ConfidenceMeter
