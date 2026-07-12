import React from 'react'
import { ShieldAlert, Info } from 'lucide-react'

function RiskCard({ risks = [] }) {
  return (
    <div className="glass-panel p-6 rounded-2xl animate-fade-in border-red-500/20 bg-gradient-to-br from-[#161D30] to-[#EF4444]/5">
      <h3 className="text-sm font-semibold uppercase tracking-wider text-red-400 mb-4 flex items-center space-x-2">
        <ShieldAlert className="h-4 w-4" />
        <span>Critical Risks</span>
      </h3>
      
      {risks.length === 0 ? (
        <p className="text-sm text-gray-500">No critical risks identified.</p>
      ) : (
        <ul className="space-y-3">
          {risks.map((risk, index) => (
            <li key={index} className="flex items-start space-x-3 text-sm text-gray-300">
              <Info className="h-4.5 w-4.5 text-red-500 shrink-0 mt-0.5" />
              <span>{risk}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default RiskCard
