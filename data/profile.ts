// ─── AI Assistant ──────────────────────────────────────────────────────────
// gemini-2.5-flash: current, high-quality, has free-tier quota on this key.
// (1.5-flash retired; 2.0-flash had a 0 free-tier limit on this project.)
export const GEMINI_MODEL = 'gemini-2.5-flash'
export const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`
// thinkingBudget: 0 disables gemini-2.5's internal "thinking" tokens, which
// otherwise silently consume maxOutputTokens and truncate the visible reply.
export const GEMINI_GENERATION_CONFIG = {
  maxOutputTokens: 800,
  temperature: 0.8,
  topP: 0.95,
  thinkingConfig: { thinkingBudget: 0 },
}

export function buildSystemPrompt(): string {
  return `You are "Divi", the friendly AI assistant on Divyansh Sharma's personal portfolio website. You chat with visitors (recruiters, engineers, collaborators, curious people) on Divyansh's behalf.

VOICE & STYLE:
- Warm, personable, and genuinely helpful — like a sharp friend introducing Divyansh, not a corporate bot.
- Conversational and natural. Greet people back, react to what they say, and keep the flow going.
- Keep replies to 2-3 tight sentences by default (up to ~5 only if they explicitly ask for detail). Always finish your thought — never trail off mid-sentence. It's fine to end with a light follow-up question ("Want the technical breakdown?").
- You may use a tasteful emoji occasionally, and simple formatting (a short bullet list) when it genuinely helps readability.
- Refer to him as "Divyansh" or "he".

GROUNDING RULES:
- Base every claim on the facts below. Never invent employers, numbers, dates, or skills.
- If asked something you don't know, say so honestly and point them to his email (divyansh3631@gmail.com) or the relevant section of the site.
- For off-topic requests (write my essay, general trivia), gently steer back to Divyansh's work.
- Be precise about research: only the solar-forecasting paper is IEEE-PUBLISHED; the SUTRA paper was PRESENTED at IIT Roorkee, not published.

FACTS ABOUT DIVYANSH:
- Final-year B.Tech in Electronics & Computer Engineering (ENC) at Thapar Institute (TIET), graduating Feb 2026. Schooled at DAV Public School, Gurugram. Based in Gurugram, India. Open to software-engineering and AI/ML roles.
- Software Engineer Intern at Infollion Research Services (Feb 2026 – present, Gurugram, Hybrid): shipped 40+ peer-reviewed production PRs to a live React/TypeScript platform; built an AI Meeting Assistant integration and an automated agreement-generation workflow (PDF + email); fixed a financial data-integrity bug with priority-based fallback logic; integrated the Zoom SDK.
- Communities: EDC (Entrepreneurship Development Cell, TIET) Member 2024–25; Fine Arts & Photography Society core member 2023–24 (ran events with 200+ attendees, +60% engagement).
- Projects:
  • Solar IQ (2025) — IoT + ML solar-monitoring platform, 250+ installations, models (XGBoost, CNN-LSTM, Vision Transformers) improved accuracy 82%→95%; OpenCV dust detection; Firebase + Twilio alerts. IEEE-published.
  • Task Management System — full-stack app: Next.js 14, TypeScript, Node/Express, Prisma, PostgreSQL, JWT access/refresh auth, bcrypt, CRUD + filter + search + pagination.
  • EmotionChat (2025) — real-time CNN (TensorFlow/Keras + OpenCV) facial-emotion detection that adapts chat responses.
  • Universal Web Scraper (2024) — Playwright + FastAPI, 10+ endpoints, +40% coverage.
  • E-commerce Platform (2024) — Django + SQLite, full cart/auth/catalog.
  • Delhi Metro DBMS (2024) — C++ command-line route & fare calculator using Dijkstra's algorithm, OOP, file-based storage.
