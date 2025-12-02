import React from "react"
import Footer from "../components/Footer"

const SolutionsPage = () => {
  return (
    <div className="page-container">
      <section className="solutions-hero">
        <div className="container">
          <h1>Solutions</h1>
          <p>Transform your business with our comprehensive suite of intelligent solutions.</p>
        </div>
      </section>

      <section className="solutions-grid">
        <div className="container">
          <div className="solution-item">
            <h2>Elastic Business Workflow</h2>
            <p>Flexible workflow engine that adapts to any business model.</p>
          </div>
          <div className="solution-item">
            <h2>Customer Experience Transformation</h2>
            <p>Deliver joyful customer journeys powered by automation + insights.</p>
          </div>
          <div className="solution-item">
            <h2>Process Modernization</h2>
            <p>Upgrade legacy systems with modern digital architecture.</p>
          </div>
          <div className="solution-item">
            <h2>Analytics & Intelligence</h2>
            <p>Turn raw data into actionable insights with smart dashboards.</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default SolutionsPage
