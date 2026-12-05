// ─────────────────────────────────────────────────────────────
// All personal content lives in this one file.
// Edit anything here — no component changes needed.
// Items marked TODO still need your real links.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Jasir VK',
  firstName: 'Jasir',
  role: 'Software Developer',
  // Roles cycled by the hero typing animation
  rotatingRoles: ['Software Developer', 'React Developer', 'Node.js Developer', 'Full-Stack Developer'],
  tagline: '~2 years building HRMS, ERP and AI platforms across web, API and mobile.',
  location: 'Thrissur, Kerala, India',
  email: 'jasivkmohammed@gmail.com',
  github: 'https://github.com/jasir-vk',
  linkedin: 'https://www.linkedin.com/in/jasirvk',
  resumeUrl: '/Jasir_VK_Software_Developer.pdf', // served from public/; set '' to hide the Download CV buttons
  formspreeId: '', // TODO: sign up free at formspree.io, create a form, paste its ID (e.g. 'abcdwxyz') to enable the contact form
  about: [
    `I'm a full-stack developer who works deep inside
     HRMS platforms — the systems that mark attendance, run payroll and route leave requests through
     approval chains, used by 7+ companies and 1,000+ employees. I also build an AI-first ERP for Indian SMEs and AI agent
     platforms. That work taught me to care about correctness: when your code pays people's
     salaries, "mostly works" is not an option.`,
    `Outside work I like building products end to end — a dating app, a barber shop booking system,
     a credit reminder tool — owning everything from the database schema to the last hover state.`,
  ],
  education: {
    degree: 'BCA — Bachelor of Computer Applications',
    period: '2019 – 2022',
  },
  certifications: [
    { name: 'MERN Stack Development', issuer: 'LearnBuds', period: 'Sep 2024' },
    { name: 'Python Django Internship', issuer: 'One Team Solutions', period: 'Jun 2023' },
  ],
} as const

// Quick-scan credibility strip shown under the hero
export const stats = [
  { value: '~2', label: 'years experience' },
  { value: '1,000+', label: 'employees on our HRMS' },
  { value: '2', label: 'apps published to stores' },
] as const

export const skills = [
  { name: 'JavaScript', icon: 'javascript' },
  { name: 'TypeScript', icon: 'typescript' },
  { name: 'React', icon: 'react' },
  { name: 'Next.js', icon: 'nextjs' },
  { name: 'Vue 3', icon: 'vue' },
  { name: 'React Native (Expo)', icon: 'expo' },
  { name: 'Node.js', icon: 'nodejs' },
  { name: 'NestJS', icon: 'nestjs' },
  { name: 'Express', icon: 'express' },
  { name: 'tRPC', icon: 'trpc' },
  { name: 'GraphQL', icon: 'graphql' },
  { name: 'Python', icon: 'python' },
  { name: 'Tailwind CSS', icon: 'tailwind' },
  { name: 'PostgreSQL', icon: 'postgresql' },
  { name: 'Drizzle ORM', icon: 'drizzle' },
  { name: 'MongoDB', icon: 'mongodb' },
  { name: 'Redis', icon: 'redis' },
  { name: 'Supabase', icon: 'supabase' },
  { name: 'Docker', icon: 'docker' },
  { name: 'Vercel AI SDK', icon: 'vercel' },
  { name: 'Git', icon: 'git' },
] as const

