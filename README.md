# Lutein Care Medi Pharma — React Website

A complete, production-ready multi-page React website for a pharmaceutical company.

---

## 🚀 Quick Start

### Prerequisites
- Node.js v18+ (https://nodejs.org)
- npm v9+

### Installation & Run

```bash
# 1. Navigate to the project folder
cd lutein-care

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

Open your browser at **http://localhost:5173**

### Build for Production
```bash
npm run build
npm run preview   # preview built version locally
```

---

## 📁 Project Structure

```
lutein-care/
├── index.html                  # HTML entry point (Google Fonts loaded here)
├── vite.config.js              # Vite configuration
├── package.json
└── src/
    ├── main.jsx                # React DOM render + BrowserRouter
    ├── App.jsx                 # Route definitions + ScrollToTop
    ├── styles/
    │   └── global.css          # Design system: CSS variables, utilities, resets
    ├── data/
    │   └── index.js            # All dummy data (products, testimonials, FAQs, certs)
    ├── components/
    │   ├── Navbar/
    │   │   ├── Navbar.jsx      # Sticky navbar, mobile hamburger menu
    │   │   └── Navbar.module.css
    │   ├── Footer/
    │   │   ├── Footer.jsx      # 4-col footer with brand, links, contact, certs
    │   │   └── Footer.module.css
    │   ├── ProductCard/
    │   │   ├── ProductCard.jsx # Expandable product info card (no cart)
    │   │   └── ProductCard.module.css
    │   ├── TestimonialCard/
    │   │   ├── TestimonialCard.jsx  # Star rating + quote card
    │   │   └── TestimonialCard.module.css
    │   └── FAQ/
    │       ├── FAQ.jsx         # Accordion FAQ component
    │       └── FAQ.module.css
    └── pages/
        ├── Home.jsx            # Landing page (Hero, TrustBand, Overview, Products, Testimonials, FAQ, CTA)
        ├── Home.module.css
        ├── About.jsx           # About (Intro, Owner Message, Culture stats, Certifications, MVV)
        ├── About.module.css
        ├── Products.jsx        # Product catalogue with category filter + search
        ├── Products.module.css
        ├── Testimonials.jsx    # Reviews grid + dynamic review submission form
        ├── Testimonials.module.css
        ├── Contact.jsx         # Contact form (validated) + details + Google Maps embed
        └── Contact.module.css
```

---

## 🎨 Design System

| Token | Value |
|---|---|
| Primary Navy | `#0B2545` |
| Primary Blue | `#1A5F9C` |
| Sky Blue | `#2E9CCA` |
| Teal Green | `#0D8C7A` |
| Display Font | Playfair Display (serif) |
| Body Font | DM Sans (sans-serif) |

All design tokens are defined as CSS custom properties in `src/styles/global.css`.

---

## 📄 Pages

| Route | Page | Key Features |
|---|---|---|
| `/` | Home | Hero animation, Stats, Products preview, Testimonials preview, FAQ |
| `/about` | About Us | Owner message, Certifications table, Mission/Vision, Team stats |
| `/products` | Products | Filter by category, Search, Expandable product cards |
| `/testimonials` | Testimonials | Reviews grid, Dynamic submit form with star rating |
| `/contact` | Contact | Validated form, Contact details, Google Maps embed |

---

## ✅ Features

- **React Router DOM v6** — client-side routing with scroll-to-top
- **CSS Modules** — scoped styling, no class conflicts
- **No e-commerce** — Product catalogue only (no cart/payment)
- **Dynamic reviews** — Submit form adds reviews to state in real-time
- **Form validation** — Contact & Review forms with inline error messages
- **Responsive** — Mobile-first, hamburger menu, adaptive grids
- **Accessible** — Semantic HTML, aria-labels on interactive elements
- **Government Certification** — Dummy CDSCO, WHO-GMP, ISO certs displayed
- **Animated hero** — Orbiting emoji ring, pulsing badges

---

## 🔧 Customisation

- **Company data**: Edit `src/data/index.js` to update products, testimonials, FAQs, certifications
- **Colors**: Edit CSS variables in `src/styles/global.css` under `:root`
- **Fonts**: Change Google Fonts link in `index.html` and update `--font-display` / `--font-body` variables
- **Map location**: Update the Google Maps embed `src` URL in `src/pages/Contact.jsx`
