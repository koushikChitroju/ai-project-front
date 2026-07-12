import React, { useState, useEffect, useCallback } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'
import { ArrowLeft, Download, AlertCircle, RefreshCw } from 'lucide-react'
import LoadingScreen from '../components/LoadingScreen'
import CompanyCard from '../components/CompanyCard'
import StrengthCard from '../components/StrengthCard'
import WeaknessCard from '../components/WeaknessCard'
import RiskCard from '../components/RiskCard'
import RecommendationCard from '../components/RecommendationCard'
import ConfidenceMeter from '../components/ConfidenceMeter'
import ReasoningSection from '../components/ReasoningSection'
import SourcesSection from '../components/SourcesSection'
import GrowthCard from '../components/GrowthCard'

function Results() {
  const { symbol } = useParams()

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [data, setData] = useState(null)

  const fetchData = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const baseUrl = import.meta.env.VITE_API_URL || ''
      const response = await axios.post(`${baseUrl}/api/analyze`, {
        company: decodeURIComponent(symbol),
      })
      setData(response.data)
    } catch (err) {
      console.error('Analysis request failed', err)
      setError(
        err.response?.data?.error ||
          'Failed to connect to the analysis engine. Please verify the backend server is running.'
      )
    } finally {
      setLoading(false)
    }
  }, [symbol])

  useEffect(() => {
    if (symbol) {
      fetchData()
    }
  }, [symbol, fetchData])

  const handleExportPDF = () => {
    window.print()
  }

  if (loading) {
    return <LoadingScreen company={symbol} />
  }

  if (error) {
    return (
      <div className="max-w-xl mx-auto py-16 px-4 text-center animate-fade-in">
        <div className="p-4 bg-red-950/20 border border-red-500/30 rounded-2xl flex flex-col items-center space-y-4">
          <AlertCircle className="h-12 w-12 text-red-400" />
          <h3 className="text-lg font-bold text-white">Analysis Failed</h3>
          <p className="text-sm text-gray-400 leading-relaxed">{error}</p>
          <div className="flex space-x-3 w-full justify-center">
            <button
              onClick={fetchData}
              className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-all cursor-pointer"
            >
              <RefreshCw className="h-4 w-4" />
              <span>Retry</span>
            </button>
            <Link
              to="/"
              className="flex items-center space-x-2 px-4 py-2 rounded-xl border border-[#242F4D] hover:bg-[#161D30] text-gray-300 text-sm font-semibold transition-all"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Go Back</span>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto px-4 print:space-y-4 print:px-0 animate-fade-in">
      {/* Header controls - Hidden during print */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 border-b border-[#242F4D] pb-5 print:hidden">
        <Link
          to="/"
          className="inline-flex items-center space-x-2 text-sm text-gray-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Search</span>
        </Link>
        
        <button
          onClick={handleExportPDF}
          className="inline-flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl bg-[#161D30] hover:bg-[#242F4D] border border-[#242F4D] hover:border-blue-500/30 text-gray-200 hover:text-white text-sm font-semibold transition-all shadow-md cursor-pointer"
        >
          <Download className="h-4 w-4" />
          <span>Export Report (PDF)</span>
        </button>
      </div>

      {/* Print header display - Only visible when printing */}
      <div className="hidden print:block border-b border-gray-300 pb-4 text-black">
        <h1 className="text-3xl font-black">EquityAI Investment Research Report</h1>
        <p className="text-sm text-gray-500 mt-1">Generated for: {symbol} on {new Date().toLocaleDateString()}</p>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 print:grid-cols-1 print:gap-4 print:text-black">
        {/* Left/Main Column - Overview, Strengths, Weaknesses, Risks, Thesis */}
        <div className="lg:col-span-2 space-y-6 print:space-y-4">
          <CompanyCard
            companyName={data.overview}
            industry={data.industry}
            businessSummary={data.businessSummary}
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 print:grid-cols-2 print:gap-4">
            <StrengthCard strengths={data.strengths} />
            <WeaknessCard weaknesses={data.weaknesses} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 print:grid-cols-2 print:gap-4">
            <RiskCard risks={data.risks} />
            <GrowthCard growth={data.growth} />
          </div>
          
          <ReasoningSection reasoning={data.reasoning} />
        </div>

        {/* Right Sidebar - Recommendation, Confidence, Sources */}
        <div className="space-y-6 print:space-y-4 print:break-before-page">
          <RecommendationCard recommendation={data.recommendation} />
          
          <ConfidenceMeter confidence={data.confidence} />
          
          <SourcesSection sources={data.sources} />
        </div>
      </div>
      
      {/* Print CSS Inject for clean PDFs */}
      <style dangerouslySetInnerHTML={{__html: `
        @media print {
          body {
            background: white !important;
            color: black !important;
          }
          .glass-panel {
            background: white !important;
            border: 1px solid #d1d5db !important;
            color: black !important;
            box-shadow: none !important;
            backdrop-filter: none !important;
          }
          svg circle {
            stroke: #e5e7eb !important;
          }
          svg circle:nth-child(2) {
            stroke: #10b981 !important; /* Forces visible indicator color for printing */
          }
          h2, h3, span, p, li {
            color: black !important;
          }
          a {
            text-decoration: underline !important;
            color: #2563eb !important;
          }
        }
      `}} />
    </div>
  )
}

export default Results
