import React from "react"

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-column">
          <h3>LOHS</h3>
          <p>Spreading happiness through thoughtfully designed products that bring smiles to everyday life.</p>
          <div className="social-links">
            <a href="#" className="social-link">📘</a>
            <a href="#" className="social-link">📷</a>
            <a href="#" className="social-link">🐦</a>
            <a href="#" className="social-link">💼</a>
          </div>
        </div>
        
        <div className="footer-column">
          <h3>Shop</h3>
          <ul className="footer-links">
            <li><a href="#">All Products</a></li>
            <li><a href="#">New Arrivals</a></li>
            <li><a href="#">Best Sellers</a></li>
            <li><a href="#">Sale Items</a></li>
          </ul>
        </div>
        
        <div className="footer-column">
          <h3>Support</h3>
          <ul className="footer-links">
            <li><a href="#">Contact Us</a></li>
            <li><a href="#">Shipping Info</a></li>
            <li><a href="#">Returns</a></li>
            <li><a href="#">FAQ</a></li>
          </ul>
        </div>
        
        <div className="footer-column">
          <h3>Newsletter</h3>
          <p>Get the latest happiness updates and exclusive offers!</p>
          <form className="newsletter-form">
            <input type="email" placeholder="Your email address" />
            <button type="submit">Subscribe 😊</button>
          </form>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2024 LOHS - Lot Of Happy Smiles. All rights reserved. | Spread Happiness Every Day 🌈</p>
      </div>
    </footer>
  )
}

export default Footer
