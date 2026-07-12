import React from 'react'
import { ThumbsUp, ThumbsDown, HelpCircle } from 'lucide-react'

function RecommendationCard({ recommendation = '' }) {
  const isInvest = recommendation.toUpperCase() === 'INVEST'
  const isPass = recommendation.toUpperCase() === 'PASS'

  return (
    <div className={`p-6 rounded-2xl border text-center animate-fade-in shadow-xl relative overflow-hidden
      ${isInvest 
        ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-400' 
        : isPass
          ? 'bg-red-950/20 border-red-500/30 text-red-400'
          : 'bg-[#161D30] border-[#242F4D] text-gray-300'
      }`}
    >
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className={`absolute -right-10 -bottom-10 w-40 h-40 rounded-full blur-2xl
          ${isInvest ? 'bg-emerald-500' : isPass ? 'bg-red-500' : 'bg-blue-500'}`} 
        />
      </div>

      <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-2">
        Final Recommendation
      </h3>

      <div className="flex flex-col items-center justify-center space-y-3 mt-4 relative z-10">
        {isInvest && (
          <>
            <div className="p-4 bg-emerald-500/20 rounded-full border border-emerald-500/30">
              <ThumbsUp className="h-12 w-12 text-emerald-400" />
            </div>
            <span className="text-4xl font-extrabold tracking-widest text-emerald-400 drop-shadow-md">
              🟢 INVEST
            </span>
          </>
        )}
        
        {isPass && (
          <>
            <div className="p-4 bg-red-500/20 rounded-full border border-red-500/30">
              <ThumbsDown className="h-12 w-12 text-red-400" />
            </div>
            <span className="text-4xl font-extrabold tracking-widest text-red-400 drop-shadow-md">
              🔴 PASS
            </span>
          </>
        )}

        {!isInvest && !isPass && (
          <>
            <div className="p-4 bg-gray-500/20 rounded-full border border-gray-500/35">
              <HelpCircle className="h-12 w-12 text-gray-400" />
            </div>
            <span className="text-4xl font-extrabold tracking-widest text-gray-400 drop-shadow-md">
              NEUTRAL
            </span>
          </>
        )}
      </div>
    </div>
  )
}

export default RecommendationCard
