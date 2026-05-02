import React, { useState } from 'react'
import { testimonials as initialTestimonials } from '../data'
import TestimonialCard from '../components/TestimonialCard/TestimonialCard'
import styles from './Testimonials.module.css'

/* Interactive star rating input */
function StarInput({ value, onChange }) {
  const [hovered, setHovered] = useState(0)
  return (
    <div className={styles.starInput} role="group" aria-label="Rating">
      {[1,2,3,4,5].map(star => (
        <button
          key={star}
          type="button"
          className={`${styles.starBtn} ${star <= (hovered || value) ? styles.starFilled : ''}`}
          onMouseEnter={() => setHovered(star)}
          onMouseLeave={() => setHovered(0)}
          onClick={() => onChange(star)}
          aria-label={`${star} star${star !== 1 ? 's' : ''}`}
        >
          ★
        </button>
      ))}
      <span className={styles.starLabel}>{value ? `${value}/5` : 'Select rating'}</span>
    </div>
  )
}

/* Review submission form */
function ReviewForm({ onSubmit }) {
  const [form, setForm] = useState({ name: '', role: '', rating: 0, review: '' })
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.name.trim())    e.name   = 'Name is required.'
    if (!form.review.trim())  e.review = 'Please write your review.'
    if (form.rating === 0)    e.rating = 'Please select a rating.'
    return e
  }

  const handleChange = e => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
    setErrors(err => ({ ...err, [e.target.name]: '' }))
  }

  const handleSubmit = e => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }

    // Build initials avatar
    const initials = form.name.split(' ').map(w => w[0]).join('').slice(0,2).toUpperCase()
    onSubmit({
      id: Date.now(),
      name: form.name.trim(),
      role: form.role.trim() || 'Verified Customer',
      rating: form.rating,
      review: form.review.trim(),
      avatar: initials,
    })
    setForm({ name: '', role: '', rating: 0, review: '' })
    setSuccess(true)
    setTimeout(() => setSuccess(false), 4000)
  }

  // return (
  //   <form onSubmit={handleSubmit} noValidate className={styles.form}>
  //     <h3 className={styles.formTitle}>Share Your Experience</h3>
  //     <p className={styles.formSub}>Your feedback helps others make informed healthcare decisions.</p>

  //     <div className={styles.formGrid}>
  //       <div className="form-group">
  //         <label htmlFor="name">Full Name *</label>
  //         <input id="name" name="name" value={form.name} onChange={handleChange} placeholder="e.g. Priya Sharma" />
  //         {errors.name && <span className="error-msg">{errors.name}</span>}
  //       </div>
  //       <div className="form-group">
  //         <label htmlFor="role">Designation / Location</label>
  //         <input id="role" name="role" value={form.role} onChange={handleChange} placeholder="e.g. Cardiologist, Chennai" />
  //       </div>
  //     </div>

  //     <div className="form-group">
  //       <label>Your Rating *</label>
  //       <StarInput value={form.rating} onChange={r => { setForm(f => ({ ...f, rating: r })); setErrors(e => ({ ...e, rating: '' })) }} />
  //       {errors.rating && <span className="error-msg">{errors.rating}</span>}
  //     </div>

  //     <div className="form-group">
  //       <label htmlFor="review">Your Review *</label>
  //       <textarea
  //         id="review"
  //         name="review"
  //         rows={4}
  //         value={form.review}
  //         onChange={handleChange}
  //         placeholder="Tell us about your experience with our products or services…"
  //       />
  //       {errors.review && <span className="error-msg">{errors.review}</span>}
  //     </div>

  //     {success && (
  //       <div className={styles.successMsg}>
  //         ✅ Thank you! Your review has been added successfully.
  //       </div>
  //     )}

  //     <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>
  //       Submit Review
  //     </button>
  //   </form>
  // )
}

/* ---- Page ---- */
export default function Testimonials() {
  const [allTestimonials, setAllTestimonials] = useState(initialTestimonials)

  const addReview = review => {
    setAllTestimonials(prev => [review, ...prev])
  }

  // Average rating
  const avg = (allTestimonials.reduce((sum, t) => sum + t.rating, 0) / allTestimonials.length).toFixed(1)

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <h1>Customer Testimonials</h1>
          <p>Real stories. Real patients. Real results.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">

          {/* Stats band */}
          <div className={styles.statsBand}>
            <div className={styles.statsItem}>
              <strong className={styles.bigStar}>★ {avg}</strong>
              <span>Average Rating</span>
            </div>
            <div className={styles.statsDivider} />
            <div className={styles.statsItem}>
              <strong>{allTestimonials.length}</strong>
              <span>Total Reviews</span>
            </div>
            <div className={styles.statsDivider} />
            <div className={styles.statsItem}>
              <strong>{allTestimonials.filter(t => t.rating === 5).length}</strong>
              <span>5-Star Reviews</span>
            </div>
          </div>

          {/* Reviews grid */}
          <div className={styles.reviewsGrid}>
            {allTestimonials.map(t => <TestimonialCard key={t.id} {...t} />)}
          </div>

          {/* Submit form */}
          <div className={styles.formSection}>
            <ReviewForm onSubmit={addReview} />
          </div>
        </div>
      </section>
    </>
  )
}
