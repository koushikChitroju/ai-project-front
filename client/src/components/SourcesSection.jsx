import React from 'react'
import { Link2, ExternalLink } from 'lucide-react'

function SourcesSection({ sources = [] }) {
  return (
    <div className="glass-panel p-6 rounded-2xl animate-fade-in shadow-xl bg-gradient-to-br from-[#161D30] to-[#242F4D]/10">
      <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-4 flex items-center space-x-2">
        <Link2 className="h-4 w-4 text-blue-400" />
        <span>Sources & References</span>
      </h3>
      
      {sources.length === 0 ? (
        <p className="text-sm text-gray-500">No sources listed.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {sources.map((source, index) => {
            const isUrl = typeof source === 'string' && (source.startsWith('http://') || source.startsWith('https://'))
            const title = typeof source === 'object' ? source.title : source
            const url = typeof source === 'object' ? source.url : source

            return (
              <div 
                key={index} 
                className="flex items-center space-x-2 p-3 rounded-lg bg-[#242F4D]/20 border border-[#242F4D] hover:border-blue-500/30 transition-all text-sm text-gray-300"
              >
                {isUrl || (typeof source === 'object' && url) ? (
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between w-full hover:text-white transition-colors"
                  >
                    <span className="truncate max-w-[240px] md:max-w-[280px]" title={title}>
                      {title}
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 text-gray-500 shrink-0 ml-2" />
                  </a>
                ) : (
                  <span className="truncate" title={title}>
                    {title}
                  </span>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default SourcesSection
