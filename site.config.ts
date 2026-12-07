import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Velvet Cleaning Services",
  tagline: "Residential, commercial and move in or move out cleaning in Mississauga, Oakville, Milton and Burlington.",
  category: "Residential and commercial cleaning",
  schemaType: "LocalBusiness",
  area: "Mississauga, ON",
  siteUrl: "https://velvet-cleaning-services-ca.vercel.app",

  theme: {
    preset: "barber-bold-light",
    colors: { accent: "#1d60ef" },
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: false,

  hero: {
    eyebrow: "Cleaning in Mississauga and nearby",
    headline: "Residential, commercial and move in or move out cleaning",
    subhead: "Velvet Cleaning Services offers residential and commercial cleaning, move in and move out cleaning, and cleaning for events and parties, as listed in the bio, in Mississauga, Oakville, Milton and Burlington. DM the word CLEAN for a free quote.",
    primaryCta: { label: "DM CLEAN for a quote", href: "https://ig.me/m/velvet_services_" },
    images: [
      { src: "/images/post-8.jpg", alt: "A Velvet Cleaning Services cleaner working along a balcony window track", width: 1088, height: 444 },
      { src: "/images/post-10.jpg", alt: "A gloved hand washing a window with Velvet Cleaning Services", width: 778, height: 513 },
      { src: "/images/post-2.jpg", alt: "A kitchen counter being wiped down with a microfibre cloth", width: 1080, height: 446 },
    ],
    secondaryCta: { label: "See the work", href: "#gallery" },
  },

  highlights: [
    "Residential and commercial cleaning",
    "Move in and move out cleaning",
    "Serving Mississauga, Oakville, Milton and Burlington",
    "DM the word CLEAN for a free quote",
  ],

  about: {
    title: "Welcome to Velvet Cleaning Services",
    body: [
      "Velvet Cleaning Services offers residential and commercial cleaning, move in and move out cleaning, and cleaning for events and parties, as listed in the bio. The bio lists Mississauga, Oakville, Milton and Burlington.",
      "Recent posts have shown kitchen and deep cleaning, cabinet cleaning, window and balcony cleaning, and office and commercial deep cleaning. A December post also invited people to gift a cleaning service. DM the word CLEAN for a free quote, or to enquire or book.",
    ],
    image: { src: "/images/post-8.jpg", alt: "A Velvet Cleaning Services cleaner working along a balcony window track", width: 1088, height: 444 },
  },

  menu: {
    label: "Services",
    title: "Cleaning services",
    variant: "list",
    showPrices: false,
    priceNote: "DM the word CLEAN for a free quote. Prices were not listed on recent posts.",
    groups: [
      {
        title: "Homes and moves",
        items: [
          { name: "Residential cleaning", description: "Listed in the bio." },
          { name: "Move in and move out cleaning", description: "Listed in the bio, and posted as a way to leave a new home or a move out deep clean ready." },
          { name: "Kitchen and deep cleaning", description: "Kitchen surfaces, cabinet cleaning, and everyday living spaces have been posted." },
          { name: "Window and balcony cleaning", description: "Shown in recent posts, including window tracks and balcony glass." },
          { name: "Gift a cleaning service", description: "A December post invited people to gift a professional clean." },
        ],
      },
      {
        title: "Businesses and events",
        items: [
          { name: "Office and commercial deep cleaning", description: "Posted for offices, commercial spaces and high traffic areas." },
          { name: "Events and parties", description: "Serving events and parties, as listed in the bio." },
        ],
      },
    ],
    footnote: "DM the word CLEAN for a free quote. Mississauga, Oakville, Milton and Burlington.",
  },

  gallery: {
    title: "Recent work",
    items: [
      { src: "/images/post-8.jpg", width: 1088, height: 444, alt: "A Velvet Cleaning Services cleaner working along a balcony window track", caption: "Window and balcony cleaning", href: "https://www.instagram.com/p/DgAdsevKupx/" },
      { src: "/images/post-10.jpg", width: 778, height: 513, alt: "A gloved hand washing a window with Velvet Cleaning Services", caption: "Window cleaning", href: "https://www.instagram.com/p/DfulfqPAM_C/" },
      { src: "/images/post-2.jpg", width: 1080, height: 446, alt: "A kitchen counter being wiped down with a microfibre cloth", caption: "Kitchen cleaning", href: "https://www.instagram.com/p/DgklU9AmKMs/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "velvet_services_",
    embeds: ["https://www.instagram.com/p/DgAdsevKupx/", "https://www.instagram.com/p/DfulfqPAM_C/", "https://www.instagram.com/p/DgklU9AmKMs/"],
  },

  order: {
    label: "How to book",
    title: "Get a free quote",
    intro: "DM the word CLEAN for a free quote, or to enquire or book. Velvet Cleaning Services works in Mississauga, Oakville, Milton and Burlington.",
    headerCtaLabel: "DM CLEAN for a quote",
    dmMessage: "CLEAN\n\nHi Velvet Cleaning Services! I would like a free quote.\nDate:\nMississauga, Oakville, Milton or Burlington:\nResidential, commercial, or move in or move out:",
    links: [
      { label: "Message on Instagram", href: "https://ig.me/m/velvet_services_" },
    ],
    note: "Mississauga, Oakville, Milton and Burlington.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I book?", a: "DM the word CLEAN for a free quote, or to enquire or book, as posted." },
    { q: "Where do you work?", a: "Mississauga, Oakville, Milton and Burlington, as listed in the bio." },
    { q: "What services do you offer?", a: "Residential and commercial cleaning, move in and move out cleaning, kitchen and deep cleaning, window and balcony cleaning, office cleaning, and cleaning for events and parties." },
  ],

  contact: {
    title: "Contact",
    area: "Mississauga, ON",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/velvet_services_/" },
    ],
  },

  seo: {
    title: "Velvet Cleaning Services | Cleaning in Mississauga and nearby",
    description: "Residential, commercial and move in or move out cleaning in Mississauga, Oakville, Milton and Burlington. DM CLEAN for a free quote.",
    keywords: ["Velvet Cleaning Services", "Mississauga cleaning", "move out cleaning Oakville", "commercial cleaning Burlington"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
