export const profile = {
  name: 'Harsh Vardhan Gupta',
  shortName: 'Harsh',
  title: 'Full-Stack Software Engineer',
  tagline:
    'Full-stack engineer with 3 years building a production influencer-marketing SaaS used by brands across India. I deliver features end to end, from Express APIs and BullMQ/Redis workers to React dashboards: Elasticsearch search over 1.3M+ creator profiles, Gemini-powered analytics, report pipelines, billing and creator CRM.',
  location: 'Noida, India',
  email: 'harsh872000@gmail.com',
  phone: '+91 7905775453',
  linkedin: 'https://linkedin.com/in/harsh-vardhan-g-684701134',
  github: 'https://github.com/harshvgupta1',
  portfolio: 'https://portfolio-fy9a.onrender.com/',
  resumeUrl: '/resume.pdf',
  about: [
    'Full-stack engineer with 3 years building a production influencer-marketing SaaS used by brands across India. I deliver features end to end, from Express APIs and BullMQ/Redis workers to React dashboards.',
    'Built creator discovery over 1.3M+ Instagram profiles using Elasticsearch (keyword + vector kNN retrieval, weighted relevance scoring, nightly tier percentiles), alongside Gemini conversational search on Vertex AI with context caching.',
    'Shipped live AI campaign analytics (comment sentiment & toxicity across English, Hindi, Hinglish, plus video creative tagging streamed over Redis pub/sub and SSE), competitor-research BullMQ pipelines with Redis Lua rate limiters, an AI campaign KPI agent, and an MCP server.',
    'Owned Razorpay subscriptions, GST invoicing via Giddh, Zoho CRM sync, My Report, custom-field Creator CRM, and 300+ shipped PRs — plus full-stack personal builds like PrepVoice (real-time WebSocket voice AI interview coach) and AI Resume Screener on GCP Cloud Run.',
  ],
}

export const experience = [
  {
    role: 'Software Engineer',
    company: 'Bridgeness Technologies (Reelax)',
    period: 'Jan 2024 – Present',
    location: 'Noida, India',
    summary: 'Influencer-marketing SaaS · getreelax.com · brands.getreelax.com',
    bullets: [
      {
        title: 'Creator Discovery & AI Search',
        text: "Built discovery over 1.3M+ Instagram profiles with keyword + vector (kNN) retrieval, weighted relevance scoring and nightly-precomputed tier percentiles, plus the React discovery screen and a conversational search where Gemini turns a brand's brief into structured filters, using context caching so each turn sends only new messages.",
        tech: 'Elasticsearch, Azure OpenAI embeddings, Gemini on Vertex AI, Node.js, Express, React, Redux',
      },
      {
        title: 'Creator & Campaign Analytics',
        text: 'Built AI analytics where Gemini classifies comment sentiment and toxicity (English, Hindi, Hinglish) and tags video creatives. Background workers run the jobs and results stream live to the React dashboards, with branded PDF exports.',
        tech: 'Node.js, BullMQ, Redis pub/sub, SSE, Gemini, React, Recharts, Puppeteer',
      },
      {
        title: 'Competitor Research & Brand Insight',
        text: 'Built report pipelines that sync tagged posts per brand handle, with a Redis Lua rate limiter shared across workers, locks and retries with backoff. Built the create and detail screens (one-time and always-on reports, influencer overlap, credits and refresh) and PDF export.',
        tech: 'Node.js, BullMQ, Redis, MySQL, Puppeteer, React, Redux',
      },
      {
        title: 'AI Campaign Agent & MCP Server',
        text: 'Built an agent that reads a product URL, builds a target-audience persona and recommends creator tiers and campaign KPIs in the campaign-creation flow, and an MCP server that lets LLM clients such as Claude query platform data.',
        tech: 'Node.js, Express, Gemini, Azure OpenAI, SSE, MCP SDK, React',
      },
      {
        title: 'Billing & Credits',
        text: 'Built Razorpay subscriptions and upgrades, GST invoicing through Giddh, Zoho CRM sync and credit deduction, with the purchase, checkout and transaction-history screens.',
        tech: 'Node.js, Razorpay, Giddh, Zoho CRM, MySQL, React, Redux',
      },
      {
        title: 'My Report & Creator CRM',
        text: 'Built My Report, a multi-step flow to add links, validate, review, enter commercials and export, and the My Creator CRM (custom fields, saved filters, background sync), plus CPN creator scoring.',
        tech: 'Node.js, MySQL, MongoDB, BullMQ, React, Redux',
      },
      {
        title: 'Campaign Management',
        text: 'Contributed shortlists, invites, bids, contracts and marketplace/in-house campaigns across the API and web app.',
        tech: 'Node.js, Express, MySQL, React, Redux',
      },
      {
        title: 'Testing, QA & Delivery',
        text: 'Wrote repeatable test scripts for discovery relevance, AI chat and PDF flows, a Jest unit test for discovery filters, and QA test plans for the competitor-research features. Tested features manually on dev before release and shipped 300+ pull requests through a dev, pre-deployment and prod branch flow.',
        tech: 'Node.js test scripts, Jest, manual and API testing, Git/GitHub',
      },
    ],
  },
  {
    role: 'Frontend Developer Intern',
    company: 'Bridgeness Technologies (Reelax)',
    period: 'Jul 2023 – Dec 2023',
    location: 'Noida, India',
    summary: 'Mobile-first React/Redux components & brand-discovery dashboards',
    bullets: [
      {
        title: 'Frontend Engineering',
        text: 'Built mobile-first React/Redux components and brand-discovery dashboards integrated with REST APIs, and improved rendering performance.',
        tech: 'React, Redux, REST APIs, HTML/CSS',
      },
    ],
  },
]

