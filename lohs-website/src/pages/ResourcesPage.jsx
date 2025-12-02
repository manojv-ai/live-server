import React from "react"
import Footer from "../components/Footer"

const ResourcesPage = () => {
  return (
    <div className="page-container">
      <section className="resources-hero">
        <div className="container">
          <h1>Resources</h1>
          <p>Insights, case studies, and the latest from LOHS.</p>
        </div>
      </section>

      <section className="resources-content">
        <div className="container">
          <div className="resource-section">
            <h2>Insights</h2>
            <p>Expert perspectives on automation, customer journeys, digital transformation, and future-ready enterprise solutions.</p>
          </div>
          <div className="resource-section">
            <h2>Case Studies</h2>
            <p>Real stories of organizations transformed using LOHS solutions.</p>
          </div>
          <div className="resource-section">
            <h2>News</h2>
            <p>Latest company updates, product launches, and announcements.</p>
          </div>
          <div className="resource-section">
            <h2>Events</h2>
            <p>Meet us at global conferences, webinars, and industry forums.</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default ResourcesPage
