import React, { useState } from 'react'
import styles from './Contact.module.css'

/* Simple email regex */
const emailRE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(form) {
  const e = {}
  if (!form.name.trim())           e.name    = 'Full name is required.'
  if (!emailRE.test(form.email))   e.email   = 'Please enter a valid email address.'
  if (!form.subject.trim())        e.subject = 'Subject is required.'
  if (form.message.trim().length < 20) e.message = 'Message must be at least 20 characters.'
  return e
}

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = e => {
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
    setErrors(err => ({ ...err, [name]: '' }))
  }

  const handleSubmit = e => {
    e.preventDefault()
    const errs = validate(form)
    if (Object.keys(errs).length) { setErrors(errs); return }
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className={styles.successBox}>
        <span className={styles.successIcon}>✅</span>
        <h3>Message Sent Successfully!</h3>
        <p>Thank you, <strong>{form.name}</strong>. Our team will get back to you within 24 business hours.</p>
        <button className="btn btn-primary" onClick={() => { setSubmitted(false); setForm({ name:'',email:'',phone:'',subject:'',message:'' }) }}>
          Send Another Message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={styles.form}>
      <div className={styles.formGrid}>
        <div className="form-group">
          <label htmlFor="name">Full Name *</label>
          <input id="name" name="name" value={form.name} onChange={handleChange} placeholder="Your full name" />
          {errors.name && <span className="error-msg">{errors.name}</span>}
        </div>
        <div className="form-group">
          <label htmlFor="email">Email Address *</label>
          <input id="email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" />
          {errors.email && <span className="error-msg">{errors.email}</span>}
        </div>
        <div className="form-group">
          <label htmlFor="phone">Phone Number</label>
          <input id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="+91 98765 43210" />
        </div>
        <div className="form-group">
          <label htmlFor="subject">Subject *</label>
          <input id="subject" name="subject" value={form.subject} onChange={handleChange} placeholder="e.g. Product Enquiry" />
          {errors.subject && <span className="error-msg">{errors.subject}</span>}
        </div>
      </div>
      <div className="form-group">
        <label htmlFor="message">Your Message *</label>
        <textarea id="message" name="message" rows={5} value={form.message} onChange={handleChange} placeholder="Tell us how we can help you…" />
        {errors.message && <span className="error-msg">{errors.message}</span>}
      </div>
      <button type="submit" className="btn btn-primary">Send Message →</button>
    </form>
  )
}

const contactDetails = [
  { icon: '📍', label: 'Address',        value: '14/3B, Industrial Area, Ambattur, Chennai – 600 053, Tamil Nadu, India' },
  { icon: '📞', label: 'Landline',       value: '+91 44 2635 7890' },
  { icon: '📱', label: 'Mobile',         value: '+91 98400 12345' },
  { icon: '✉️', label: 'Email',          value: 'info@luteincare.in' },
  { icon: '🕒', label: 'Business Hours', value: 'Monday – Saturday: 9:00 AM – 6:00 PM IST' },
  { icon: '🌐', label: 'Website',        value: 'www.luteincare.in' },
]

export default function Contact() {
  return (
    <>
      <div className="page-hero">
        <div className="container">
          <h1>Contact Us</h1>
          <p>We are here to help. Reach out for queries, partnerships, or product information.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className={styles.contactLayout}>

            {/* Left — Contact Details */}
            <div className={styles.infoPanel}>
              <span className="section-label">Get In Touch</span>
              <h2 className={styles.infoTitle}>Let's Start a Conversation</h2>
              <div className="divider" />
              <p className={styles.infoSub}>
                Whether you're a healthcare professional, pharmacy owner, or patient — our team is ready to assist you with any inquiry.
              </p>

              <ul className={styles.detailsList}>
                {contactDetails.map(d => (
                  <li key={d.label} className={styles.detailItem}>
                    <span className={styles.detailIcon}>{d.icon}</span>
                    <div>
                      <span className={styles.detailLabel}>{d.label}</span>
                      <span className={styles.detailValue}>{d.value}</span>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Quick category */}
              <div className={styles.enquiryTypes}>
                <p className={styles.enquiryTitle}>Enquiry Types</p>
                {['Product Information', 'Distributor / Stockist', 'Bulk Orders', 'Adverse Drug Reporting', 'General Enquiry'].map(t => (
                  <span key={t} className="badge badge-blue" style={{ marginRight: '0.4rem', marginBottom: '0.4rem' }}>{t}</span>
                ))}
              </div>
            </div>

            {/* Right — Form */}
            <div className={styles.formPanel}>
              <h3 className={styles.formPanelTitle}>Send Us a Message</h3>
              <ContactForm />
            </div>
          </div>

          {/* Map embed */}
          <div className={styles.mapSection}>
            <h3 className={styles.mapTitle}>📍 Find Us Here</h3>
            <p className={styles.mapSub}>Ambattur Industrial Estate, Chennai — one of Tamil Nadu's premier pharmaceutical manufacturing hubs.</p>
            <div className={styles.mapWrapper}>
              <iframe
                title="Lutein Care Medi Pharma Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3885.2890095219267!2d80.1582!3d13.1245!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52649c1f26a12b%3A0x7c27e5cbf8e1a6f!2sAmbattur%20Industrial%20Estate%2C%20Ambattur%2C%20Chennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1706000000000!5m2!1sen!2sin"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
