import React, { useState, useEffect } from "react"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import "./styles/App.css"
import Navigation from "./components/Navigation"
import Footer from "./components/Footer"
import Loader from "./components/Loader"
import CustomCursor from "./components/CustomCursor"
import HomePage from "./pages/HomePage"
import PlatformPage from "./pages/PlatformPage"
import SolutionsPage from "./pages/SolutionsPage"
import LineOfBusinessPage from "./pages/LineOfBusinessPage"
import ResourcesPage from "./pages/ResourcesPage"
import CompanyPage from "./pages/CompanyPage"
import ContactPage from "./pages/ContactPage"

function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [cartItems, setCartItems] = useState(0)
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 3000)
    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return <Loader />
  }

  return (
    <Router>
      <div className={`lohs-app ${darkMode ? "dark-mode" : ""}`}>
        <CustomCursor />
        <Navigation cartItems={cartItems} darkMode={darkMode} setDarkMode={setDarkMode} />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/platform" element={<PlatformPage />} />
          <Route path="/solutions" element={<SolutionsPage />} />
          <Route path="/line-of-business" element={<LineOfBusinessPage />} />
          <Route path="/resources" element={<ResourcesPage />} />
          <Route path="/company" element={<CompanyPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
