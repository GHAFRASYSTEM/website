// The GHAFRA tech team, shown on the About page. Keep in step with the
// mobile app's Engineers screen (mobileapp/assets/data/engineerData.ts).

export interface Developer {
  name: string
  role: string
  image: string
  bio: string
  linkedin?: string
  github?: string
  portfolio?: string
}

export const DEVELOPERS: Developer[] = [
  {
    name: 'Gyamfi Nana Agyemang',
    role: 'CTO & Full-Stack Developer',
    image: '/images/developers/agyemang.jpg',
    bio: "Leads GHAFRA's technology: built the mobile app end-to-end, the backend and APIs, payments and the AI French-learning features.",
    linkedin: 'https://www.linkedin.com/in/gyamfi-nana-agyemang/',
    github: 'https://github.com/AgyemangDev',
    portfolio: 'https://agyemangdev-portfolio.vercel.app/',
  },
  {
    name: 'Derrick Marfo',
    role: 'Software Engineer & AI Specialist',
    image: '/images/developers/derrick.jpg',
    bio: 'Built the admin dashboard and the data flow between it, the database and the mobile app; leads the GHAFRA AI assistant.',
    linkedin: 'https://www.linkedin.com/in/derrick-marfo-7155a4309/',
    github: 'https://github.com/Prostorm11',
  },
  {
    name: 'Alpatson Cobbina Siaw',
    role: 'Full-Stack Developer',
    image: '/images/developers/alpatson.jpg',
    bio: 'Designed the secure sign-in architecture and built the administrative dashboard interface.',
    linkedin: 'https://www.linkedin.com/in/alpatson-cobbina-siaw/',
    github: 'https://github.com/ALpatson',
    portfolio: 'https://alpatsonportfolio.vercel.app/',
  },
  {
    name: 'Anthony Teye-Adjei',
    role: 'Software Developer',
    image: '/images/developers/anthony.jpg',
    bio: "Co-designed and developed GHAFRA's website.",
    linkedin: 'https://www.linkedin.com/in/antonadjei/',
    github: 'https://github.com/tonyadjei',
  },
  {
    name: 'Asante Kelvin Junior',
    role: 'Web Full-Stack Developer',
    image: '/images/developers/kelvin.jpg',
    bio: "Full-stack web developer building GHAFRA's web platform, from the interface to the server.",
  },
  {
    name: 'Dziedzoave Nutifafa Adzo',
    role: 'Web Frontend Developer',
    image: '/images/developers/nutifafa.jpg',
    bio: 'Crafts clean, responsive web interfaces for GHAFRA, including the admin dashboard.',
  },
]
