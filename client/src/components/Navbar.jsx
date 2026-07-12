import React from 'react'
import { Link } from 'react-router-dom'
import { TrendingUp, Sun, Moon } from 'lucide-react'

function Navbar({ darkMode, toggleDarkMode }) {
  return (
    <nav className="border-b border-[#242F4D] bg-[#0B0F19]/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo and Brand */}
          <Link to="/" className="flex items-center space-x-2 text-xl font-bold tracking-tight text-white group">
            <div className="p-2 bg-blue-600 rounded-lg text-white group-hover:bg-blue-500 transition-colors">
              <TrendingUp className="h-5 w-5" />
            </div>
            <span className="bg-gradient-to-r from-blue-400 to-indigo-300 bg-clip-text text-transparent">
              EquityAI
            </span>
          </Link>

          {/* Navigation Controls */}
          <div className="flex items-center space-x-4">
            <Link 
              to="/" 
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
            >
              Home
            </Link>
            
            {/* Dark Mode Switcher */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg border border-[#242F4D] text-gray-400 hover:text-white bg-[#161D30]/60 hover:bg-[#161D30] transition-all"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