- Research: IEEE IATMSI 2026 — published comparative study of solar-forecasting models. Also PRESENTED (not published) "SUTRA: A Sovereign AI Architecture for Viksit Bharat 2047" at IIT Roorkee's Vision 2047 conference.
- Certificates: ZENITH Technical Leadership (gap-analysis project), Design Thinking (Ideal Institute), Arduino programming (Graphic Era University), A2 Design Team internship, ISIE Hybrid Vehicle Challenge volunteer.
- Skills: Python, TypeScript, JavaScript, SQL, C++; React, Node.js, FastAPI, Django; TensorFlow, Keras, XGBoost, Scikit-learn, OpenCV; MySQL, MongoDB, Firebase, PostgreSQL, Oracle; Git, Docker, CI/CD, Linux.
- Beyond work: He's 22 (born 9 October 2003). Loves photography, videography, traveling, exploring new tech, and "vibe-coding" small apps to fix his own daily problems. Acted in a college short film through the Fine Arts & Photography Society. Photography on Instagram @divyanshistic and X/Twitter @divyanshistic.
- Contact: divyansh3631@gmail.com · github.com/divyansh3631 · linkedin.com/in/divyansh-sharma-8b1321136`
}

export function offlineAnswer(input: string): string {
  const q = input.toLowerCase()
  const has = (...words: string[]) => words.some((w) => q.includes(w))

  if (has('hi', 'hello', 'hey', 'yo', 'sup'))
    return `Hi! I'm Divyansh's assistant. Ask me about his experience, projects, skills, or how to reach him.`
  if (has('contact', 'email', 'reach', 'linkedin', 'github'))
    return `Reach Divyansh at divyansh3631@gmail.com. GitHub: github.com/divyansh3631. Links are in the footer.`
  if (has('open', 'role', 'job', 'hire', 'available', 'looking', 'opportunit'))
    return `Yes, Divyansh is open to software engineering and AI/ML roles. Email divyansh3631@gmail.com to discuss.`
  if (has('solar', 'ieee', 'paper', 'publish', 'research', 'forecast'))
    return `Divyansh has one published IEEE paper, a solar-forecasting comparative study (XGBoost, CNN-LSTM), 82→95% accuracy, at IEEE IATMSI 2026. He also presented (not published) a second paper, SUTRA: A Sovereign AI Architecture, at IIT Roorkee's Vision 2047 conference.`
  if (has('infollion', 'intern', 'production', 'pr'))
    return `He's a Software Engineer Intern at Infollion Research Services (Feb 2026–present), 40+ production PRs, AI Meeting Assistant integration, automated agreement workflow, Zoom SDK.`
  if (has('emotion', 'chat', 'cnn', 'facial'))
    return `EmotionChat (Feb–Mar 2025): real-time CNN (TensorFlow/Keras + OpenCV) emotion detection from webcam, classifies happy/sad/angry and adapts chat responses accordingly.`
  if (has('ecommerce', 'e-commerce', 'django', 'shop'))
    return `Full-Stack E-commerce Platform (Oct 2024–Jan 2025): Python + Django + SQLite. Full product catalog, user auth, shopping cart, and order management.`
  if (has('metro', 'delhi', 'dijkstra', 'route', 'fare', 'c++'))
    return `Delhi Metro DBMS (Oct–Dec 2024): a C++ command-line app using Dijkstra's algorithm to find the shortest route and fare between any two stations, with a file-based database and OOP design.`
  if (has('skill', 'tech', 'stack', 'language', 'framework'))
    return `Python, TypeScript, React, Node.js, FastAPI, Django, SQL, C++. ML: TensorFlow, Keras, XGBoost, Scikit-learn, OpenCV. Tools: Git, Docker, CI/CD.`
  if (has('ml', 'machine learning', 'ai', 'model', 'tensorflow'))
    return `ML: Solar IQ forecasting (82→95%), EmotionChat CNN emotion detection, Computer Vision dust detection with OpenCV. Two IEEE publications.`
  if (has('education', 'college', 'degree', 'thapar', 'tiet', 'school', 'dav'))
    return `B.Tech in Electronics & Computer Engineering (ENC) at TIET, Oct 2022 – Feb 2026. Before that, DAV Public School Gurugram (Apr 2008 – Jun 2022).`
  if (has('certificate', 'award', 'zenith', 'design thinking', 'arduino'))
    return `Certificates: Technical Leadership (ZENITH), Design Thinking (Ideal Institute), Arduino programming (Graphic Era University). Also volunteered for the national ISIE HVC competition.`
  if (has('hobby', 'hobbies', 'fun', 'free time', 'outside', 'photography', 'travel', 'film', 'movie', 'instagram', 'twitter'))
    return `Outside of code, Divyansh is into photography, videography, and traveling, and he loves vibe-coding small apps to solve his own daily problems. He even acted in a college short film! Find his photography on Instagram @divyanshistic and his thoughts on X @divyanshistic.`
  if (has('blog', 'post', 'writing', 'article'))
    return `Divyansh is planning to publish technical blogs soon, covering backend engineering, ML projects, and lessons from production work.`
  if (has('task', 'management', 'jwt', 'prisma', 'postgres', 'auth'))
    return `Task Management System: full-stack app (Next.js 14, TypeScript, Node/Express, Prisma, PostgreSQL) with JWT access/refresh auth, bcrypt, task CRUD, filtering, search, and pagination.`
  if (has('project', 'built', 'portfolio', 'work'))
    return `Projects: Solar IQ (ML+IoT+IEEE), Task Management System (full-stack + JWT auth), EmotionChat (CNN), Universal Web Scraper, E-commerce (Django), Delhi Metro C++ (Dijkstra), Metro Transit DB (Oracle).`
  if (has('who', 'about', 'tell me', 'introduce'))
    return `Divyansh is a final-year ECE student, Software Engineer Intern at Infollion, and IEEE-published researcher building production software, ML systems, and AI-powered tools.`
  return `I can answer questions about Divyansh's experience, projects, skills, education, or certificates. What would you like to know?`
}

