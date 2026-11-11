export const profile = {
  name: 'Harsh Vardhan Gupta',
  shortName: 'Harsh',
  title: 'Full-Stack Software Engineer',
  tagline:
    'Full-stack engineer with 3+ years building an influencer-marketing SaaS used by brands across India — shipping Elasticsearch search over 1M+ creator profiles, Redis/BullMQ worker pipelines, GenAI features on Gemini & Azure OpenAI, payments, and React dashboards.',
  location: 'Noida, India',
  email: 'harsh872000@gmail.com',
  phone: '+91 7905775453',
  linkedin: 'https://www.linkedin.com/in/harsh-vardhan-g-684701134/',
  github: 'https://github.com/harshvgupta1',
  portfolio: 'https://portfolio-fy9a.onrender.com/',
  resumeUrl: '/resume.pdf',
  about: [
    'Full-stack engineer with 3+ years building an influencer-marketing SaaS used by brands across India. Top code contributor to the company’s core API and brand web app, shipping end to end.',
    'Built the creator discovery engine on Elasticsearch over 1M+ Instagram profiles (keyword + vector/KNN search), AI chat search powered by Gemini on Vertex AI with context caching, and live AI campaign analytics streamed over Redis pub/sub and SSE.',
    'Designed scalable BullMQ/Redis worker pipelines with shared Redis Lua rate limiters, global job locks, and fail-fast retries, alongside an AI persona/KPI agent and MCP server for LLM clients.',
    'Owned billing, Razorpay subscriptions, GST invoicing via Giddh, Zoho CRM sync, TDS handling, and full-stack React/Redux interfaces across creator discovery, analytics, reports, and custom-field CRM.',
  ],
}

export const experience = [
  {
    role: 'Software Engineer',
    company: 'Bridgeness Technologies (Reelax)',
    period: 'Jan 2024 – Present',
    location: 'Noida, India',
    summary: 'Top code contributor to core API & brand web app — Elasticsearch, Redis/BullMQ, GenAI & React/Redux',
    bullets: [
      'Built the creator discovery engine on Elasticsearch over 1M+ Instagram profiles, combining keyword and vector (KNN) retrieval with a weighted relevance and quality scoring model and nightly-precomputed tier percentiles.',
      'Built AI chat search that turns a brand’s plain-English brief into structured search filters using Gemini on Vertex AI, with context caching for the fixed prompt and taxonomy so each turn sends only the new conversation slice.',
      'Designed BullMQ/Redis worker pipelines for competitor-research and brand-insight reports, with a Redis Lua rate limiter shared across workers, global job locks and exponential backoff; fail-fast retries cut invalid-handle jobs from 2–3 minutes to ~15 seconds.',
      'Shipped AI campaign analytics: Gemini classifies comment sentiment and toxicity and tags video creatives by hook, setting and audio, with progress streamed live to the dashboard over Redis pub/sub and SSE; reports export as branded PDFs via Puppeteer.',
      'Built an AI agent that reads a product URL, builds a target-audience persona, and recommends creator tiers and campaign KPIs from benchmark data; built an MCP server that lets LLM clients such as Claude query platform data.',
      'Owned billing and finance integrations: Razorpay subscriptions and upgrades, GST invoicing via Giddh, Zoho CRM sync, TDS handling, and invoice delivery by email and WhatsApp.',
      'Built React/Redux screens for creator discovery, creator profiles, campaign analytics, reports and a custom-field creator CRM; top committer on the brand web app.',
    ],
  },
  {
    role: 'Frontend Developer Intern',
    company: 'Bridgeness Technologies (Reelax)',
    period: 'Jul 2023 – Dec 2023',
    location: 'Noida, India',
    summary: 'Mobile-first React components, Redux & Core Web Vitals optimization',
    bullets: [
      'Built mobile-first React components and brand-discovery dashboards with Redux and REST APIs, and improved Core Web Vitals through rendering fixes found in code reviews.',
    ],
  },
]

export const education = [
  {
    school: 'Lakshmi Narain College of Technology & Science, Bhopal',
    degree: 'B.Tech, Electronics & Communication Engineering',
    period: '2019 – 2023',
    detail: 'CGPA: 8.33 / 10',
  },
]

export const languages = [
  { name: 'English', proficiency: 'Full professional' },
  { name: 'Hindi', proficiency: 'Native' },
]

