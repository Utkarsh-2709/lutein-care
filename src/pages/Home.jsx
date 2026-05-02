import React from 'react'
import { Link } from 'react-router-dom'
import { products, testimonials, faqs } from '../data'
import TestimonialCard from '../components/TestimonialCard/TestimonialCard'
import FAQ from '../components/FAQ/FAQ'
import styles from './Home.module.css'

/* === HERO SECTION === */
function Hero() {
  return (
    <section className={styles.hero}>
      {/* Animated background pattern */}
      <div className={styles.heroBg} />

      <div className={`container ${styles.heroContent}`}>
        <div className={`${styles.heroText} fade-up`}>
          <span className="badge badge-teal" style={{ marginBottom: '1.25rem' }}>
            🏛 Government Certified Pharma Company
          </span>
          <h1 className={styles.heroHeadline}>
            Trusted Healthcare,<br />
            <span className={styles.heroAccent}>Delivered with Precision</span>
          </h1>
          <p className={styles.heroSub}>
            Lutein Care Medi Pharma brings science-backed pharmaceutical solutions crafted under world-class quality standards — because your health deserves nothing less.
          </p>
          <div className={styles.heroCtas}>
            <Link to="/products" className="btn btn-primary">Explore Our Products</Link>
            <Link to="/contact"  className="btn btn-outline">Talk to Us →</Link>
          </div>

          {/* Stats row */}
          <div className={styles.statsRow}>
            {[
              { val: '15+', label: 'Years of Excellence' },
              { val: '50+', label: 'Products' },
              { val: '3',   label: 'Certifications' },
              { val: '10K+', label: 'Happy Patients' },
            ].map(s => (
              <div key={s.label} className={styles.stat}>
                <strong>{s.val}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Visual card */}
        <div className={`${styles.heroCard} fade-up fade-up-2`}>
          <div className={styles.floatCard}>
            <div className={styles.floatIcon}>🔬</div>
            <div>
              <p className={styles.floatTitle}>WHO-GMP Certified</p>
              <p className={styles.floatSub}>Manufacturing Excellence</p>
            </div>
          </div>
          <div className={styles.heroIllustration}>
            <div className={styles.pillCircle}>
              {['💊', '🧬', '🩺', '⚕️', '🔬', '🧪'].map((e, i) => (
                <span key={i} className={styles.orb} style={{ '--i': i }}>{e}</span>
              ))}
              <div className={styles.center}>
                <span>⚕</span>
                <small>Lutein Care</small>
              </div>
            </div>
          </div>
          <div className={styles.floatCard2}>
            <span className={styles.floatDot} />
            <span>ISO 9001:2015 Certified</span>
          </div>
        </div>
      </div>
    </section>
  )
}

/* === TAGLINE / TRUST BAND === */
function TrustBand() {
  const items = [
    { icon: '🏛', text: 'Govt. Certified' },
    { icon: '🔬', text: 'WHO-GMP Standards' },
    { icon: '🛡', text: 'Quality Assured' },
    { icon: '🚚', text: 'Pan-India Supply' },
    { icon: '👨‍⚕️', text: 'Doctor Trusted' },
  ]
  return (
    <div className={styles.trustBand}>
      <div className={`container ${styles.trustInner}`}>
        {items.map(it => (
          <div key={it.text} className={styles.trustItem}>
            <span>{it.icon}</span>
            <span>{it.text}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* === OVERVIEW === */
function Overview() {
  return (
    <section className={`section ${styles.overview}`}>
      <div className="container">
        <div className={styles.overviewGrid}>
          <div>
            <span className="section-label">Who We Are</span>
            <h2 className="section-title">Pioneering Pharmaceutical Care Since 2009</h2>
            <div className="divider" />
            <p className="section-subtitle">
              Lutein Care Medi Pharma is a Government Certified pharmaceutical company headquartered in Chennai, Tamil Nadu. We specialise in manufacturing and distributing high-quality medicines across ophthalmology, cardiology, immunology, and more.
            </p>
            <p style={{ color: 'var(--clr-slate)', marginTop: '1rem', lineHeight: 1.7 }}>
              Every product we make is a commitment — to rigorous science, ethical practices, and compassionate care. Our manufacturing facility operates under strict Schedule M GMP compliance, ensuring every tablet, capsule and solution meets international standards.
            </p>
            <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to="/about" className="btn btn-primary">Our Story</Link>
              <Link to="/products" className="btn btn-outline">View Products</Link>
            </div>
          </div>
          <div className={styles.overviewFeats}>
            {[
              { icon: '🏭', title: 'State-of-the-Art Plant', desc: 'CDSCO-licensed manufacturing unit in Chennai with modern QC labs.' },
              { icon: '🧬', title: 'R&D Driven', desc: 'Continuous research to develop effective, safe pharmaceutical formulations.' },
              { icon: '🤝', title: 'Ethical Practices', desc: 'Transparent supply chain, honest pricing and doctor-first ethics.' },
              { icon: '🌍', title: 'Pan-India Reach', desc: 'Distributing quality medicines across TN, Karnataka, and Maharashtra.' },
            ].map(f => (
              <div key={f.title} className={styles.featCard}>
                <span className={styles.featIcon}>{f.icon}</span>
                <div>
                  <h4 className={styles.featTitle}>{f.title}</h4>
                  <p className={styles.featDesc}>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* === PRODUCTS HIGHLIGHT === */
function ProductsHighlight() {
  const featured = products.slice(0, 3)
  return (
    <section className={`section ${styles.productsSection}`}>
      <div className="container">
        <div className={styles.sectionHead}>
          <div>
            <span className="section-label">Our Portfolio</span>
            <h2 className="section-title">Flagship Products</h2>
          </div>
          <Link to="/products" className="btn btn-outline hide-mobile">View All Products →</Link>
        </div>

        <div className={styles.productsGrid}>
          {featured.map(p => (
            <div key={p.id} className={`card ${styles.prodCard}`}>
              <div className={styles.prodTop}>
                <span className={styles.prodIcon}>
                  {['👁','❤️','🛡'][p.id - 1]}
                </span>
                <span className="badge badge-blue">{p.category}</span>
              </div>
              <h3 className={styles.prodName}>{p.name}</h3>
              <p className={styles.prodDesc}>{p.description}</p>
              <p className={styles.prodPrice}>{p.price}</p>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <Link to="/products" className="btn btn-primary">See All Products</Link>
        </div>
      </div>
    </section>
  )
}

/* === TESTIMONIALS PREVIEW === */
function TestimonialsPreview() {
  const preview = testimonials.slice(0, 3)
  return (
    <section className={`section ${styles.testimonialsSection}`}>
      <div className="container">
        <div className={styles.sectionHead}>
          <div>
            <span className="section-label">What People Say</span>
            <h2 className="section-title">Voices of Trust</h2>
          </div>
          <Link to="/testimonials" className="btn btn-outline hide-mobile">All Reviews →</Link>
        </div>
        <div className={styles.testimonialsGrid}>
          {preview.map(t => (
            <TestimonialCard key={t.id} {...t} />
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <Link to="/testimonials" className="btn btn-teal">Share Your Experience</Link>
        </div>
      </div>
    </section>
  )
}

/* === FAQ === */
function FAQSection() {
  return (
    <section className={`section ${styles.faqSection}`}>
      <div className="container">
        <div className={styles.faqLayout}>
          <div>
            <span className="section-label">FAQ</span>
            <h2 className="section-title">Frequently Asked Questions</h2>
            <div className="divider" />
            <p className="section-subtitle">
              Have questions about our products, certifications, or distribution? We've got you covered.
            </p>
            <Link to="/contact" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>
              Ask Us Directly
            </Link>
          </div>
          <FAQ items={faqs} />
        </div>
      </div>
    </section>
  )
}

/* === CTA BANNER === */
function CTABanner() {
  return (
    <section className={styles.ctaBanner}>
      <div className="container">
        <div className={styles.ctaInner}>
          <div>
            <h2 className={styles.ctaTitle}>Ready to Partner with a Certified Pharma Leader?</h2>
            <p className={styles.ctaSub}>Reach out to discuss distribution, product queries, or bulk procurement.</p>
          </div>
          <div className={styles.ctaBtns}>
            <Link to="/contact" className="btn btn-primary">Contact Us Today</Link>
            <Link to="/about"   className="btn btn-outline" style={{ borderColor: 'rgba(255,255,255,0.5)', color: '#fff' }}>
              About Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

/* === PAGE EXPORT === */
export default function Home() {
  return (
    <>
      <Hero />
      <TrustBand />
      <Overview />
      <ProductsHighlight />
      <TestimonialsPreview />
      <FAQSection />
      <CTABanner />
    </>
  )
}