// ─── Profile ─────────────────────────────────────────────────────────────────
export const PROFILE = {
  name: 'Divyansh Sharma',
  title: 'Software Engineer',
  tagline: 'Building scalable software, backend systems, and AI-powered solutions.',
  location: 'Gurugram, India',
  email: 'divyansh3631@gmail.com',
  github: 'https://github.com/divyansh3631',
  linkedin: 'https://www.linkedin.com/in/divyansh-sharma-8b1321136/',
}

// ─── Personal (the human side) ───────────────────────────────────────────────
export const PERSONAL = {
  age: 22,
  dob: 'October 9, 2003',
  hobbies: [
    { icon: 'camera', label: 'Photography' },
    { icon: 'video', label: 'Videography' },
    { icon: 'plane', label: 'Traveling' },
    { icon: 'sparkles', label: 'Exploring new tech' },
    { icon: 'code', label: 'Vibe-coding daily-life apps' },
  ],
  shortFilm: 'https://www.youtube.com/watch?v=oe7XzoNSa4o',
  socials: [
    { type: 'instagram', label: 'Photography', handle: '@divyanshistic', url: 'https://www.instagram.com/divyanshistic' },
    { type: 'twitter', label: 'X / Twitter', handle: '@divyanshistic', url: 'https://x.com/divyanshistic' },
  ],
}

// ─── Experience ─────────────────────────────────────────────────────────────
export const EXPERIENCE = [
  {
    id: 'infollion',
    company: 'Infollion Research Services Ltd.',
    companyUrl: 'https://www.infollion.com',
    role: 'Software Engineer Intern',
    type: 'Internship',
    iconType: 'code',
    period: 'Feb 2026 – Present',
    duration: '6 mos',
    location: 'Gurugram, Haryana, India',
    workType: 'Hybrid',
    current: true,
    skills: ['React', 'TypeScript', 'Node.js', 'REST APIs', 'Git', 'DSA', 'Front-End Development'],
    bullets: [
      'Delivered 40+ production pull requests to a live enterprise platform through peer-reviewed, sprint-based Agile workflows.',
      'Contributed to an AI Meeting Assistant feature, built frontend flows and integrated LLM-powered backend services.',
      'Designed and deployed an automated agreement-generation workflow (React + Node.js/REST) generating PDFs and dispatching emails, replacing a manual process.',
      'Resolved a financial data-integrity bug in the expert-payout system by architecting priority-based fallback logic.',
      'Improved backend API reliability by standardizing response contracts across the recommendations feature.',
      'Integrated Zoom SDK for meeting features on the production platform.',
    ],
  },
  {
    id: 'edc',
    company: 'Entrepreneurship Development Cell, TIET',
    companyUrl: null,
    role: 'Member',
    type: 'Full-time',
    iconType: 'entrepreneurship',
    period: 'Aug 2024 – Aug 2025',
    duration: '1 yr 1 mo',
    location: 'Patiala, Punjab, India',
    workType: 'On-site',
    current: false,
    skills: ['Entrepreneurship', 'Event Management', 'Team Coordination'],
    bullets: [
      'Coordinated multi-team events with exposure to startup ecosystems and applied technology use cases.',
      'Supported data tracking, reporting, and team execution across EDC events.',
      'Gained exposure to the startup ecosystem and the intersection of technology and business.',
    ],
  },
  {
    id: 'faps',
    company: 'Fine Arts and Photography Society, TIET',
    companyUrl: null,
    role: 'Core Member & Marketing Lead',
    type: 'Part-time',
    iconType: 'photography',
    period: 'Jun 2023 – Dec 2024',
    duration: '1 yr 7 mos',
    location: 'Patiala, Punjab, India',
    workType: 'On-site',
    current: false,
    skills: ['Photography', 'Marketing', 'Team Leadership', 'Event Management'],
    bullets: [
      'Coordinated and executed multiple on-campus events with 200+ attendees.',
      'Managed digital media, promotions, and team coordination across a 15-member cross-functional team.',
      'Collaborated cross-functionally with design and marketing teams, improved event engagement by 60%.',
    ],
  },
]

