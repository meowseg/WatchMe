export const BOUTIQUE_CONFIG = {
  brandName: 'WatchMe',
  tagline: 'Premier Watch Shop & Fine Timepieces',
  announcement: 'Discover the latest arrivals in our collection — complimentary insured consultation available in-store and online.',
  contact: {
    storeName: 'WatchMe Flagship Watch Shop',
    addressLine1: '142 Mercer Street, Suite 200',
    addressLine2: 'New York, NY 10012',
    country: 'United States',
    phone: '+1 (212) 555-0194',
    phoneHref: 'tel:+12125550194',
    email: 'concierge@watchme-shop.example',
    emailHref: 'mailto:concierge@watchme-shop.example',
    hours: [
      { days: 'Monday – Friday', time: '10:00 AM – 7:00 PM' },
      { days: 'Saturday', time: '10:00 AM – 6:00 PM' },
      { days: 'Sunday', time: '12:00 PM – 5:00 PM (By Appointment)' },
    ],
  },
  shipping: {
    freeShippingThreshold: 1000,
    standardShippingFee: 25,
    deliveryEstimate: 'Insured courier dispatch within 2–4 business days (configurable).',
    returnSummary: 'Unworn timepieces in original presentation packaging may be returned within the store return window (configurable policy).',
  },
  trustPillars: [
    {
      id: 'authentic',
      title: 'Authentic Timepieces',
      description: 'Every watch in our shop is sourced through verified channels and inspected prior to presentation.',
      icon: 'ShieldCheck',
    },
    {
      id: 'quality',
      title: 'Quality Assurance',
      description: 'Each timepiece undergoes visual, timing, and functional inspection by our watch specialists.',
      icon: 'Award',
    },
    {
      id: 'warranty',
      title: 'Warranty Support',
      description: 'Dedicated after-sales care and straightforward online warranty registration for your peace of mind.',
      icon: 'FileCheck',
    },
    {
      id: 'secure',
      title: 'Secure Shopping',
      description: 'Protected checkout architecture ready for encrypted payment processing and insured delivery.',
      icon: 'Lock',
    },
    {
      id: 'assistance',
      title: 'Personal Assistance',
      description: 'Speak directly with our watch advisors for sizing, movement guidance, and availability inquiries.',
      icon: 'MessageSquare',
    },
    {
      id: 'curated',
      title: 'Carefully Curated',
      description: 'A focused selection of classic, chronograph, automatic, and everyday watches chosen for lasting character.',
      icon: 'Compass',
    },
  ],
};
