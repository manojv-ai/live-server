import React from "react"
import { motion } from "framer-motion"

const AboutSection = () => {
  return (
    <section id="about" className="about-section">
      <div className="about-content">
        <div className="about-text">
          <h2>Our Happiness Mission</h2>
          <p>
            LOHS was born from a simple idea: every product should bring joy to its user. 
            We believe that happiness can be found in the smallest moments, and our products 
            are designed to create those moments every day.
          </p>
          <p>
            From our cheerful designs to our sustainable practices, every aspect of LOHS 
            is crafted with care and positivity in mind. Join us in spreading smiles 
            around the world!
          </p>
          
          <div className="experience-bar">
            <motion.div
              className="stat-item"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <span className="stat-number">1M+</span>
              <span className="stat-label">Smiles Delivered</span>
            </motion.div>
            <motion.div
              className="stat-item"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <span className="stat-number">500+</span>
              <span className="stat-label">Products Deployed</span>
            </motion.div>
            <motion.div
              className="stat-item"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <span className="stat-number">200+</span>
              <span className="stat-label">Clients Served</span>
            </motion.div>
            <motion.div
              className="stat-item"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <span className="stat-number">5+</span>
              <span className="stat-label">Years of Trust</span>
            </motion.div>
          </div>
        </div>
        
        <div className="about-visual">
          <div className="happiness-timeline">
            <div className="timeline-item">
              <div className="timeline-icon">💡</div>
              <div className="timeline-text">Idea Born to Spread Happiness</div>
            </div>
            <div className="timeline-item">
              <div className="timeline-icon">🚀</div>
              <div className="timeline-text">First Product Launched</div>
            </div>
            <div className="timeline-item">
              <div className="timeline-icon">🌍</div>
              <div className="timeline-text">Global Smiles Delivered</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const SmilingPathwayTimeline = () => {
  const milestones = [
    { id: 1, icon: "💡", text: "Idea Born to Spread Happiness", position: 20 },
    { id: 2, icon: "🚀", text: "First Product Launched", position: 50 },
    { id: 3, icon: "🌍", text: "Global Smiles Delivered", position: 80 }
  ]

  return (
    <div className="smiling-pathway-timeline">
      <svg viewBox="0 0 400 200" className="pathway-svg">
        <path
          d="M50,150 Q200,50 350,150"
          fill="none"
          stroke="url(#pathGradient)"
          strokeWidth="3"
          className="pathway-curve"
        />
        <defs>
          <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C62828" />
            <stop offset="50%" stopColor="#F9A825" />
            <stop offset="100%" stopColor="#AD1E1E" />
          </linearGradient>
        </defs>
      </svg>
      {milestones.map(milestone => (
        <motion.div
          key={milestone.id}
          className="milestone"
          style={{
            left: `${milestone.position}%`,
            top: milestone.position === 20 ? '60%' :
                 milestone.position === 50 ? '30%' : '60%'
          }}
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: milestone.id * 0.2 }}
          viewport={{ once: true }}
        >
          <div className="milestone-dot"></div>
          <div className="milestone-connector"></div>
          <div className="milestone-content">
            <div className="milestone-icon">{milestone.icon}</div>
            <div className="milestone-text">{milestone.text}</div>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

export default AboutSection
