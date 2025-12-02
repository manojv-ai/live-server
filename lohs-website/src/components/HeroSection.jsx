import React from "react"

const HeroSection = () => {
  return (
    <section id="home" className="hero-section">
      <div className="hero-content">
        <div className="hero-logo">
          <img src="/LOHS.jpg" alt="LOHS Logo" className="hero-logo-img" />
        </div>
        <h1 className="hero-title">LOT OF HAPPY SMILES (LOHS)</h1>
        <p className="hero-subtitle">
          Transforming business operations with human-centered innovation.
        </p>
        <p className="hero-description">
          At LOHS, we build solutions that simplify processes, enhance customer experience, and empower enterprises with intelligent automation — all with a touch of joy.
        </p>
        <div className="hero-buttons">
          <button className="btn-primary">🔘 Explore Platform</button>
          <button className="btn-secondary">🔘 Request Demo</button>
        </div>
      </div>
      <SmileParticles />
    </section>
  )
}

const SmileParticles = () => {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    animationDelay: Math.random() * 6,
    size: Math.random() * 1 + 0.5
  }))

  return (
    <div className="smile-particles">
      {particles.map(particle => (
        <div
          key={particle.id}
          className="smile-particle"
          style={{
            left: `${particle.left}%`,
            animationDelay: `${particle.animationDelay}s`,
            fontSize: `${particle.size}rem`
          }}
        >
          😊
        </div>
      ))}
    </div>
  )
}

export default HeroSection
