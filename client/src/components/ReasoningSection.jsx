import React from 'react'
import { Landmark, Quote } from 'lucide-react'

function ReasoningSection({ reasoning = '' }) {
  // Safe parsing helper to format lines starting with asterisks or numbers as nice items,
  // and double newlines as paragraphs.
  const formatReasoning = (text) => {
    if (!text) return <p className="text-gray-500 text-sm">No detailed reasoning provided.</p>

    return text.split('\n\n').map((paragraph, index) => {
      const trimmed = paragraph.trim()
      if (!trimmed) return null

      // Check if it's a bulleted list
      if (trimmed.startsWith('-') || trimmed.startsWith('*')) {
        const listItems = trimmed
          .split('\n')
          .map(line => line.replace(/^[-*]\s*/, '').trim())
          .filter(Boolean)

        return (
          <ul key={index} className="list-disc pl-5 space-y-2 mb-4 text-sm text-gray-300">
            {listItems.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        )
      }

      // Check if it's a numbered list
      if (/^\d+\./.test(trimmed)) {
        const listItems = trimmed
          .split('\n')
          .map(line => line.replace(/^\d+\.\s*/, '').trim())
          .filter(Boolean)

        return (
          <ol key={index} className="list-decimal pl-5 space-y-2 mb-4 text-sm text-gray-300">
            {listItems.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ol>
        )
      }

      return (
        <p key={index} className="text-sm text-gray-300 leading-relaxed mb-4">
          {trimmed}
        </p>
      )
    })
  }

  return (
    <div className="glass-panel p-6 rounded-2xl animate-fade-in shadow-xl bg-gradient-to-br from-[#161D30] to-[#242F4D]/10">
      <h3 className="text-sm font-semibold uppercase tracking-wider text-blue-400 mb-6 flex items-center space-x-2">
        <Landmark className="h-4 w-4" />
        <span>Investment Thesis & Reasoning</span>
      </h3>

      <div className="relative pl-8 border-l-2 border-blue-500/30">
        <Quote className="absolute left-1.5 -top-1 h-5 w-5 text-blue-500/40 transform -scale-x-100" />
        <div className="prose prose-invert max-w-none">
          {formatReasoning(reasoning)}
        </div>
      </div>
    </div>
  )
}

export default ReasoningSection
