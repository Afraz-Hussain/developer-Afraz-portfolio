import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Parent from './components/Parent'
import Experience from './components/Experience'

const App = () => {
  return (
    <div className="bg-[#0C0C0D]">
      <Header />
      
      <Routes>
        {/* Main Home Page jahan saare sections hain */}
        <Route path="/" element={<Parent />} />
        <Route path="/experience" element={<Experience />} />
        
      </Routes>
    </div>
  )
}

export default App
