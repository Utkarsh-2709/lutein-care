import React, { useState } from 'react'
import styles from './ProductCard.module.css'

/* Category icon map */
const ICONS = {
  Ophthalmology: '👁',
  Cardiology:    '❤️',
  Immunology:    '🛡',
  Orthopaedics:  '🦴',
  Diabetology:   '🩸',
  Neurology:     '🧠',
}

export default function ProductCard({ product }) {
  const [open, setOpen] = useState(false)
  const { name, category, tagline, description, composition, benefits, usage, price, prescription } = product

  return (
    <article className={`card ${styles.card}`}>
      {/* Header */}
      <div className={styles.header}>
        <span className={styles.icon}>{ICONS[category] || '💊'}</span>
        <div className={styles.meta}>
          <span className="badge badge-blue">{category}</span>
          {prescription && <span className="badge badge-gold">Rx</span>}
        </div>
      </div>

      {/* Title */}
      <h3 className={styles.name}>{name}</h3>
      <p className={styles.tagline}>{tagline}</p>

      {/* Description */}
      <p className={styles.desc}>{description}</p>

      {/* Key info */}
      <div className={styles.info}>
        <div className={styles.infoRow}>
          <span className={styles.infoLabel}>Composition</span>
          <span className={styles.infoVal}>{composition}</span>
        </div>
        <div className={styles.infoRow}>
          <span className={styles.infoLabel}>Usage</span>
          <span className={styles.infoVal}>{usage}</span>
        </div>
      </div>

      {/* Expandable benefits */}
      {open && (
        <ul className={styles.benefits}>
          {benefits.map(b => (
            <li key={b}>
              <span className={styles.tick}>✓</span>{b}
            </li>
          ))}
        </ul>
      )}

      {/* Footer */}
      <div className={styles.footer}>
        <span className={styles.price}>{price}</span>
        <button
          className={`btn btn-outline ${styles.toggleBtn}`}
          onClick={() => setOpen(o => !o)}
        >
          {open ? 'Less Info ↑' : 'Benefits ↓'}
        </button>
      </div>
    </article>
  )
}
