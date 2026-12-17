// Case studies and career history.
//
// To add a case study:
//   1. Add an entry to `caseStudies` with `published: true`.
//   2. Create app/pages/work/<slug>.vue from the chapter components in
//      app/components/case (see work/now.vue).
//   3. Put its images in public/work/<slug>/.
// An entry without `published: true` is never linked or listed as a case study.

export interface CaseStudy {
  slug: string
  title: string
  subtitle: string
  deck: string
  role: string
  period: string
  themes: string[]
  /** Image for the work index, in public/work/<slug>/, with its size. */
  cover: { file: string; width: number; height: number }
  /** The ground the case takes when it is announced elsewhere. */
  theme: string
  published: boolean
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'now',
    title: 'NOW',
    subtitle: 'Building a connected sports ecosystem',
    deck: 'Product management, design and implementation by one person: a product that carries a training session from whoever wrote it to the watch that runs it, across seven surfaces, built with AI agents under written rules.',
    role: 'Founder and product lead',
    period: '2024 to present',
    themes: ['Product strategy', 'Product management', 'Design system and brand', 'Multi-platform engineering', 'AI-native product', 'Quality management'],
    cover: { file: 'now-share.webp', width: 1200, height: 630 },
    theme: 'theme-now',
    published: true,
  },
  {
    slug: 'insetiq',
    title: 'insetIQ',
    subtitle: 'A registry you can picture',
    deck: 'Art direction for a World Energy spin-off: a 3D visual language built by hand, a brand written down as guidelines and an application interface, with the execution spread across a mix of AI tools.',
    role: 'Product design and frontend engineering (contract)',
    period: '2025 to 2026',
    themes: ['Art direction', '3D and motion', 'Brand guidelines', 'Product interface', 'Frontend engineering', 'AI-assisted execution'],
    cover: { file: 'site-hero-1200.webp', width: 1200, height: 675 },
    theme: 'theme-iq',
    published: true,
  },
  {
    slug: 'data-sources',
    title: 'Data sources',
    subtitle: 'A canvas you can read',
    deck: 'A redesign for insightsoftware: the canvas where analysts join tables into a data source, the part of the product users criticised most, rebuilt so the model shows its fields, its joins and its keys, and keeps the layout you gave it.',
    role: 'Product design and frontend engineering',
    period: '2026',
    themes: ['Research-led priorities', 'Interaction design', 'Complex data tools', 'Design system', 'Working prototype', 'AI-native product'],
    cover: { file: 'cover.webp', width: 1200, height: 675 },
    theme: 'theme-ds',
    published: true,
  },
  {
    slug: 'kitchen-united',
    title: 'Kitchen United MIX',
    subtitle: 'One bag, many kitchens',
    deck: 'Product design for a food hall where one order holds dishes from several restaurants: a self-service kiosk, four ways to receive an order, and the step from one company’s app to a platform other brands could dress as their own.',
    role: 'Senior UX Designer, through Zaga Labs',
    period: '2021 to 2023',
    themes: ['Product design', 'Self-service kiosk', 'Service flows', 'Loyalty and checkout', 'White-label platform', 'Accessibility'],
    cover: { file: 'cover.webp', width: 1600, height: 900 },
    theme: 'theme-ku',
    published: true,
  },
  {
    slug: 'oi',
    title: 'Oi Fibra',
    subtitle: 'A page for a slow phone',
    deck: 'Research, design and front-end for a dealer of the telecom operator Oi: a landing page made to open fast on small phones and mobile data, and a checkout built on the same system.',
    role: 'Senior Product Designer, at Wing Solutions',
    period: '2020 to 2021',
    themes: ['User research', 'Competitor analysis', 'Web performance', 'Front-end build', 'Design system', 'Testing in production'],
    cover: { file: 'cover.webp', width: 1600, height: 900 },
    theme: 'theme-oi',
    published: true,
  },
  {
    slug: 'gates-ventures',
    title: 'Gates Ventures',
    subtitle: 'A study built to be read',
    deck: 'Front-end for a long scientific study commissioned by Gates Ventures: four page templates, content its editors can change, and access limited to the people it was written for.',
    role: 'Frontend Developer, at Thinklogic',
    period: '2023',
    themes: ['Front-end engineering', 'Nuxt 3 and TypeScript', 'Headless CMS', 'Authentication', 'Responsive build', 'Automated tests'],
    cover: { file: 'cover.webp', width: 1600, height: 900 },
    theme: 'theme-gv',
    published: true,
  },
  {
    slug: 'wing',
    title: 'Wing Solutions',
    subtitle: 'A brand a company wears',
    deck: 'Name, mark and visual system for a software company, and the things that put them to work: a site in two languages, a welcome kit and the templates behind its social posts.',
    role: 'Senior Product Designer',
    period: '2020 to 2021',
    themes: ['Naming', 'Brand identity', 'Visual system', 'Brand applications', 'Social templates', 'Website design and build'],
    cover: { file: 'cover.webp', width: 1600, height: 900 },
    theme: 'theme-wing-ink',
    published: true,
  },
]

export interface Experience {
  period: string
  organisation: string
  title: string
  summary: string
  points?: string[]
}

