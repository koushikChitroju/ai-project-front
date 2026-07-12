import React from 'react'
import { Sparkles, Loader2 } from 'lucide-react'

function AnalyzeButton({ isLoading, disabled }) {
  return (
    <button
      type="submit"
      disabled={isLoading || disabled}
      className={`relative inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-white rounded-xl transition-all duration-200 overflow-hidden shadow-lg select-none
        ${isLoading || disabled 
          ? 'bg-blue-600/40 text-gray-300 cursor-not-allowed border border-[#242F4D]' 
          : 'bg-blue-600 hover:bg-blue-500 active:scale-[0.98] border border-blue-500/50 shadow-blue-500/10 cursor-pointer'
        }`}
    >
      <div className="flex items-center space-x-2">
        {isLoading ? (
          <>
            <Loader2 className="h-4.5 w-4.5 animate-spin text-blue-200" />
            <span>Analyzing...</span>
          </>
        ) : (
          <>
            <Sparkles className="h-4.5 w-4.5 text-blue-200" />
            <span>Analyze Company</span>
          </>
        )}
      </div>
    </button>
  )
}

export default AnalyzeButton
