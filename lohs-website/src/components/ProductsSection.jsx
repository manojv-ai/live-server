import React from "react"
import techMahindraLogo from "../../../src/assets/logos/tech-mahindra.svg"
import infosysLogo from "../../../src/assets/logos/infosys.svg"
import tcsLogo from "../../../src/assets/logos/tcs.svg"
import wiproLogo from "../../../src/assets/logos/wipro.svg"
import hclLogo from "../../../src/assets/logos/hcl-technologies.svg"
import accentureLogo from "../../../src/assets/logos/accenture.svg"
import ibmLogo from "../../../src/assets/logos/ibm.svg"
import microsoftLogo from "../../../src/assets/logos/microsoft.svg"
import googleLogo from "../../../src/assets/logos/google.svg"
import amazonLogo from "../../../src/assets/logos/amazon.svg"
import cognizantLogo from "../../../src/assets/logos/cognizant.svg"
import capgeminiLogo from "../../../src/assets/logos/capgemini.svg"
import deloitteLogo from "../../../src/assets/logos/deloitte.svg"
import pwcLogo from "../../../src/assets/logos/pwc.svg"
import eyLogo from "../../../src/assets/logos/ey.svg"

const ProductsSection = () => {
  const trustedCompanies = [
    { name: "Tech Mahindra", logo: techMahindraLogo },
    { name: "Infosys", logo: infosysLogo },
    { name: "TCS", logo: tcsLogo },
    { name: "Wipro", logo: wiproLogo },
    { name: "HCL Technologies", logo: hclLogo },
    { name: "Accenture", logo: accentureLogo },
    { name: "IBM", logo: ibmLogo },
    { name: "Microsoft", logo: microsoftLogo },
    { name: "Google", logo: googleLogo },
    { name: "Amazon", logo: amazonLogo },
    { name: "Microsoft", logo: microsoftLogo },
    { name: "Cognizant", logo: cognizantLogo },
    { name: "Capgemini", logo: capgeminiLogo },
    { name: "Deloitte", logo: deloitteLogo },
    { name: "PwC", logo: pwcLogo },
    { name: "EY", logo: eyLogo }
  ]

  const happyClients = [
    {
      name: "Rajesh Kumar",
      position: "VP of Operations",
      company: "Tech Mahindra",
      logo: techMahindraLogo,
      testimonial: "LOHS solutions have transformed our operations, delivering exceptional efficiency and customer satisfaction."
    },
    {
      name: "Priya Sharma",
      position: "Head of Digital Transformation",
      company: "Infosys",
      logo: infosysLogo,
      testimonial: "The intelligent automation platform from LOHS has significantly improved our service delivery capabilities."
    },
    {
      name: "Amit Patel",
      position: "Director of Technology",
      company: "TCS",
      logo: tcsLogo,
      testimonial: "LOHS brings innovation and joy to enterprise solutions. Their platform is a game-changer for our clients."
    },
    {
      name: "Sneha Gupta",
      position: "Chief Operating Officer",
      company: "Wipro",
      logo: wiproLogo,
      testimonial: "Working with LOHS has been a delightful experience. Their solutions are both powerful and user-friendly."
    },
    {
      name: "Vikram Singh",
      position: "Head of Innovation",
      company: "HCL Technologies",
      logo: hclLogo,
      testimonial: "LOHS's approach to automation is refreshing. They truly understand enterprise needs."
    }
  ]

  return (
    <section id="products" className="products-section">
      <div className="container">
        <div className="careers-section">
          <h2 className="section-title">Careers</h2>
          <p className="careers-description">
            Join our team of innovators and help shape the future of enterprise automation.
            We're looking for passionate individuals who want to make a difference.
          </p>
          <div className="careers-cta">
            <button className="btn-primary">View Open Positions</button>
          </div>
        </div>

        <div className="trusted-companies-section">
          <h2 className="section-title">Trusted Companies</h2>
          <div className="companies-horizontal-scroll">
            {trustedCompanies.map((company, index) => (
              <div key={index} className="company-scroll-item">
                <img src={company.logo} alt={company.name} className="company-logo" />
              </div>
            ))}
          </div>
        </div>

        <div className="happy-clients-section">
          <h2 className="section-title">Our Happy Clients</h2>
          <div className="clients-horizontal-scroll">
            {happyClients.map((client, index) => (
              <div key={index} className="client-scroll-item">
                <div className="client-card">
                  <img src={client.logo} alt={client.company} className="client-logo" />
                  <p className="client-testimonial">"{client.testimonial}"</p>
                  <div className="client-info">
                    <h4>{client.name}</h4>
                    <p className="client-position">{client.position}</p>
                    <span className="client-company">{client.company}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProductsSection
