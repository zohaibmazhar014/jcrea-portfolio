/**
 * Site content and dummy media.
 * Replace any image URL with a local file later, e.g. '/images/hero.jpg'
 */
export const images = {
  hero: '~/assets/images/hero-portrait.png',
  about: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=900&q=80',
  portfolio: [
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80',
    'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1400&q=80',
    'https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=1400&q=80',
    'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=1400&q=80'
  ],
  blog: [
    'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=1200&q=80'
  ],
  avatars: [
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80'
  ]
}

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Service', href: '#services' },
  { label: 'Resume', href: '#experience' },
  { label: 'Project', href: '#portfolio' },
  { label: 'Contact', href: '#contact' }
]

export const services = [
  {
    title: 'UI/UX Design',
    description: 'I design intuitive product flows, wireframes, and high-fidelity interfaces that feel effortless to use.',
    accent: '#7C5CFF',
    image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=640&q=80'
  },
  {
    title: 'Web Design',
    description: 'Modern, conversion-focused websites with a clean visual system, strong hierarchy, and polished details.',
    accent: '#FD853A',
    image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=640&q=80'
  },
  {
    title: 'Landing Page',
    description: 'High-impact landing pages built to tell a clear story, highlight value, and turn visitors into clients.',
    accent: '#3DDC97',
    image: 'https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=640&q=80'
  }
]

export const experience = [
  {
    company: 'Cognizant, Mumbai',
    dates: 'Sep 2016 - July 2020',
    role: 'Experience Designer',
    description: 'Led end-to-end experience design for enterprise products, from research and journey mapping to usable interface systems.'
  },
  {
    company: 'Sugee Pvt limited, Mumbai',
    dates: 'Sep 2020 - July 2023',
    role: 'UI/UX Designer',
    description: 'Designed product interfaces, design systems, and marketing websites with a focus on clarity, consistency, and conversion.'
  },
  {
    company: 'Cinetstudiio',
    dates: 'Sep 2023 - Present',
    role: 'Sr. Experience Designer',
    description: 'Own product design strategy, mentor designers, and ship refined digital experiences across web and mobile platforms.'
  }
]

export const stats = [
  { value: '450+', label: 'Project Completed' },
  { value: '450+', label: 'Happy Clients' }
]

export const portfolioFilters = ['All', 'Landing Page', 'Product Design', 'Animation', 'Branding']

export const projects = [
  {
    title: 'Lirante',
    category: 'Landing Page',
    description: 'A premium brand landing page with cinematic visuals, clear storytelling, and a high-converting layout.',
    image: images.portfolio[0]
  },
  {
    title: 'Nexora Dashboard',
    category: 'Product Design',
    description: 'SaaS analytics dashboard designed for speed, scanability, and a calm visual hierarchy.',
    image: images.portfolio[1]
  },
  {
    title: 'Motion Studio',
    category: 'Animation',
    description: 'A studio website with playful motion, case-study storytelling, and immersive project frames.',
    image: images.portfolio[2]
  },
  {
    title: 'Aurelia Identity',
    category: 'Branding',
    description: 'Brand identity and digital presence for a lifestyle studio, including web and campaign layouts.',
    image: images.portfolio[3]
  }
]

export const testimonials = [
  {
    name: 'Michael Chen',
    role: 'CEO, Northpeak',
    quote: 'Jenny transformed our product experience. The interface is cleaner, the flow is clearer, and our conversion rate improved within weeks.',
    rating: 5,
    avatar: images.avatars[0]
  },
  {
    name: 'Sofia Alvarez',
    role: 'Product Lead, Orbit Labs',
    quote: 'Working with Jenny felt seamless. She understood the business goals and translated them into a design system our team still uses every day.',
    rating: 5,
    avatar: images.avatars[1]
  },
  {
    name: 'Daniel Wright',
    role: 'Founder, Studio Hale',
    quote: 'Rare mix of visual taste and product thinking. Jenny delivered a portfolio-worthy website that also performs commercially.',
    rating: 5,
    avatar: images.avatars[2]
  }
]

export const blogPosts = [
  {
    title: 'How to design a user-friendly product from scratch',
    category: 'UI Design',
    date: '23 Aug 2024',
    readTime: '5 min read',
    image: images.blog[0],
    tone: '#7C5CFF'
  },
  {
    title: 'The role of visual hierarchy in conversion-focused pages',
    category: 'UX Research',
    date: '12 Sep 2024',
    readTime: '4 min read',
    image: images.blog[1],
    tone: '#3DDC97'
  },
  {
    title: 'Building a flexible design system without slowing teams down',
    category: 'Product',
    date: '02 Oct 2024',
    readTime: '6 min read',
    image: images.blog[2],
    tone: '#F5C242'
  }
]

export const marqueeItems = [
  'UI/UX Design',
  'App Design',
  'Dashboard',
  'Wireframe',
  'User Research',
  'Web Design',
  'Landing Page',
  'Prototyping'
]

export const socials = [
  { name: 'dribbble' as const, href: '#' },
  { name: 'instagram' as const, href: '#' },
  { name: 'linkedin' as const, href: '#' }
]

export const footerNav = {
  company: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Portfolio', href: '#portfolio' }
  ],
  contact: {
    phone: '+91 903 456 7890',
    email: 'hello@jenny.design',
    address: 'Mumbai, India'
  }
}