export const education = [
  {
    school: 'Lakshmi Narain College of Technology & Science, Bhopal',
    degree: 'B.Tech, Electronics & Communication Engineering',
    period: '2019 – 2023',
    detail: 'CGPA 8.33/10',
  },
]

export const languages = []

export const projects = [
  {
    title: 'PrepVoice — Real-Time Voice AI Interview & Speech Coach',
    role: 'Full-Stack · Next.js 16 · WebSockets · Voice AI',
    description:
      'Built a voice interview studio with a custom Canvas RMS waveform visualizer, live continuous transcription, WebSocket pacing (WPM) and response-latency telemetry, barge-in interruption handling, and inline filler-word highlighting. Includes an automated STAR evaluation engine with contextual follow-ups, stronger answer rewrites, trend analytics, and print-ready PDF scorecards saved in Cloud SQL.',
    tech: ['Next.js 16', 'TypeScript', 'WebSockets (ws)', 'Web Audio API', 'HTML5 Canvas', 'Speech API', 'Node.js', 'MySQL'],
    links: [
      { label: 'Frontend', url: 'https://github.com/harshvgupta1/prepvoice-frontend' },
      { label: 'Backend', url: 'https://github.com/harshvgupta1/ai-resume-backend' },
    ],
    image: null,
  },
  {
    title: 'AI Resume Screener & Job Tracker',
    role: 'Full-Stack · Next.js · Gemini API · Cloud Run',
    description:
      'Built an ATS matcher that parses PDF resumes against job descriptions to return match scores, missing keywords, bullet rewrites, and cover letters, with a Kanban application tracker and tier-based monthly free/Pro usage quotas. Runs alongside PrepVoice on one Cloud Run Express/WebSocket server sharing Cloud SQL, with Google SSO, Razorpay HMAC-SHA256 checkout, and Docker CI/CD.',
    tech: ['Next.js', 'TypeScript', 'Node.js', 'Express', 'MySQL', 'Google OAuth 2.0', 'Razorpay', 'Docker', 'GCP Cloud Run'],
    links: [
      { label: 'Frontend', url: 'https://github.com/harshvgupta1/ai-resume-frontend' },
      { label: 'Backend', url: 'https://github.com/harshvgupta1/ai-resume-backend' },
    ],
    image: null,
  },
  {
    title: 'Creator Discovery & AI Search (1.3M+ Profiles)',
    role: 'Elasticsearch · Vector/kNN · Vertex AI',
    description:
      'Built discovery over 1.3M+ Instagram profiles combining keyword + vector (kNN) retrieval, weighted relevance scoring, and nightly-precomputed tier percentiles, plus the React/Redux screen and Gemini conversational search using context caching.',
    tech: ['Elasticsearch', 'Azure OpenAI Embeddings', 'Gemini (Vertex AI)', 'Node.js', 'Express', 'React', 'Redux'],
    liveUrl: 'https://brands.getreelax.com',
    image: '/projects/ai-search.png',
  },
  {
    title: 'AI Campaign Analytics, Agent & MCP Server',
    role: 'GenAI · BullMQ · SSE · MCP SDK',
    description:
      'Shipped Gemini comment sentiment/toxicity classification (English, Hindi, Hinglish) and video creative tagging streamed live via Redis pub/sub & SSE with Puppeteer PDF exports, an AI persona/KPI recommendation agent, and an MCP server for Claude.',
    tech: ['Node.js', 'BullMQ', 'Redis pub/sub', 'SSE', 'Gemini', 'MCP SDK', 'Recharts', 'Puppeteer'],
    liveUrl: 'https://brands.getreelax.com',
    image: null,
  },
  {
    title: 'Competitor Research, Creator CRM & Billing',
    role: 'Pipelines · Redis Lua · FinTech',
    description:
      'Built BullMQ/Redis tagged-post pipelines with shared Redis Lua rate limiters, locks, and backoff retries, plus My Report, custom-field My Creator CRM with CPN scoring, Razorpay subscriptions, Giddh GST invoicing, and Zoho CRM sync.',
    tech: ['Node.js', 'BullMQ', 'Redis Lua', 'MySQL', 'MongoDB', 'Razorpay', 'Giddh', 'Zoho CRM'],
    liveUrl: 'https://brands.getreelax.com',
    image: null,
  },
  {
    title: 'Spotlyt Campaign Platform',
    role: 'Full-Stack · Next.js · Node.js',
    description:
      'Architected responsive dashboards and REST APIs covering the end-to-end campaign lifecycle, tier-based pricing, and AI creator matching.',
    tech: ['Next.js', 'Node.js', 'Express', 'TypeScript', 'REST APIs', 'AI Matching'],
    liveUrl: 'https://spotlyt.in/',
    image: '/projects/spotlyt.png',
  },
]

