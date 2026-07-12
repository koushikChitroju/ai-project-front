import React from 'react'
import { MinusCircle, AlertTriangle } from 'lucide-react'

function WeaknessCard({ weaknesses = [] }) {
  return (
    <div className="glass-panel p-6 rounded-2xl animate-fade-in border-amber-500/20 bg-gradient-to-br from-[#161D30] to-[#F59E0B]/5">
      <h3 className="text-sm font-semibold uppercase tracking-wider text-amber-400 mb-4 flex items-center space-x-2">
        <MinusCircle className="h-4 w-4" />
        <span>Areas of Weakness</span>
      </h3>
      
      {weaknesses.length === 0 ? (
        <p className="text-sm text-gray-500">No major weaknesses identified.</p>
      ) : (
        <ul className="space-y-3">
          {weaknesses.map((weakness, index) => (
            <li key={index} className="flex items-start space-x-3 text-sm text-gray-300">
              <AlertTriangle className="h-4.5 w-4.5 text-amber-500 shrink-0 mt-0.5" />
              <span>{weakness}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default WeaknessCard
