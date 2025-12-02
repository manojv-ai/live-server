import React from "react"
import Footer from "../components/Footer"

const PlatformPage = () => {
  return (
    <div className="page-container">
      <section className="platform-hero">
        <div className="container">
          <h1>Platform Overview</h1>
          <p>Our platform enables organizations to digitize, orchestrate and scale operations with clarity and intelligence.</p>
        </div>
      </section>

      <section className="platform-capabilities">
        <div className="container">
          <h2>Key Capabilities</h2>
          <div className="capabilities-grid">
            <div className="capability-item">
              <h3>Configurable business rules</h3>
              <p>Adapt to any business requirement with flexible rule configuration.</p>
            </div>
            <div className="capability-item">
              <h3>Real-time data visibility</h3>
              <p>Get instant insights with live data monitoring and analytics.</p>
            </div>
            <div className="capability-item">
              <h3>No-code workflow builder</h3>
              <p>Create complex workflows without programming knowledge.</p>
            </div>
            <div className="capability-item">
              <h3>Centralized management dashboards</h3>
              <p>Monitor and control all operations from a single interface.</p>
            </div>
            <div className="capability-item">
              <h3>API marketplace</h3>
              <p>Connect with third-party services through our extensive API ecosystem.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="digital-enablers">
        <div className="container">
          <h2>Digital Enablers</h2>
          <p>The building blocks of modern digital transformation:</p>
          <div className="enablers-grid">
            <div className="enabler-item">
              <h3>Automation Engine</h3>
              <p>Eliminate manual effort with intelligent automation.</p>
            </div>
            <div className="enabler-item">
              <h3>AI Decisioning</h3>
              <p>Make faster, data-driven decisions.</p>
            </div>
            <div className="enabler-item">
              <h3>Identity & Verification</h3>
              <p>Secure KYC, biometrics, and compliance-ready checks.</p>
            </div>
            <div className="enabler-item">
              <h3>Omnichannel Experience</h3>
              <p>Phone, email, chat, social — everything connected seamlessly.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="platform-modules">
        <div className="container">
          <h2>Modules</h2>
          <div className="modules-grid">
            <div className="module-item">
              <h3>Process Origination</h3>
              <p>Streamline any onboarding flow with a highly configurable module.</p>
            </div>
            <div className="module-item">
              <h3>Process Management</h3>
              <p>Enterprise-grade lifecycle management for all operations.</p>
            </div>
            <div className="module-item">
              <h3>Collections Suite</h3>
              <p>Automated reminders, skip tracing and feedback tracking.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default PlatformPage