export const skills = {
  'Languages & Frontend': [
    'JavaScript (ES6+)',
    'TypeScript',
    'SQL',
    'React',
    'Redux',
    'Next.js',
    'Recharts',
    'Tailwind CSS',
    'HTML5 / CSS3',
  ],
  'Backend & Real-Time': [
    'Node.js',
    'Express',
    'REST APIs',
    'WebSockets (ws)',
    'Server-Sent Events',
    'BullMQ',
    'Puppeteer',
    'JWT',
  ],
  'Data & Search': [
    'Elasticsearch (keyword + kNN vector search)',
    'PostgreSQL',
    'MySQL',
    'MongoDB',
    'Redis',
  ],
  'AI & LLM': [
    'Gemini on Vertex AI',
    'Azure OpenAI',
    'Embeddings',
    'Structured JSON Output',
    'Context Caching',
    'MCP Servers',
  ],
  'Cloud & Integrations': [
    'GCP (Cloud Run, Cloud Build, Cloud SQL, Compute Engine)',
    'Docker',
    'CI/CD',
    'Git',
    'Razorpay',
    'Zoho CRM',
    'Giddh',
  ],
  'Testing & Delivery': [
    'Jest',
    'Node.js Test Scripts',
    'Manual & API Testing',
    'Git / GitHub (300+ PRs)',
  ],
}

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]
