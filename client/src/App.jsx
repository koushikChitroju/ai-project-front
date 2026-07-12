import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Results from './pages/Results'

function App() {
  // Dark mode state management
  const [darkMode, setDarkMode] = useState(true)

  useEffect(() => {
    const root = window.document.documentElement
    if (darkMode) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }, [darkMode])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-gradient-brand bg-[#0B0F19] text-gray-100 transition-colors duration-300">
        <div className="bg-gradient-green-glow flex flex-col flex-grow">
          {/* Shared Navbar */}
          <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
          
          {/* Route Content */}
          <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/results/:symbol" element={<Results />} />
            </Routes>
          </main>

          {/* Shared Footer */}
          <Footer />
        </div>
      </div>
    </Router>
  )
}

export default App