// Titles are the historical ones. Do not restate them as product-leadership roles.
export const experience: Experience[] = [
  {
    period: '2024 to present',
    organisation: 'NOW',
    title: 'Founder and product lead',
    summary:
      'A connected sports ecosystem: athlete apps on web, iPhone, Apple Watch and Garmin, Android in closed testing, a workspace for trainers, and a bridge for AI assistants.',
    points: [
      'Set the product vision, strategy and scope, and recorded the decisions and their reversals.',
      'Designed the experience, the brand and the design system across seven surfaces.',
      'Organised development around AI coding agents with written limits of autonomy.',
      'Set up a quality programme covering parity, reliability, security, readiness and operations.',
    ],
  },
  {
    period: '2025 to present',
    organisation: 'insightsoftware',
    title: 'Product design and frontend engineering',
    summary: 'Enterprise analytics and reporting products.',
    points: [
      'Led the redesign of the data-source editor, starting from the part users criticised most in research.',
      'Rebuilt the modelling canvas so a model shows its fields, joins and keys, and keeps the layout a person gives it.',
      'Delivered the redesign as a working prototype on the design system being created for the product’s new brand.',
    ],
  },
  {
    period: '2025 to 2026',
    organisation: 'World Energy',
    title: 'Product design and frontend engineering (contract)',
    summary: 'Brand, website and application interface for insetIQ, a World Energy spin-off.',
    points: [
      'Directed the visual identity and a 3D visual language built by hand, and wrote the brand guidelines.',
      'Designed and built the website, with the execution spread across a mix of AI tools under one art direction.',
      'Put the application’s ten lists on one table layer, handed to the product team as a documented kit.',
    ],
  },
  {
    period: '2024 to 2025',
    organisation: 'Halliburton',
    title: 'Product Designer / Frontend Developer',
    summary: 'Software for oil and gas operations.',
    points: [
      'Built a design system to establish a shared design practice across teams.',
      'Designed and prototyped an alarm system for extraction data such as temperature, pressure, flow rate and microseismic events, including how alerts are configured and presented.',
      'Refactored a legacy interface progressively, without interrupting new features or production.',
    ],
  },
  {
    period: '2024',
    organisation: 'Zaga Labs',
    title: 'Product Designer / Frontend Developer',
    summary: 'AI products in health and training.',
    points: [
      'Created a conversational interface for a stress-management platform: brand, research, wireframes and high-fidelity prototypes for mobile and desktop, then the frontend.',
      'Designed the concept for an emergency-medicine training tool built around AI-generated point-of-view video and an AI instructor.',
    ],
  },
  {
    period: 'From 2023',
    organisation: 'Thinklogic',
    title: 'Product Designer / Frontend Developer',
    summary:
      'Websites and applications for clients including Gates Ventures, JND Legal Administration and the State of California.',
    points: ['Built a full website from scratch on Nuxt 3, TypeScript and a headless CMS.'],
  },
  {
    period: 'From 2023',
    organisation: 'Banc of California',
    title: 'Product Designer / Frontend Developer',
    summary: 'Turned complex business requirements into user stories, high-fidelity designs and system documentation, working closely with backend engineers.',
  },
  {
    period: '2021 to 2023',
    organisation: 'Kitchen United, through Zaga Labs',
    title: 'Senior UX Designer',
    summary: 'A SaaS product for food delivery operations.',
    points: [
      'Shaped the product through user research and analysis of customer needs.',
      'Established design processes in line with company strategy and budget.',
      'Redesigned the interface to ADA accessibility standards.',
    ],
  },
  {
    period: '2020 to 2021',
    organisation: 'Wing Solutions',
    title: 'Senior Product Designer',
    summary: 'Digital products and services for clients including the telecom operators TIM and Oi.',
    points: [
      'Raised an e-commerce site from 15 to an average of 98 points on Google Lighthouse.',
      'Created five or more design systems from scratch for different companies.',
      'Set up training and mentoring to build the company’s design team.',
    ],
  },
  {
    period: '2019 to 2020',
    organisation: 'Magrathea Labs',
    title: 'Head of Design',
    summary: 'Built the design function of a software studio.',
    points: [
      'Grew the design team from nothing and led it across simultaneous projects.',
      'Led research, interface design and usability testing on large projects, including for Unimed and RD Station.',
      'Mentored engineering and design students at hackathons held at the Ágora Tech Park innovation hub.',
    ],
  },
  {
    period: '2018 to 2019',
    organisation: 'Beiramar Real Estate',
    title: 'Product Designer / Frontend Developer',
    summary: 'Designed and built a real-estate product in Vue.js that came into use nationwide.',
    points: [
      'Introduced an agile workflow that delivered the product in a couple of months.',
      'Built design-system theming from a remote configuration file, so each client could be set up without a new deployment.',
    ],
  },
  {
    period: '2018',
    organisation: 'SoftExpert',
    title: 'UX Design Researcher',
    summary: 'User research for more than four products.',
    points: [
      'Ran design sprints to unblock delayed projects.',
      'Prototyped and built a chatbot to validate new product features quickly.',
    ],
  },
  {
    period: '2016 to 2018',
    organisation: 'Before IT',
    title: 'UX Designer',
    summary: 'Coordinated the design team and designed digital products and admin systems.',
    points: ['Built more than four design systems for telecom operators including Vivo, Claro and TIM.'],
  },
  {
    period: '2008 to 2016',
    organisation: 'Earlier work',
    title: 'Graphic designer, web designer, photographer, iOS developer, UI/UX designer',
    summary: 'The years in which the design and engineering foundations were laid.',
  },
]

// Never write "degree", "graduated" or "bachelor" about it anywhere on the site.
export const education = 'Software Engineering'

// Companies whose products this work went into as a client of an employer above.
// Every name here also appears in an `experience` entry.
export const clients = [
  'Gates Ventures',
  'the State of California',
  'JND Legal Administration',
  'TIM',
  'Oi',
  'Vivo',
  'Claro',
  'Unimed',
  'RD Station',
]
