import React from 'react'
import { Link } from 'react-router-dom'
import styles from './Footer.module.css'

const quickLinks = [
  { to: '/',             label: 'Home' },
  { to: '/about',        label: 'About Us' },
  { to: '/products',     label: 'Products' },
  { to: '/testimonials', label: 'Testimonials' },
  { to: '/contact',      label: 'Contact Us' },
]

const socialLinks = [
  { label: 'Facebook',  icon: '📘', href: '#' },
  { label: 'Instagram', icon: '📸', href: '#' },
  { label: 'LinkedIn',  icon: '💼', href: '#' },
  { label: 'YouTube',   icon: '▶️',  href: '#' },
]

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className={styles.footer}>
      {/* Main grid */}
      <div className={`container ${styles.grid}`}>

        {/* Column 1 — Brand */}
        <div className={styles.col}>
          <Link to="/" className={styles.brand}>
            <span className={styles.icon}>⚕</span>
            <span>
              <strong>Lutein Care</strong>
              <small>Medi Pharma</small>
            </span>
          </Link>
          <p className={styles.tagline}>
            Healing with science. Caring with heart. A Government Certified Pharma Company dedicated to quality healthcare.
          </p>
          <div className={styles.socials}>
            {socialLinks.map(s => (
              <a key={s.label} href={s.href} className={styles.socialBtn} title={s.label} aria-label={s.label}>
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Column 2 — Quick Links */}
        <div className={styles.col}>
          <h4 className={styles.colTitle}>Quick Links</h4>
          <ul className={styles.linkList}>
            {quickLinks.map(l => (
              <li key={l.to}>
                <Link to={l.to} className={styles.footLink}>
                  <span className={styles.arrow}>›</span> {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3 — Contact */}
        <div className={styles.col}>
          <h4 className={styles.colTitle}>Contact Info</h4>
          <ul className={styles.contactList}>
            <li>
              <span className={styles.cIcon}>📍</span>
              <span>14/3B, Industrial Area, Ambattur,<br />Chennai – 600 053, Tamil Nadu, India</span>
            </li>
            <li>
              <span className={styles.cIcon}>📞</span>
              <span>+91 44 2635 7890</span>
            </li>
            <li>
              <span className={styles.cIcon}>📱</span>
              <span>+91 98400 12345</span>
            </li>
            <li>
              <span className={styles.cIcon}>✉️</span>
              <span>info@luteincare.in</span>
            </li>
            <li>
              <span className={styles.cIcon}>🕒</span>
              <span>Mon – Sat: 9:00 AM – 6:00 PM</span>
            </li>
          </ul>
        </div>

        {/* Column 4 — Certifications */}
        <div className={styles.col}>
          <h4 className={styles.colTitle}>Certifications</h4>
          <div className={styles.certBadges}>
            {['WHO-GMP Certified', 'CDSCO Licensed', 'ISO 9001:2015'].map(c => (
              <span key={c} className={styles.certBadge}>✔ {c}</span>
            ))}
          </div>
          <p className={styles.certNote}>
            All our products are manufactured under strict pharmaceutical-grade quality standards.
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className={styles.bottom}>
        <div className="container">
          <p>© {year} Lutein Care Medi Pharma. All Rights Reserved.</p>
          <p>Designed with care for better health outcomes.</p>
        </div>
      </div>
    </footer>
  )
}
