import React from 'react'
import { certifications } from '../data'
import styles from './About.module.css'

/* ---- Owner Message ---- */
function OwnerMessage() {
  return (
    <section className={`section ${styles.ownerSection}`}>
      <div className="container">
        <div className={styles.ownerGrid}>
          {/* Avatar side */}
          <div className={styles.ownerVisual}>
            <div className={styles.ownerAvatar}>
              <span>👨‍⚕️</span>
            </div>
            <div className={styles.ownerBio}>
              <strong>Mr. Anshuman Sharma</strong>
              <span>Founder & Managing Director</span>
              <span>B.Pharm, MBA (Healthcare)</span>
            </div>
            <div className={styles.ownerBadge}>
              <span>🏛</span> Govt. Certified Pharmacist
            </div>
          </div>

          {/* Message */}
          <div>
            <span className="section-label">Owner's Message</span>
            <h2 className="section-title">A Word from Our Founder</h2>
            <div className="divider" />
            <blockquote className={styles.ownerQuote}>
              "Healthcare is not just a business — it is a responsibility. At Lutein Care Medi Pharma, every decision we make is guided by one question: will this make our patients' lives better?"
            </blockquote>
            <p style={{ color: 'var(--clr-slate)', lineHeight: 1.8, marginBottom: '1rem' }}>
              When I founded Lutein Care in 2009, I had a singular vision — to bring pharmaceutical-grade quality medicines to patients across India at an accessible price. Having worked in the healthcare industry for over two decades, I witnessed firsthand how quality gaps in medicines affected patient outcomes.
            </p>
            <p style={{ color: 'var(--clr-slate)', lineHeight: 1.8 }}>
              Today, I am proud to lead a team of over 120 dedicated professionals — scientists, pharmacists, quality experts, and field representatives — who share this vision. We remain committed to upholding the highest ethical and quality standards in every product we manufacture.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---- Certifications ---- */
function Certifications() {
  return (
    <section className={`section ${styles.certSection}`}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <span className="section-label">Our Credentials</span>
          <h2 className="section-title">Government Certified Excellence</h2>
          <p className="section-subtitle" style={{ margin: '0.75rem auto 0' }}>
            Lutein Care Medi Pharma operates with full regulatory compliance under Government of India pharmaceutical regulations.
          </p>
        </div>

        <div className={styles.certGrid}>
          {certifications.map(cert => (
            <div key={cert.id} className={`card ${styles.certCard}`}>
              <div className={styles.certHeader}>
                <span className={styles.certIcon}>🏅</span>
                <span className="badge badge-teal">Certified</span>
              </div>
              <h3 className={styles.certTitle}>{cert.title}</h3>
              <p className={styles.certAuth}>{cert.authority}</p>
              <div className={styles.certMeta}>
                <div className={styles.certRow}>
                  <span className={styles.certKey}>Certificate No.</span>
                  <span className={styles.certVal}>{cert.number}</span>
                </div>
                <div className={styles.certRow}>
                  <span className={styles.certKey}>Issued</span>
                  <span className={styles.certVal}>{cert.issued}</span>
                </div>
                <div className={styles.certRow}>
                  <span className={styles.certKey}>Valid Until</span>
                  <span className={styles.certVal}>{cert.valid}</span>
                </div>
                <div className={styles.certRow}>
                  <span className={styles.certKey}>Scope</span>
                  <span className={styles.certVal}>{cert.scope}</span>
                </div>
              </div>
              <div className={styles.certStamp}>✔ Verified & Active</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---- Mission Vision Values ---- */
function MVV() {
  return (
    <section className={`section ${styles.mvvSection}`}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <span className="section-label">Our Foundation</span>
          <h2 className="section-title">Mission, Vision & Values</h2>
        </div>
        <div className={styles.mvvGrid}>
          <div className={styles.mvvCard}>
            <div className={`${styles.mvvIcon} ${styles.iconBlue}`}>🎯</div>
            <h3>Our Mission</h3>
            <p>To manufacture and deliver safe, efficacious, and affordable pharmaceutical products that improve health outcomes for patients across India — guided by science, ethics and compassion.</p>
          </div>
          <div className={styles.mvvCard}>
            <div className={`${styles.mvvIcon} ${styles.iconTeal}`}>🔭</div>
            <h3>Our Vision</h3>
            <p>To be a leading pharmaceutical company in South India, recognised for quality excellence, innovation in drug formulation, and unwavering commitment to patient safety and healthcare accessibility.</p>
          </div>
          <div className={styles.mvvCard}>
            <div className={`${styles.mvvIcon} ${styles.iconNavy}`}>🌟</div>
            <h3>Our Values</h3>
            <ul className={styles.valueList}>
              {['Quality First — no compromise on standards', 'Patient Safety — always the top priority', 'Integrity — ethical in every action', 'Innovation — continuously improving formulations', 'Compassion — healthcare with a human touch'].map(v => (
                <li key={v}><span>✓</span> {v}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---- Team/Culture Strip ---- */
function Culture() {
  const stats = [
    { val: '120+', label: 'Team Members' },
    { val: '15+',  label: 'Years Experience' },
    { val: '50+',  label: 'Product SKUs' },
    { val: '500+', label: 'Partner Pharmacies' },
    { val: '3',    label: 'States Covered' },
    { val: '99%',  label: 'Quality Pass Rate' },
  ]
  return (
    <section className={styles.cultureStrip}>
      <div className="container">
        <div className={styles.statsGrid}>
          {stats.map(s => (
            <div key={s.label} className={styles.statBlock}>
              <strong>{s.val}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function About() {
  return (
    <>
      {/* Page Hero */}
      <div className="page-hero">
        <div className="container">
          <h1>About Lutein Care</h1>
          <p>Government Certified. Science Driven. Patient First.</p>
        </div>
      </div>

      {/* Company Intro */}
      <section className={`section ${styles.introSection}`}>
        <div className="container">
          <div className={styles.introGrid}>
            <div>
              <span className="section-label">Company Introduction</span>
              <h2 className="section-title">Building Healthcare Trust Since 2009</h2>
              <div className="divider" />
              <p style={{ color: 'var(--clr-slate)', lineHeight: 1.8, marginBottom: '1rem' }}>
                Lutein Care Medi Pharma is a Government Certified Pharmaceutical company established in 2009, headquartered in the industrial hub of Ambattur, Chennai, Tamil Nadu. We are licensed by the Central Drugs Standard Control Organisation (CDSCO) under the Ministry of Health and Family Welfare, Government of India.
              </p>
              <p style={{ color: 'var(--clr-slate)', lineHeight: 1.8 }}>
                Our manufacturing facility spans 18,000 sq. ft. of dedicated pharmaceutical-grade production space, equipped with modern machinery and a fully operational Quality Control Laboratory. We produce tablets, capsules, syrups, and ophthalmic solutions across multiple therapeutic segments.
              </p>
            </div>
            <div className={styles.introFeats}>
              {[
                { icon: '🏭', text: 'CDSCO Licensed Manufacturing Plant' },
                { icon: '🔬', text: 'In-house Quality Control Laboratory' },
                { icon: '📋', text: 'Schedule M GMP Compliant Facility' },
                { icon: '🧪', text: 'Multi-Therapeutic Product Portfolio' },
                { icon: '🚛', text: 'Dedicated Cold-Chain Logistics' },
                { icon: '🤝', text: '500+ Pharmacy & Hospital Partners' },
              ].map(f => (
                <div key={f.text} className={styles.introFeat}>
                  <span>{f.icon}</span>
                  <span>{f.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <OwnerMessage />
      <Culture />
      <Certifications />
      <MVV />
    </>
  )
}
