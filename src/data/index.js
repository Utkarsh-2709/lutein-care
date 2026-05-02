// ============================================================
//  LUTEIN CARE MEDI PHARMA — DUMMY DATA
// ============================================================

// ---------- PRODUCTS ----------
export const products = [
  {
    id: 1,
    name: 'LuteinShield Eye Drops',
    category: 'Ophthalmology',
    tagline: 'Advanced eye protection formula',
    description:
      'A premium ophthalmic solution formulated to protect and nourish the retina. Ideal for individuals exposed to prolonged screen time or UV radiation.',
    composition: 'Lutein 5 mg, Zeaxanthin 2 mg, Vitamin A 500 IU, Sodium Hyaluronate 0.1%',
    benefits: [
      'Reduces eye strain and fatigue',
      'Protects retinal cells from oxidative damage',
      'Improves visual clarity and contrast',
      'Hydrates and lubricates dry eyes',
    ],
    usage: 'Instil 1–2 drops in each eye twice daily or as directed by physician.',
    price: '₹ 240 / 10 mL bottle',
    prescription: false,
  },
  {
    id: 2,
    name: 'CardioCare Plus Tablets',
    category: 'Cardiology',
    tagline: 'Heart health reinvented',
    description:
      'A scientifically blended supplement supporting cardiovascular function, managing cholesterol levels and improving arterial flexibility.',
    composition: 'Omega-3 Fatty Acids 500 mg, CoQ10 100 mg, Vitamin E 200 IU, Folic Acid 400 mcg',
    benefits: [
      'Maintains healthy LDL & HDL balance',
      'Reduces inflammation in arteries',
      'Supports healthy blood pressure',
      'Improves cardiac muscle endurance',
    ],
    usage: 'One tablet after breakfast and dinner. Consult physician before use.',
    price: '₹ 380 / 30 tablets',
    prescription: true,
  },
  {
    id: 3,
    name: 'ImmunoBoost Syrup',
    category: 'Immunology',
    tagline: "Strengthen your body's first line of defence",
    description:
      "A comprehensive immunity-boosting syrup enriched with natural extracts and essential vitamins to fortify the body's immune response.",
    composition: 'Zinc Gluconate 10 mg, Vitamin C 500 mg, Elderberry Extract 200 mg, Echinacea 100 mg',
    benefits: [
      'Accelerates recovery from infections',
      'Reduces frequency of seasonal illness',
      'Antioxidant-rich immune support',
      'Safe for adults and children above 6',
    ],
    usage: '2 teaspoons twice daily with water. Children: 1 teaspoon twice daily.',
    price: '₹ 195 / 200 mL bottle',
    prescription: false,
  },
  {
    id: 4,
    name: 'OsteoCare Calcium Tablets',
    category: 'Orthopaedics',
    tagline: 'Build stronger bones, live better',
    description:
      'A complete bone-health supplement combining calcium, magnesium and Vitamin D3 for maximum absorption and bone density support.',
    composition: 'Calcium Carbonate 500 mg, Magnesium Oxide 150 mg, Vitamin D3 400 IU, Vitamin K2 45 mcg',
    benefits: [
      'Prevents osteoporosis and bone loss',
      'Supports joint and muscle function',
      'Enhances calcium absorption rate',
      'Ideal for post-menopausal women and elderly',
    ],
    usage: 'One tablet after meals twice daily. Best taken with milk or a calcium-rich diet.',
    price: '₹ 320 / 60 tablets',
    prescription: false,
  },
  {
    id: 5,
    name: 'GlucoBalance Capsules',
    category: 'Diabetology',
    tagline: 'Balanced blood sugar, balanced life',
    description:
      'A nutraceutical supplement designed to support healthy blood glucose levels using proven herbal and nutritional ingredients.',
    composition: 'Berberine 500 mg, Bitter Melon Extract 200 mg, Chromium Picolinate 200 mcg, Alpha Lipoic Acid 100 mg',
    benefits: [
      'Supports healthy fasting blood sugar',
      'Improves insulin sensitivity',
      'Reduces post-meal glucose spikes',
      'Protects against diabetic neuropathy',
    ],
    usage: 'One capsule before each major meal, or as prescribed by your diabetologist.',
    price: '₹ 460 / 60 capsules',
    prescription: true,
  },
  {
    id: 6,
    name: 'NeuroCalm Sleep Aid',
    category: 'Neurology',
    tagline: 'Restful sleep, restored mind',
    description:
      'A non-habit forming natural sleep aid that promotes deep, restorative sleep using clinically studied botanical extracts.',
    composition: 'Melatonin 3 mg, Ashwagandha Extract 300 mg, L-Theanine 200 mg, Chamomile Extract 150 mg',
    benefits: [
      'Reduces time to fall asleep',
      'Improves sleep quality and duration',
      'Non-addictive, natural formula',
      'Reduces anxiety and stress-induced insomnia',
    ],
    usage: 'One capsule 30 minutes before bedtime. Not recommended for children under 18.',
    price: '₹ 275 / 30 capsules',
    prescription: false,
  },
]

