const ASSETS = '/assets/LOGOS';

export const heroSlides = [
  {
    id: 'agc',
    logo: `${ASSETS}/AGC.png`,
    logoAlt: 'Amalgated Holdings logo',
    meta: 'Amalgated Holdings',
    metaIcon: 'FaLayerGroup',
    title: 'AH',
    subtitle: 'A diversified group delivering value through technology, property, and services—built for long-term growth.',
  },
  {
    id: 'al',
    logo: `${ASSETS}/AL CIRCLE BG.png`,
    logoAlt: 'Amalgated Land logo',
    meta: 'Amalgated Land',
    metaIcon: 'FaMountain',
    title: 'AL',
    subtitle: 'Developing communities and land projects with a focus on quality, sustainability, and livable spaces.',
  },
  {
    id: 'agoc',
    logo: `${ASSETS}/AGOC [300] white.png`,
    logoAlt: 'AGOC logo',
    meta: 'Corporate',
    metaIcon: 'FaBuilding',
    title: 'AGOC',
    subtitle: 'Our corporate brand—uniting the group under one vision, one standard, and one commitment to excellence.',
  },
  {
    id: 'lending',
    logo: `${ASSETS}/lending.png`,
    logoAlt: 'Amalgated Lending logo',
    meta: 'Amalgated Lending',
    metaIcon: 'FaHandHoldingUsd',
    title: 'Lending',
    subtitle: 'Accessible financial solutions designed to support individuals and businesses—fast, fair, and reliable.',
  },
  {
    id: 'mchisi',
    logo: `${ASSETS}/MCHISI FINAL.png`,
    logoAlt: 'M.Conpinco Home Improvement Supercenter',
    meta: 'M.Conpinco',
    metaIcon: 'FaStore',
    title: 'MCHISI',
    subtitle: 'Home improvement and hardware essentials—quality materials, trusted service, and dependable supply for every project.',
  },
];

export const brands = [
  { id: 'al', img: `${ASSETS}/AL CIRCLE.png`, label: 'Amalgated Land', meta: 'Property', href: '#' },
  { id: 'awic', img: `${ASSETS}/awic.png`, label: 'AWIC', meta: 'Import', href: '#' },
  { id: 'mconpinco', img: `${ASSETS}/mconpinco sup emboss.png`, label: 'M.Conpinco', meta: 'Home', href: '#' },
  { id: 'agc', img: `${ASSETS}/AGC CIRCLES.png`, label: 'AGC', meta: 'Solutions', href: '#' },
  { id: 'aci', img: `${ASSETS}/aci.png`, label: 'ACI', meta: 'Capital', href: '#' },
  { id: 'careers', icon: 'FaBriefcase', label: 'Careers', meta: 'Join us', href: '#' },
];

export const newsItems = [
  { id: 1, img: `${ASSETS}/AGC CIRCLES.png`, alt: 'AGC TBS', title: 'AGC Solutions launches new service improvements', desc: 'Operational updates and better support across business units.', href: '#' },
  { id: 2, img: `${ASSETS}/AL CIRCLE.png`, alt: 'Amalgated Land', title: 'Amalgated Land expands project updates', desc: 'Progress reports on developments and upcoming site milestones.', href: '#' },
  { id: 3, img: `${ASSETS}/aci.png`, alt: 'Amalgated Capital', title: 'ACI announces new customer-ready offerings', desc: 'Simplified processes and improved availability for clients.', href: '#' },
  { id: 4, img: `${ASSETS}/awic.png`, alt: 'AWIC', title: 'AWIC logistics updates for faster deliveries', desc: 'Enhanced routing and coordination for import operations.', href: '#' },
  { id: 5, img: `${ASSETS}/mconpinco sup emboss.png`, alt: 'M.Conpinco', title: 'M.Conpinco store improvements & new arrivals', desc: 'Better in-store experience and updated product lines.', href: '#' },
];

export const announcements = [
  { id: 1, img: `${ASSETS}/AGC CIRCLES.png`, alt: 'AGC', title: 'AGC System Maintenance Notice', desc: 'Scheduled service window announcement' },
  { id: 2, img: `${ASSETS}/AL CIRCLE.png`, alt: 'Amalgated Land', title: 'Amalgated Land Site Advisory', desc: 'Visit & scheduling updates' },
  { id: 3, img: `${ASSETS}/awic.png`, alt: 'AWIC', title: 'AWIC Operations Bulletin', desc: 'Logistics & shipment reminders' },
  { id: 4, img: `${ASSETS}/aci.png`, alt: 'ACI', title: 'ACI Branch Update', desc: 'Hours & service availability' },
  { id: 5, img: `${ASSETS}/mconpinco sup emboss.png`, alt: 'M.Conpinco', title: 'M.Conpinco Promo Notice', desc: 'Limited-time offers & updates' },
  { id: 6, icon: 'FaBriefcase', title: 'Careers: Now Hiring', desc: 'Open roles across business units' },
];

