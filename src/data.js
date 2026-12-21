// ---- Edit your business details here ----
export const CONTACT = {
  whatsapp: '94722445767', // international format, no + or spaces
  phoneDisplay: '+94 72 244 5767',
  email: 'charcoallabs9@gmail.com',
  location: 'Balangoda, Sri Lanka',
  facebook: 'https://www.facebook.com/profile.php?id=61597506026871', // replace with your Charcoal Labs page link
  linkedin: 'https://www.linkedin.com/company/charcoal-labs/', // replace with your LinkedIn page link
  instagram: 'https://www.instagram.com/charcoal_labslk/',
}

export const waLink = (text = 'Hi Charcoal Labs! I would like a free consultation.') =>
  `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`

export const SERVICES = [
  {
    icon: '🌐',
    title: 'Business Websites',
    text: 'Fast, mobile-friendly websites for shops, restaurants, salons, hotels and service businesses — built to turn visitors into enquiries.',
    tags: ['React', 'SEO-ready', 'WhatsApp buttons'],
    wide: true,
  },
  {
    icon: '📱',
    title: 'Mobile Apps',
    text: 'Android & iOS apps from one codebase with React Native.',
    tags: ['React Native', 'Android', 'iOS'],
  },
  {
    icon: '⚙️',
    title: 'Custom Web Systems',
    text: 'Booking, ordering, inventory and admin dashboards built around how you work.',
    tags: ['Node.js', 'MongoDB', 'MySQL'],
  },
  {
    icon: '🛒',
    title: 'E-commerce',
    text: 'Online stores with product catalogues, cart and order management.',
    tags: ['Catalogue', 'Orders'],
  },
  {
    icon: '✨',
    title: 'Redesign & Updates',
    text: 'Turn an outdated site into a modern one that works perfectly on phones.',
    tags: ['UI/UX', 'Performance'],
  },
]

export const WORK = [
  {
    title: 'SM Mobile',
    type: 'Client project',
    desc: 'Website for a mobile & laptop repair shop in Balangoda — services, accessories, brands, WhatsApp and call buttons.',
    img: '/work/smmobile-desktop.jpg',
    link: 'https://smmobileweb.netlify.app',
    real: true,
  },
  {
    title: 'Spice Garden',
    type: 'Concept design · Restaurant',
    desc: 'Menu, popular dishes and order-on-WhatsApp flow for a Sri Lankan restaurant.',
    img: '/work/site_restaurant.jpg',
  },
  {
    title: 'Misty Hills Villa',
    type: 'Concept design · Villa',
    desc: 'Direct-booking villa site with rooms and availability check.',
    img: '/work/site_villa.jpg',
  },
  {
    title: 'Glow Studio',
    type: 'Concept design · Salon',
    desc: 'Services, prices and online appointment booking for a beauty salon.',
    img: '/work/site_salon.jpg',
  },
  {
    title: 'Urban Threads',
    type: 'Concept design · Clothing store',
    desc: 'Clean e-commerce storefront with new arrivals and product grid.',
    img: '/work/site_shop.jpg',
  },
]

export const PROCESS = [
  { n: '01', title: 'Free Consultation', text: 'We talk about your business, goals, audience and budget. No cost, no obligation.' },
  { n: '02', title: 'Design', text: 'You see and approve the look and structure before any building starts.' },
  { n: '03', title: 'Build', text: 'We develop a fast, secure, mobile-first website, app or system.' },
  { n: '04', title: 'Launch & Support', text: 'We go live, hand everything over clearly and stay available to help.' },
]

export const INDUSTRIES = [
  'Shops', 'Restaurants', 'Salons', 'Hotels', 'Villas', 'Clinics', 'Tuition classes',
  'Repair shops', 'Clothing stores', 'Startups', 'Service businesses', 'Guesthouses',
]

export const STACK = ['React', 'React Native', 'Node.js', 'Express', 'MongoDB', 'MySQL', 'Firebase']
