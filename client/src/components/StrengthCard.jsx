import React from 'react'
import { PlusCircle, CheckCircle2 } from 'lucide-react'

function StrengthCard({ strengths = [] }) {
  return (
    <div className="glass-panel p-6 rounded-2xl animate-fade-in border-emerald-500/20 bg-gradient-to-br from-[#161D30] to-[#10B981]/5">
      <h3 className="text-sm font-semibold uppercase tracking-wider text-emerald-400 mb-4 flex items-center space-x-2">
        <PlusCircle className="h-4 w-4" />
        <span>Key Strengths</span>
      </h3>
      
      {strengths.length === 0 ? (
        <p className="text-sm text-gray-500">No key strengths identified.</p>
      ) : (
        <ul className="space-y-3">
          {strengths.map((strength, index) => (
            <li key={index} className="flex items-start space-x-3 text-sm text-gray-300">
              <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500 shrink-0 mt-0.5" />
              <span>{strength}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default StrengthCard