export const companies = [
  { id: 'al', img: `${ASSETS}/AL CIRCLE.png`, alt: 'Amalgated Land', name: 'Amalgated Land' },
  { id: 'awic', img: `${ASSETS}/awic.png`, alt: 'AWIC', name: 'AWIC' },
  { id: 'aci', img: `${ASSETS}/aci.png`, alt: 'Amalgated Capital, Inc.', name: 'Amalgated Capital, Inc.' },
];

export const navDropdowns = [
  {
    label: 'About AH',
    links: [
      { label: 'Company Profile', href: '#' },
      { label: 'Mission & Vision', href: '#' },
    ],
  },
  {
    label: 'Sub Business Unit',
    links: [
      { label: 'Other', href: '#' },
      { label: 'Quick Links', href: '#' },
    ],
  },
  {
    label: 'Other',
    links: [
      { label: 'Careers', href: '#' },
      { label: 'Contact Us', href: '#' },
    ],
  },
  {
    label: 'Quick Links',
    links: [
      { label: 'E-Services', href: '#' },
      { label: 'Newsletter', href: '#' },
      { label: 'Facebook', href: '#' },
      { label: 'TikTok', href: '#' },
      { label: 'Shopee', href: '#' },
      { label: 'Downloadable Forms', href: '#' },
      { label: 'Company Calendar', href: '#' },
    ],
  },
];

export const footerQuickLinks = [
  { label: 'Company Calendar', href: '#' },
  { label: 'Downloadable Forums', href: '#' },
  { label: 'Newsletter', href: '#' },
];

export const siteConfig = {
  siteName: 'Amalgated Holdings',
  shortName: 'AH',
  logo: `${ASSETS}/AGOC [300] white_emboss.png`,
  phone: '+63 9190675099',
  facebook: 'https://www.facebook.com/amalgatedcorporatemarketing',
  mapUrl: 'https://www.google.com/maps/place/Amalgated+Capital,+Inc.',
  mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4077.9372280183316!2d125.61011187510131!3d7.083899416397305!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x32f96da651e42635%3A0x5bd7a84c2784dcf!2sAmalgated%20Capital%2C%20Inc.!5e1!3m2!1sen!2sph!4v1769671136830!5m2!1sen!2sph',
  mapLat: 7.083899,
  mapLng: 125.610112,
  mapLabel: 'Amalgated Capital, Inc.',
};

// Stats (key numbers) for StatsSection
export const stats = [
  { id: 'years', value: 25, suffix: '+', label: 'Years of Excellence' },
  { id: 'brands', value: 6, suffix: '', label: 'Business Brands' },
  { id: 'partners', value: 500, suffix: '+', label: 'Trusted Partners' },
  { id: 'growth', value: 100, suffix: '%', label: 'Commitment to Growth' },
];

// Testimonials for TestimonialsSection
export const testimonials = [
  {
    id: 1,
    quote: 'AH has been a reliable partner in our growth. Their diversified services and professional approach make them stand out.',
    author: 'Maria Santos',
    role: 'Business Partner',
    company: 'Santos & Co.',
  },
  {
    id: 2,
    quote: 'From property to lending to retail—AH delivers quality across the board. Proud to work with the group.',
    author: 'James Reyes',
    role: 'Director',
    company: 'Reyes Holdings',
  },
  {
    id: 3,
    quote: 'The team at AH understands long-term value. Their vision and execution have made our collaboration seamless.',
    author: 'Ana Cruz',
    role: 'CEO',
    company: 'Cruz Ventures',
  },
];

// Why Choose Us / Features
export const features = [
  {
    id: 'diversified',
    icon: 'FaLayerGroup',
    title: 'Diversified Portfolio',
    description: 'Technology, property, lending, and retail under one trusted group—built for stability and growth.',
  },
  {
    id: 'trust',
    icon: 'FaHandshake',
    title: 'Trusted Partner',
    description: 'Years of excellence and a commitment to integrity in every business relationship.',
  },
  {
    id: 'growth',
    icon: 'FaChartLine',
    title: 'Long-Term Growth',
    description: 'Strategies focused on sustainable value for our partners, clients, and communities.',
  },
  {
    id: 'service',
    icon: 'FaHeadset',
    title: 'Dedicated Support',
    description: 'Responsive teams across our brands ready to support your goals and projects.',
  },
];

// CTA sections (e.g. Careers, Contact)
export const ctaBlocks = [
  {
    id: 'careers',
    title: 'Join Our Team',
    subtitle: 'Explore opportunities across our brands and grow with a diversified group that values talent and dedication.',
    buttonLabel: 'View Careers',
    buttonHref: '#',
    variant: 'primary',
  },
  {
    id: 'contact',
    title: 'Get In Touch',
    subtitle: 'Have questions or want to partner with us? Reach out—we’d love to hear from you.',
    buttonLabel: 'Contact Us',
    buttonHref: '#',
    variant: 'outline',
  },
];

// Partner / accreditation logos (optional)
export const partners = [
  { id: 1, name: 'Partner One', logo: `${ASSETS}/AGC CIRCLES.png` },
  { id: 2, name: 'Partner Two', logo: `${ASSETS}/AL CIRCLE.png` },
  { id: 3, name: 'Partner Three', logo: `${ASSETS}/aci.png` },
];