// ---------- TESTIMONIALS ----------
export const testimonials = [
  {
    id: 1,
    name: 'Dr. Priya Nair',
    role: 'Ophthalmologist, Chennai',
    rating: 5,
    review:
      'I have been recommending LuteinShield Eye Drops to my patients for over two years. The results have been consistently impressive — reduced strain, better hydration, and no adverse effects. Lutein Care maintains excellent pharmaceutical standards.',
    avatar: 'PN',
  },
  {
    id: 2,
    name: 'Rajan Krishnamurthy',
    role: 'Retired Teacher, Coimbatore',
    rating: 5,
    review:
      'After my doctor prescribed CardioCare Plus, I noticed a significant improvement in my energy levels and my last cholesterol report showed marked improvement. Very trustworthy company and great product quality.',
    avatar: 'RK',
  },
  {
    id: 3,
    name: 'Meera Subramaniam',
    role: 'Working Professional, Bengaluru',
    rating: 5,
    review:
      'ImmunoBoost Syrup has been a game changer for my family. We used to fall sick every season — since starting this syrup, it has been almost a year without any major illness. Highly recommended!',
    avatar: 'MS',
  },
  {
    id: 4,
    name: 'Vikram Anand',
    role: 'Fitness Coach, Mumbai',
    rating: 4,
    review:
      'OsteoCare tablets have noticeably reduced my joint discomfort after heavy training sessions. Great formulation, easy to swallow, and results are visible within weeks. Will continue using.',
    avatar: 'VA',
  },
  {
    id: 5,
    name: 'Lakshmi Devi',
    role: 'Homemaker, Madurai',
    rating: 5,
    review:
      'My doctor suggested GlucoBalance for managing my pre-diabetic condition alongside lifestyle changes. My fasting sugar has come down considerably. The capsules are easy to take and I have experienced no side effects.',
    avatar: 'LD',
  },
]

// ---------- FAQs ----------
export const faqs = [
  {
    question: 'Are Lutein Care products government certified?',
    answer:
      'Yes. Lutein Care Medi Pharma is a fully Government Certified Pharmaceutical Company, compliant with Schedule M GMP (Good Manufacturing Practice) standards regulated by the Central Drugs Standard Control Organisation (CDSCO), Government of India.',
  },
  {
    question: 'Where can I buy Lutein Care products?',
    answer:
      'Our products are available at leading pharmacies, hospital pharmacies, and select medical stores across Tamil Nadu, Karnataka, and Maharashtra. You can contact us for the nearest stockist in your area.',
  },
  {
    question: 'Do I need a prescription for all products?',
    answer:
      'Some of our products like CardioCare Plus and GlucoBalance require a valid doctor\'s prescription, as they contain regulated substances. Products such as ImmunoBoost, OsteoCare, and LuteinShield Eye Drops are available over the counter.',
  },
  {
    question: 'What quality standards does Lutein Care follow?',
    answer:
      'We adhere to WHO-GMP, ISO 9001:2015, and Schedule M GMP standards. Each batch undergoes rigorous in-house quality control testing including raw material analysis, in-process checks, and finished product testing before release.',
  },
  {
    question: 'How can I become a distributor or stockist?',
    answer:
      'We welcome B2B partnerships with pharmacies, hospitals, and medical distributors. Please reach out via our Contact page or call our business development team. We offer competitive margins and consistent supply chains.',
  },
  {
    question: 'Are your products safe for children and elderly patients?',
    answer:
      'Several of our formulations like ImmunoBoost and OsteoCare are suitable for children (above 6 years) and elderly patients with adjusted dosages. Always consult your physician before starting any supplement, especially for special populations.',
  },
]

// ---------- CERTIFICATIONS ----------
export const certifications = [
  {
    id: 1,
    title: 'WHO-GMP Certification',
    authority: 'World Health Organization',
    number: 'WHO-GMP/2021/TN/04892',
    issued: 'March 2021',
    valid: 'March 2026',
    scope: 'Manufacturing of Pharmaceutical Tablets, Capsules, Syrups & Ophthalmic Solutions',
  },
  {
    id: 2,
    title: 'CDSCO Drug Manufacturing License',
    authority: 'Central Drugs Standard Control Organisation, Govt. of India',
    number: 'DL-TN-MFG-2019-00741',
    issued: 'January 2019',
    valid: 'January 2029',
    scope: 'Allopathic Drug Manufacturing — Schedule M Compliant',
  },
  {
    id: 3,
    title: 'ISO 9001:2015 Certification',
    authority: 'Bureau Veritas Certification India Pvt. Ltd.',
    number: 'BV-ISO9001-2022-IN-LCM',
    issued: 'July 2022',
    valid: 'July 2025',
    scope: 'Quality Management Systems for Pharmaceutical Manufacturing & Distribution',
  },
]