export const projects = [
  {
    title: 'AI Resume Screener & Job Tracker',
    role: 'Full Stack · Next.js · Gemini API · Cloud Run',
    description:
      'Parses PDF resumes and scores them against a job description with Gemini, returning an ATS match score, missing keywords and suggested rewrites, plus a Kanban board to track applications. Every push to main builds a Docker image in Cloud Build and deploys to Cloud Run with zero downtime; data sits in Cloud SQL with connection pooling and schema migrations.',
    tech: ['Next.js', 'TypeScript', 'Node.js', 'MySQL (Cloud SQL)', 'Gemini API', 'Docker', 'Cloud Run'],
    liveUrl: 'https://github.com/harshvgupta1/ai-resume-backend',
    githubUrl: 'https://github.com/harshvgupta1/ai-resume-backend',
    image: null,
  },
  {
    title: 'Elasticsearch 1M+ Creator Discovery Engine',
    role: 'Search · Vector/KNN · Scoring',
    description:
      'Built Reelax’s creator discovery engine on Elasticsearch over 1M+ Instagram profiles, combining keyword and vector (KNN) retrieval with a weighted relevance and quality scoring model and nightly-precomputed tier percentiles.',
    tech: ['Elasticsearch', 'Vector / KNN', 'Node.js', 'Redis', 'Scoring Model'],
    liveUrl: 'https://brands.getreelax.com',
    image: '/projects/ai-search.png',
  },
  {
    title: 'GenAI Search, Analytics & MCP Server',
    role: 'Vertex AI Gemini · SSE · Puppeteer',
    description:
      'Built plain-English AI chat search with Gemini context caching, live video/comment campaign analytics streamed via Redis pub/sub & SSE (with Puppeteer PDF exports), a URL-to-persona KPI AI agent, and an MCP server for Claude & LLM clients.',
    tech: ['Gemini (Vertex AI)', 'Azure OpenAI', 'Context Caching', 'MCP Server', 'SSE', 'Puppeteer'],
    liveUrl: 'https://brands.getreelax.com',
    image: null,
  },
  {
    title: 'Spotlyt Campaign Platform',
    role: 'Full Stack · Next.js · Node.js',
    description:
      'Architected responsive dashboards and REST APIs covering the end-to-end campaign lifecycle, tier-based pricing, and AI creator matching.',
    tech: ['Next.js', 'Node.js', 'Express', 'TypeScript', 'REST APIs', 'AI Matching'],
    liveUrl: 'https://spotlyt.in/',
    image: '/projects/spotlyt.png',
  },
  {
    title: 'BullMQ/Redis Pipelines & Billing Infrastructure',
    role: 'Workers · Redis Lua · FinTech',
    description:
      'Designed BullMQ/Redis pipelines with shared Redis Lua rate limiters, global locks, and fail-fast retries (cutting invalid-handle jobs from 2–3 mins to ~15s). Owned Razorpay subscriptions, Giddh GST invoicing, Zoho CRM sync, and TDS handling.',
    tech: ['BullMQ', 'Redis Lua', 'Node.js', 'Razorpay', 'Cashfree', 'Giddh', 'Zoho CRM'],
    liveUrl: 'https://brands.getreelax.com',
    image: null,
  },
  {
    title: 'Swiggy Web Clone',
    role: 'React.js · Reverse Proxy · Live API',
    description:
      'Responsive food-ordering app integrating Swiggy’s live public API through a Node/Vite reverse proxy (bypassing CORS), featuring debounced search, diet/rating filters, category carousels, cart steppers, coupons, and live order tracking.',
    tech: ['React.js', 'Vite', 'Node Reverse Proxy', 'Swiggy API', 'Cloudinary CDN', 'Redux'],
    liveUrl: 'https://github.com/harshvgupta1/React',
    githubUrl: 'https://github.com/harshvgupta1/React',
    image: null,
  },
]

export const skills = {
  Languages: ['JavaScript (ES6+)', 'SQL', 'TypeScript (personal projects)'],
  Backend: [
    'Node.js',
    'Express',
    'REST APIs',
    'Server-Sent Events',
    'BullMQ',
    'Puppeteer',
    'JWT auth',
  ],
  'Data & Search': [
    'Elasticsearch (full-text + vector/KNN search)',
    'MySQL',
    'MongoDB',
    'Redis',
  ],
  'AI / LLM': [
    'Gemini on Vertex AI',
    'Azure OpenAI',
    'Embeddings',
    'Structured JSON Output',
    'Context Caching',
    'MCP Servers',
  ],
  Frontend: ['React', 'Redux', 'HTML/CSS', 'Tailwind CSS', 'Next.js (personal projects)'],
  'Cloud & DevOps': ['GCP (Cloud Run, Cloud Build, Compute Engine)', 'Docker', 'CI/CD', 'Git'],
  Integrations: ['Razorpay', 'Cashfree', 'Zoho CRM', 'Giddh', 'Instagram & YouTube APIs'],
}

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]
