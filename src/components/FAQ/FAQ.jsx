import React, { useState } from 'react'
import styles from './FAQ.module.css'

function FAQItem({ question, answer, index }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={`${styles.item} ${open ? styles.open : ''}`}>
      <button className={styles.question} onClick={() => setOpen(o => !o)}>
        <span className={styles.num}>0{index + 1}</span>
        <span className={styles.qText}>{question}</span>
        <span className={styles.icon}>{open ? '−' : '+'}</span>
      </button>
      <div className={styles.answer}>
        <p>{answer}</p>
      </div>
    </div>
  )
}

export default function FAQ({ items }) {
  return (
    <div className={styles.faqList}>
      {items.map((faq, i) => (
        <FAQItem key={i} question={faq.question} answer={faq.answer} index={i} />
      ))}
    </div>
  )
}
