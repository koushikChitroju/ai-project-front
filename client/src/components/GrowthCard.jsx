import React from 'react'
import { TrendingUp, ArrowUpRight } from 'lucide-react'

function GrowthCard({ growth = [] }) {
  return (
    <div className="glass-panel p-6 rounded-2xl animate-fade-in border-blue-500/20 bg-gradient-to-br from-[#161D30] to-[#3B82F6]/5">
      <h3 className="text-sm font-semibold uppercase tracking-wider text-blue-400 mb-4 flex items-center space-x-2">
        <TrendingUp className="h-4 w-4" />
        <span>Growth Opportunities</span>
      </h3>
      
      {growth.length === 0 ? (
        <p className="text-sm text-gray-500">No specific growth opportunities identified.</p>
      ) : (
        <ul className="space-y-3">
          {growth.map((opportunity, index) => (
            <li key={index} className="flex items-start space-x-3 text-sm text-gray-300">
              <ArrowUpRight className="h-4.5 w-4.5 text-blue-400 shrink-0 mt-0.5" />
              <span>{opportunity}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default GrowthCard
