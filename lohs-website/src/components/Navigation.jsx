import React from "react"

const Navigation = ({ cartItems, darkMode, setDarkMode }) => {
  return (
    <nav className="navigation">
      <div className="nav-container">
        <div className="logo">
          <div className="logo-icon">😊</div>
          <div className="logo-text">
            <span className="logo-lohs">LOHS</span>
            <span className="logo-tagline">Lot Of Happy Smiles</span>
          </div>
        </div>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
        <div className="nav-actions">
          <button 
            className="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
          <div className="cart-icon">
            🛒
            {cartItems > 0 && <span className="cart-count">{cartItems}</span>}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navigation