export const experience = [
  {
    title: 'Full-Stack Software Developer',
    org: 'Data Nexus Labs',
    period: 'Mar 2025 — Present',
    summary:
      'Full-stack developer across the RadixHR HRMS (used by 7+ companies and 1,000+ employees), its next-gen rewrite Workly, an AI-first ERP for Indian SMEs and AI agent platforms — web, API, mobile and on-prem.',
    highlights: [
      {
        name: 'RadixHR HRMS',
        detail: 'Attendance, payroll, leave and approval features on NestJS/GraphQL microservices and a Vue 3 frontend — leave accrual & rollover, bulk attendance-log processing, ESS user limits, a shift-assignment rewrite and the AI HR agent UI.',
      },
      {
        name: 'Workly — next-gen HR platform',
        detail: 'Next.js, Hono, tRPC, Drizzle and Inngest; built on-prem deployment support (Docker, S3) for enterprise clients and the Expo ESS mobile app with biometric login, location and push notifications.',
      },
      {
        name: 'Flint — AI ERP for Indian SMEs',
        detail: 'React 19, TanStack Router, tRPC and Drizzle/PostgreSQL; built the B2B store admin, quotations with PDF, returns, POS tools, GST/GSTIN handling and pack pricing.',
      },
      {
        name: 'Flowtrail AI agent platforms',
        detail: 'Migrated auth to Supabase and built a Xero OAuth2 integration, a MongoDB explorer, Razorpay billing with subscription limits and voice-to-text chat.',
      },
    ],
    // Rendered as the animated workflow strip in the Experience section
    workflow: ['Employee request', 'Manager review', 'HR approval', 'Payroll sync'],
  },
  {
    title: 'Self-Directed Learning & Projects',
    org: 'Independent',
    period: 'Jul 2023 — Feb 2025',
    summary: 'Focused on the modern JavaScript stack through hands-on full-stack projects.',
    highlights: [
      {
        name: 'Full-stack JavaScript',
        detail: 'Learned React, Node.js, MongoDB, TypeScript and Next.js by building complete applications.',
      },
      {
        name: 'MERN certification',
        detail: 'Completed the LearnBuds MERN Stack internship and certification.',
      },
    ],
    workflow: [],
  },
  {
    title: 'MERN Stack Developer Intern',
    org: 'LearnBuds',
    period: 'Aug 2024 — Sep 2024',
    summary: '45-day internship building a full-stack MERN application.',
    highlights: [
      {
        name: 'Dating app',
        detail: 'Built a React, Node.js, Express and MongoDB app with ~30 REST endpoints and 7 Mongoose models.',
      },
      {
        name: 'Real-time & auth',
        detail: 'Real-time 1:1 chat over Socket.io, Google OAuth via Passport.js and Cloudinary photo uploads.',
      },
    ],
    workflow: [],
  },
  {
    title: 'Python Django Intern',
    org: 'One Team Solutions, Kochi',
    period: 'Sep 2022 — Jul 2023',
    summary: 'Internship focused on backend web development with Python and Django.',
    highlights: [
      {
        name: 'Django projects',
        detail: 'Built web applications with Python and Django.',
      },
      {
        name: 'Framework fundamentals',
        detail: 'Designed database models, views and templates using the MVT pattern.',
      },
      {
        name: 'Team workflow',
        detail: 'Worked in a team using a Git branching and code-review workflow.',
      },
    ],
    workflow: [],
  },
] as const

export const achievements = [
  {
    icon: 'architecture',
    title: 'Core HRMS Modules',
    detail:
      'Built core modules for an HRMS used by 7+ companies and 1,000+ employees — payroll processing, attendance tracking, and leave and attendance request approval workflows — plus an AI HR assistant using the OpenAI API and Vercel AI SDK.',
  },
  {
    icon: 'google',
    title: 'Google Authentication & Integrations',
    detail:
      'Implemented Google OAuth authentication and integrated Google Meet scheduling and Google Sheets data export into product workflows using Google APIs.',
  },
  {
    icon: 'commerce',
    title: 'AI ERP & B2B Store',
    detail:
      'Building an AI-first ERP for Indian SMEs with a B2B storefront — store admin, quotations with PDF, returns, POS tools and GST/GSTIN compliance — on React 19, tRPC and Drizzle/PostgreSQL.',
  },
  {
    icon: 'mobile',
    title: 'Mobile App Store Releases',
    detail:
      'Published mobile applications to the Google Play Store via Google Play Console and to the Apple App Store for iOS, managing listings, builds and release reviews.',
  },
] as const

