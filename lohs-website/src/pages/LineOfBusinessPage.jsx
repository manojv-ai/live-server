import React from "react"
import Footer from "../components/Footer"

const LineOfBusinessPage = () => {
  return (
    <div className="page-container">
      <section className="lob-hero">
        <div className="container">
          <h1>Line of Business</h1>
          <p>Tailored solutions for every business operation.</p>
        </div>
      </section>

      <section className="lob-grid">
        <div className="container">
          <div className="lob-item">
            <h2>Consumer Operations</h2>
            <p>End-to-end workflow automation for retail operations.</p>
          </div>
          <div className="lob-item">
            <h2>Enterprise Operations</h2>
            <p>Solutions designed for high-volume enterprise processes.</p>
          </div>
          <div className="lob-item">
            <h2>Service Management</h2>
            <p>Omnichannel complaints, service requests & escalations.</p>
          </div>
          <div className="lob-item">
            <h2>Compliance & Governance</h2>
            <p>Audit-ready workflows with complete traceability.</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default LineOfBusinessPage