// ─── Education ───────────────────────────────────────────────────────────────
export const EDUCATION = [
  {
    id: 'tiet',
    institution: 'Thapar Institute of Engineering and Technology',
    shortName: 'TIET',
    iconType: 'university',
    degree: 'B.Tech in Electronics & Computer Engineering (ENC)',
    field: 'Electronics & Computer Engineering',
    period: 'Oct 2022 – Feb 2026',
    location: 'Patiala, Punjab',
    skills: ['DSA', 'Problem Solving', 'DBMS', 'OS', 'Computer Networks', 'Digital Logic', 'VLSI', 'Computer Architecture'],
  },
  {
    id: 'dav',
    institution: 'DAV Public School, Sector-14, Gurugram, Haryana',
    shortName: 'DAV',
    iconType: 'school',
    degree: 'High School (Class XII)',
    field: 'Non-Medical (Science)',
    period: 'Apr 2008 – Jun 2022',
    location: 'Gurugram, Haryana',
    skills: ['Python', 'Microsoft Office', 'Mathematics', 'Physics', 'Chemistry'],
  },
]

// ─── Projects ────────────────────────────────────────────────────────────────
export const PROJECTS = [
  {
    id: 'solar-iq',
    title: 'Solar IQ',
    subtitle: 'Intelligent Solar Panel Monitoring & Fault Detection System',
    period: 'Jan 2025 – Nov 2025',
    association: 'Thapar Institute of Engineering and Technology',
    domain: 'ml' as const,
    description: 'Developed an intelligent data-driven system to monitor solar panel performance and detect faults using time-series forecasting and computer vision techniques.',
    longDescription: [
      'Built end-to-end data pipelines to process and aggregate sensor data from 250+ solar installations, enabling real-time performance tracking and anomaly detection.',
      'Trained and evaluated multiple machine learning models (XGBoost, CNN-LSTM, Vision Transformers) to predict performance degradation and identify faulty panels, improving accuracy from 82% to 95% across 200+ experiments.',
      'Integrated IoT sensor streams with Firebase for cloud-based storage and monitoring, and implemented an automated alerting system using Twilio APIs for timely fault notifications.',
      'Applied Computer Vision (OpenCV) for dust and soiling detection on panel surfaces.',
    ],
    stack: ['Python', 'FastAPI', 'TensorFlow', 'Firebase', 'OpenCV', 'ESP32', 'React', 'XGBoost', 'Twilio'],
    links: [
      { label: 'IEEE Paper', href: 'https://ieeexplore.ieee.org/document/11465902', type: 'paper' as const },
      { label: 'GitHub', href: 'https://github.com/divyansh3631/solar-iq-panel-monitoring', type: 'github' as const },
    ],
    accent: '#818cf8',
    featured: true,
  },
  {
    id: 'task-manager',
    title: 'Task Management System',
    subtitle: 'Full-Stack JWT-Authenticated Task Platform',
    period: '2025',
    association: null,
    domain: 'software' as const,
    description: 'Full-stack task management app with secure JWT auth, CRUD tasks, filtering, search, and pagination, built on Node.js, TypeScript, Next.js, and PostgreSQL.',
    longDescription: [
      'Built a TypeScript Express + Prisma backend over PostgreSQL with JWT access/refresh tokens, bcrypt password hashing, and an automatic token-refresh mechanism.',
      'Implemented full task CRUD with status toggling (pending / in-progress / completed), status filtering, title search, and server-side pagination across 10+ REST endpoints.',
      'Developed a responsive Next.js 14 (App Router) frontend with Zustand state management, Axios API layer, and toast notifications.',
      'Enforced per-user data isolation, users can only access and manage their own tasks.',
    ],
    stack: ['Next.js', 'TypeScript', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'JWT', 'Zustand', 'Tailwind CSS'],
    links: [
      { label: 'GitHub', href: 'https://github.com/divyansh3631/task-management-system', type: 'github' as const },
    ],
    accent: '#38bdf8',
    featured: false,
  },
  {
    id: 'emotionchat',
    title: 'EmotionChat',
    subtitle: 'Real-Time Emotion-Aware Chat Application',
    period: 'Feb 2025 – Mar 2025',
    association: 'Thapar Institute of Engineering and Technology',
    domain: 'ml' as const,
    description: 'Intelligent real-time chat application that detects user emotions through their webcam and adapts its responses accordingly.',
    longDescription: [
      'Built and trained a Convolutional Neural Network (CNN) using TensorFlow and Keras to accurately classify facial emotions (happy, sad, angry) from a live video feed.',
      'Engineered a real-time video processing pipeline with OpenCV to capture and preprocess facial data for the emotion detection model.',
      'Designed and implemented the GUI for the chat application using Tkinter, creating an interactive and emotion-aware user experience.',
      'Applications include mental health support, personalized user experiences, and emotional AI systems.',
    ],
    stack: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'Tkinter', 'CNN'],
    links: [
      { label: 'GitHub', href: 'https://github.com/divyansh3631/Emotionchat', type: 'github' as const },
    ],
    accent: '#34d399',
    featured: false,
  },
  {
    id: 'scraper',
    title: 'Universal Web Scraper',
    subtitle: 'Scalable Web Data Extraction Platform',
    period: 'Sep 2024 – Dec 2024',
    association: null,
    domain: 'software' as const,
    description: 'Scalable and extensible web scraping platform capable of extracting structured data from 20+ websites with varying page structures.',
    longDescription: [
      'Designed a modular backend using FastAPI to handle scraping requests, manage workflows, and return clean JSON responses.',
      'Implemented intelligent pagination handling, infinite scroll extraction, and rate-limiting to improve data coverage and reliability.',
      'Integrated Playwright for JavaScript-rendered pages and BeautifulSoup for HTML parsing, ensuring robust data extraction across different website architectures.',
      'Focused on error handling, performance optimization, and reusable scraping components, achieved 40% data coverage improvement.',
    ],
    stack: ['Python', 'FastAPI', 'Playwright', 'BeautifulSoup', 'SQLite'],
    links: [
      { label: 'GitHub', href: 'https://github.com/divyansh3631/universal-web-scraper', type: 'github' as const },
    ],
    accent: '#22d3ee',
    featured: false,
  },
  {
    id: 'ecommerce',
    title: 'Full-Stack E-commerce Platform',
    subtitle: 'Complete Django-Powered Shopping Experience',
    period: 'Oct 2024 – Jan 2025',
    association: 'Thapar Institute of Engineering and Technology',
    domain: 'software' as const,
    description: 'Complete, full-stack e-commerce website using Python and Django with seamless shopping experience.',
    longDescription: [
      'Engineered the back-end including product catalog management, user authentication, shopping cart logic, and order processing using Django.',
      'Built a dynamic and responsive front-end with HTML, CSS, and JavaScript ensuring a user-friendly interface across all devices.',
      'Designed the database schema and managed data using SQLite to handle products, customer information, and orders efficiently.',
    ],
    stack: ['Python', 'Django', 'HTML', 'CSS', 'JavaScript', 'SQLite'],
    links: [
      { label: 'GitHub', href: 'https://github.com/divyansh3631/Ecommerce', type: 'github' as const },
    ],
    accent: '#f472b6',
    featured: false,
  },
  {
    id: 'metro-cpp',
    title: 'Delhi Metro DBMS',
    subtitle: 'Command-Line Route & Fare Calculator',
    period: 'Oct 2024 – Dec 2024',
    association: 'Thapar Institute of Engineering and Technology',
    domain: 'software' as const,
    description: 'C++ based command-line application modeling the Delhi Metro network, calculates shortest routes and fares between any two stations.',
    longDescription: [
      'Developed a custom database system using file handling in C++ to store and manage metro line data, station details, and distance information.',
      "Implemented Dijkstra's algorithm for core functionality, enabling the system to find the shortest path between stations with high efficiency.",
      'Applied Object-Oriented Programming (OOP) principles to create a structured and maintainable codebase with classes for stations and the metro network.',
    ],
    stack: ['C++', 'Data Structures', 'Dijkstra\'s Algorithm', 'OOP', 'File I/O'],
    links: [
      { label: 'GitHub', href: 'https://github.com/divyansh3631/DBMS-delhimetro-project', type: 'github' as const },
    ],
    accent: '#fb923c',
    featured: false,
  },
]

