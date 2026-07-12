import React, { useState, useEffect } from 'react'
import { Search, Clock, Trash2 } from 'lucide-react'
import AnalyzeButton from './AnalyzeButton'

function SearchBox({ onSearch, isLoading }) {
  const [query, setQuery] = useState('')
  const [history, setHistory] = useState([])

  // Load search history on mount
  useEffect(() => {
    const savedHistory = localStorage.getItem('equity_ai_search_history')
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory))
      } catch (e) {
        console.error('Failed to parse search history', e)
      }
    }
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = query.trim()
    if (!trimmed) return

    // Trigger parent search
    onSearch(trimmed)

    // Save to local storage history
    const updatedHistory = [trimmed, ...history.filter(item => item.toLowerCase() !== trimmed.toLowerCase())].slice(0, 5)
    setHistory(updatedHistory)
    localStorage.setItem('equity_ai_search_history', JSON.stringify(updatedHistory))
  }

  const handleHistoryClick = (item) => {
    setQuery(item)
    onSearch(item)
  }

  const clearHistory = () => {
    setHistory([])
    localStorage.removeItem('equity_ai_search_history')
  }

  return (
    <div className="w-full max-w-2xl mx-auto px-4">
      <form onSubmit={handleSubmit} className="relative flex items-center space-x-2">
        <div className="relative flex-grow">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
            <Search className="h-5 w-5" />
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            disabled={isLoading}
            placeholder="e.g. Tesla, AAPL, Microsoft..."
            className="w-full pl-11 pr-4 py-3.5 text-base bg-[#161D30]/60 border border-[#242F4D] rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/80 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200"
          />
        </div>
        <AnalyzeButton isLoading={isLoading} disabled={!query.trim()} />
      </form>

      {/* Search History Tags */}
      {history.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-sm text-gray-400">
          <div className="flex items-center space-x-1 text-xs uppercase tracking-wider text-gray-500">
            <Clock className="h-3 w-3" />
            <span>Recent:</span>
          </div>
          {history.map((item, index) => (
            <button
              key={index}
              type="button"
              onClick={() => handleHistoryClick(item)}
              disabled={isLoading}
              className="px-3 py-1 text-xs rounded-full border border-[#242F4D] hover:border-blue-500/50 bg-[#161D30]/40 hover:bg-[#161D30] text-gray-300 hover:text-white transition-all cursor-pointer"
            >
              {item}
            </button>
          ))}
          <button
            type="button"
            onClick={clearHistory}
            className="p-1 text-gray-500 hover:text-red-400 transition-colors cursor-pointer ml-1"
            title="Clear history"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  )
}

export default SearchBox
