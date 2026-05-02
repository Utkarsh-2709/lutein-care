import React from 'react'
import styles from './TestimonialCard.module.css'

/* Render star rating UI */
function Stars({ rating }) {
  return (
    <div className="stars" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i}>{i < rating ? '★' : '☆'}</span>
      ))}
    </div>
  )
}

export default function TestimonialCard({ name, role, rating, review, avatar }) {
  return (
    <article className={`card ${styles.card}`}>
      <div className={styles.top}>
        <div className={styles.avatarCircle}>{avatar}</div>
        <div>
          <p className={styles.name}>{name}</p>
          <p className={styles.role}>{role}</p>
          <Stars rating={rating} />
        </div>
      </div>
      <blockquote className={styles.review}>
        <span className={styles.openQuote}>"</span>
        {review}
        <span className={styles.closeQuote}>"</span>
      </blockquote>
    </article>
  )
}