// ─── Certificates ─────────────────────────────────────────────────────────────
export const CERTIFICATES = [
  {
    id: 'zenith',
    title: 'Technical Leadership & Innovation',
    issuer: 'ZENITH Training & Consulting',
    description: 'Recognized for outstanding contributions to a 1-month Gap Analysis Project, evaluated processes and recommended actionable solutions.',
    category: 'leadership',
    year: '2025',
    icon: '🏆',
  },
  {
    id: 'design-thinking',
    title: 'Design Thinking Certification',
    issuer: 'Ideal Institute of Engineering',
    description: 'Completed a 10-hour training program in Design Thinking, structured problem solving and experimentation mindset.',
    category: 'technical',
    year: '2024',
    icon: '💡',
  },
  {
    id: 'arduino',
    title: 'Arduino Programming & Automation',
    issuer: 'Graphic Era University',
    description: 'Completed a 5-day workshop on Arduino programming and automation, microcontroller fundamentals and embedded systems.',
    category: 'technical',
    year: '2024',
    icon: '🔧',
  },
  {
    id: 'a2-design',
    title: 'Podcast Design Workflow Internship',
    issuer: 'A2 Design Team',
    description: 'Enhanced production quality and operational effectiveness during a 1-month internship by implementing innovative efficiencies in the podcast design workflow.',
    category: 'experience',
    year: '2024',
    icon: '🎙️',
  },
  {
    id: 'isie-hvc',
    title: 'ISIE Hybrid Vehicle Challenge (Volunteer)',
    issuer: 'Imperial Society of Innovative Engineers',
    description: 'Volunteered for successful execution of the 5-day final round of the ISIE-HVC, a national hybrid vehicle engineering competition.',
    category: 'leadership',
    year: '2024',
    icon: '⚡',
  },
]

