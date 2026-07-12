import React from 'react'
import { Building, Tag, FileText } from 'lucide-react'

function CompanyCard({ companyName, industry, businessSummary }) {
  return (
    <div className="glass-panel p-6 rounded-2xl animate-fade-in shadow-xl">
      <h3 className="text-sm font-semibold uppercase tracking-wider text-blue-400 mb-4 flex items-center space-x-2">
        <Building className="h-4 w-4" />
        <span>Company Overview</span>
      </h3>
      
      <h2 className="text-2xl font-bold text-white mb-2">
        {companyName || 'N/A'}
      </h2>

      {industry && (
        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-lg bg-[#242F4D]/50 border border-[#242F4D] text-xs font-medium text-gray-300 mb-4">
          <Tag className="h-3.5 w-3.5 text-blue-400" />
          <span>{industry}</span>
        </div>
      )}

      <div className="border-t border-[#242F4D] pt-4">
        <div className="flex items-start space-x-2 text-sm text-gray-300 leading-relaxed">
          <FileText className="h-5 w-5 text-gray-500 shrink-0 mt-0.5" />
          <p>{businessSummary || 'No summary available for this company.'}</p>
        </div>
      </div>
    </div>
  )
}

export default CompanyCard
