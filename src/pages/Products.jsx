import React, { useState } from 'react'
import { products } from '../data'
import ProductCard from '../components/ProductCard/ProductCard'
import styles from './Products.module.css'

const CATEGORIES = ['All', ...new Set(products.map(p => p.category))]

export default function Products() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [search, setSearch] = useState('')

  const filtered = products.filter(p => {
    const matchCat  = activeCategory === 'All' || p.category === activeCategory
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
                        p.category.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  return (
    <>
      {/* Page Hero */}
      <div className="page-hero">
        <div className="container">
          <h1>Our Product Catalogue</h1>
          <p>Science-backed pharmaceutical formulations across multiple therapeutic areas.</p>
        </div>
      </div>

      <section className={`section ${styles.productsPage}`}>
        <div className="container">

          {/* Disclaimer */}
          <div className={styles.disclaimer}>
            <span>ℹ️</span>
            <p>
              This is a <strong>product information catalogue only</strong>. Lutein Care Medi Pharma does not sell products online.
              Products marked <span className="badge badge-gold" style={{ fontSize: '0.72rem' }}>Rx</span> require a valid prescription.
              Please consult your physician before using any medicine.
            </p>
          </div>

          {/* Filters row */}
          <div className={styles.filterBar}>
            {/* Category pills */}
            <div className={styles.catFilters}>
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  className={`${styles.catBtn} ${activeCategory === cat ? styles.catActive : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
            {/* Search */}
            <input
              className={styles.search}
              type="search"
              placeholder="🔍  Search products…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          {/* Results count */}
          <p className={styles.resultCount}>
            Showing <strong>{filtered.length}</strong> product{filtered.length !== 1 ? 's' : ''}
          </p>

          {/* Grid */}
          {filtered.length > 0 ? (
            <div className={styles.productsGrid}>
              {filtered.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          ) : (
            <div className={styles.noResults}>
              <span>🔍</span>
              <p>No products found. Try a different search or category.</p>
            </div>
          )}

          {/* Bottom note */}
          <div className={styles.bottomNote}>
            <h3>Need to Enquire About a Product?</h3>
            <p>For professional enquiries, bulk orders, or stockist partnerships, please contact our team.</p>
            <a href="/contact" className="btn btn-primary" style={{ marginTop: '1rem', display: 'inline-flex' }}>
              Contact Our Team
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