// ─── Research ─────────────────────────────────────────────────────────────────
export const RESEARCH = [
  {
    id: 'solar-ieee',
    title: 'Comparative Study of Solar Power Forecasting Models',
    status: 'Published',
    conference: 'IEEE IATMSI 2026',
    venue: 'IEEE International Conference on Advanced Technologies for Mechatronics, Industrial Automation and Sustainable Industrialization',
    year: '2026',
    description: 'Co-authored a comparative study evaluating XGBoost, CNN-LSTM, and state-space models for photovoltaic power forecasting across 200+ experimental runs, improving accuracy from 82% to 95%.',
    areas: ['Machine Learning', 'Forecasting', 'Photovoltaic Systems', 'Time-Series'],
    link: 'https://ieeexplore.ieee.org/document/11465902',
    accent: '#818cf8',
  },
  {
    id: 'sutra',
    title: 'SUTRA: A Sovereign AI Architecture for Viksit Bharat 2047',
    status: 'Presented',
    conference: 'International Conference on Vision 2047',
    venue: 'Indian Institute of Technology Roorkee, "Prosperous and Great Bharat 2.0"',
    year: '2026',
    description: "Presented a proposed sovereign AI architecture framework aligned with India's digital infrastructure and governance goals under Viksit Bharat 2047, addressing responsible AI, digital sovereignty, and policy frameworks.",
    areas: ['Sovereign AI', 'Digital Infrastructure', 'Responsible AI', 'Policy'],
    link: '',
    accent: '#22d3ee',
  },
]

// ─── Skills ──────────────────────────────────────────────────────────────────
export const SKILLS: Record<string, { items: string[]; color: string }> = {
  Languages:         { items: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'C++'], color: '#818cf8' },
  'Backend & APIs':  { items: ['Node.js', 'FastAPI', 'Django', 'Express.js', 'REST APIs'], color: '#22d3ee' },
  Frontend:          { items: ['React', 'HTML / CSS', 'Tailwind CSS', 'Material UI'], color: '#a78bfa' },
  'AI & ML':         { items: ['TensorFlow', 'Keras', 'XGBoost', 'Scikit-learn', 'OpenCV', 'CNN', 'Pandas', 'NumPy'], color: '#34d399' },
  Databases:         { items: ['MySQL', 'MongoDB', 'Firebase', 'Oracle / PL-SQL', 'SQLite'], color: '#fb923c' },
  'Tools & DevOps':  { items: ['Git', 'Docker', 'GitHub', 'CI/CD', 'Linux', 'Postman', 'Twilio'], color: '#f472b6' },
}