export const projects = [
  {
    visual: 'barber',
    // Screenshots for the card cover + gallery popup (first = cover). Empty array falls back to the animation.
    shots: ['/shots/barber/01-dashboard.jpg', '/shots/barber/02-appointments.jpg', '/shots/barber/03-services.jpg', '/shots/barber/04-shop-page.jpg', '/shots/barber/05-my-bookings.jpg', '/shots/barber/06-register-barber.jpg'],
    title: 'BarberBook — Shop Booking',
    description:
      'Barber shop booking platform — customers book through a 4-step wizard, reschedule, leave reviews and watch live queue status in real time; barbers manage services, schedules, appointments and walk-in queues from their own dashboard.',
    tech: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS', 'Playwright'],
    demo: 'https://barber-shop-booking-system-seven.vercel.app',
    // Shared demo accounts shown on the card so visitors can try both roles
    demoLogins: [
      { role: 'Barber', email: 'testbarber@barberbook.test', password: 'TestPass123!' },
      { role: 'Customer', email: 'testcustomer@barberbook.test', password: 'TestPass123!' },
    ],
    link: 'https://github.com/jasir-vk/Barber-Shop-Booking-System',
    // Detailed layer-by-layer stack, shown in the expandable "Full tech stack" on the card
    stack: [
      ['Framework', 'Next.js 16 (App Router)'],
      ['Language', 'TypeScript'],
      ['UI Components', 'shadcn/ui + Radix'],
      ['Styling', 'Tailwind CSS v4'],
      ['State', 'Zustand'],
      ['Database & Auth', 'Supabase (PostgreSQL)'],
      ['Real-time', 'Supabase Realtime'],
      ['Hosting', 'Vercel'],
      ['Forms', 'React Hook Form + Zod'],
      ['Testing', 'Playwright (E2E)'],
    ],
  },
  {
    visual: 'credit',
    shots: ['/shots/credit/01-dashboard.jpg', '/shots/credit/02-loans.jpg', '/shots/credit/03-loan-detail.jpg', '/shots/credit/04-reminder-settings.jpg'],
    private: true,
    title: 'Credit Reminder',
    description:
      'A personal lending tracker for "pay later" dealings — record who took cash or goods from you, attach GPay/bank receipts, set a repayment date, and a daily scheduler automatically reminds them by email, SMS or WhatsApp when payment is due.',
    tech: ['React', 'TypeScript', 'Bun', 'Hono', 'Supabase'],
    stack: [
      ['Frontend', 'React + Vite + Tailwind (shadcn/ui)'],
      ['Data Fetching', 'TanStack Query'],
      ['Backend', 'Bun + Hono (TypeScript)'],
      ['Database & Auth', 'Supabase (PostgreSQL)'],
      ['Reminders', 'Resend (email) + Twilio (SMS/WhatsApp)'],
      ['Scheduling', 'node-cron daily reminder job'],
      ['Receipts', 'Supabase Storage (signed URLs)'],
    ],
  },
  {
    visual: 'shop',
    shots: ['/shots/shop/01-product-list.jpg', '/shots/shop/02-add-product.jpg'],
    title: 'MERN E-Commerce',
    description:
      'Full-stack MERN e-commerce web app with a customer storefront and a separate admin panel built with Material UI for managing products, orders and users.',
    tech: ['React', 'Material UI', 'Express', 'MongoDB', 'JWT'],
    stack: [
      ['Storefront', 'React + React Router'],
      ['Admin Panel', 'React + Material UI'],
      ['Backend', 'Node.js + Express'],
      ['Database', 'MongoDB (Mongoose)'],
      ['Auth', 'JWT'],
      ['File Uploads', 'Multer'],
    ],
    link: 'https://github.com/jasir-vk/MERN-E-Commerce',
  },
  {
    visual: 'dating', // picks the animated scene on the card: dating | barber | credit | shop
    shots: ['/shots/dating/01-cover.jpg', '/shots/dating/02-landing.jpg', '/shots/dating/03-discover.jpg', '/shots/dating/04-profile.jpg', '/shots/dating/05-likes.jpg', '/shots/dating/06-match.jpg', '/shots/dating/07-chat.jpg'],
    title: 'Dating App',
    description:
      'BuddyPair — a MERN dating app with profile discovery, friend requests and matching, real-time chat between matches over Socket.io, Google sign-in and photo uploads to Cloudinary.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.io'],
    stack: [
      ['Frontend', 'React + Bootstrap'],
      ['Real-time Chat', 'Socket.io'],
      ['Backend', 'Node.js + Express'],
      ['Database', 'MongoDB (Mongoose)'],
      ['Auth', 'JWT + Google OAuth (Passport)'],
      ['Media Uploads', 'Cloudinary + Multer'],
    ],
    link: 'https://github.com/jasir-vk/MERN-dating-App',
  },
] as const
