import React from "react"
import Footer from "../components/Footer"

const CompanyPage = () => {
  return (
    <div className="page-container">
      <section className="company-hero">
        <div className="container">
          <h1>About Us</h1>
          <p>LOHS (Lot Of Happy Smiles) was founded with a mission to create technology that brings clarity, efficiency, and happiness to businesses and customers worldwide.</p>
        </div>
      </section>

      <section className="company-mission">
        <div className="container">
          <p>We combine innovation with empathy — ensuring the technology we build truly makes life easier.</p>
        </div>
      </section>

      <section className="company-sections">
        <div className="container">
          <div className="company-section">
            <h2>Careers</h2>
            <p>Build meaningful products that make people smile. Explore opportunities to contribute to impactful global solutions.</p>
          </div>
          <div className="company-section">
            <h2>Partners</h2>
            <p>Collaborate with LOHS to deliver exceptional digital transformation across industries.</p>
          </div>
          <div className="company-section">
            <h2>Contact Us</h2>
            <p>We'd love to collaborate with you. Reach out for product demos, partnerships, and enterprise solutions.</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default CompanyPage
