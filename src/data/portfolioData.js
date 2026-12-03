const withBase = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export const PROFILE = {
  brand: 'AKSHAY.DEV',
  name: 'Akshay Krishna A',
  eyebrow: 'Available Immediately • Thiruvananthapuram, Kerala (Open to Hybrid / Remote)',
  headline:
    "Hi, I'm Akshay Krishna A. I build software that solves real problems—and lead the teams that ship it.",
  subheadline:
    '2025 B.Tech Computer Science graduate, startup co-founder, and full-stack developer bridging AI, cloud security, and product execution.',
  githubUrl: 'https://github.com/AKSHAYKRISHNA012',
  githubHandle: 'github.com/AKSHAYKRISHNA012',
  linkedinUrl: 'https://www.linkedin.com/in/akshay-krishna-a-749151222',
  linkedinHandle: 'linkedin.com/in/akshay-krishna-a-749151222',
  calendlyUrl: 'https://calendly.com/akshaykrishna-a-2002/meeting',
  email: 'akshaykrishna.a.2002@gmail.com',
  phone: '+91 9495339212',
  location: 'Nedumangad, Thiruvananthapuram, Kerala, India',
  resumePdfPath: withBase('Akshay_Krishna_A_Resume.pdf'),
  resumePdfFilename: 'Akshay_Krishna_A_Resume.pdf',
  web3formsKey: import.meta.env.VITE_WEB3FORMS_KEY || '',
  apiBaseUrl:
    (import.meta.env.VITE_API_URL
      ? import.meta.env.VITE_API_URL.replace(/\/+$/, '')
      : null) ||
    (typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
      ? ''
      : 'https://akshay-portfolio-api.akshaykrishna-a-2002.workers.dev'),
};

export const PROOF_METRICS = [
  {
    value: '2+',
    label: 'Software Engineering Internships',
    accent: 'cyan',
    detail: 'Python full-stack & cryptographic cloud security deliverables at Kompetenzen & Trinity',
  },
  {
    value: 'KSUM',
    label: 'Funded Startup Builder',
    accent: 'amber',
    detail: 'Secured ₹60,000 KSUM startup funding, IDEA FEST winner & Co-Founder at SETORA Pvt Ltd',
  },
  {
    value: '8+',
    label: 'End-to-End AI, Cloud & Mobile Projects',
    accent: 'cyan',
    detail: 'Spanning verifiable cloud erasure, Gemini/LangChain AI, Flutter apps & Selenium QA',
  },
  {
    value: 'Level 7',
    label: 'GTech µLearn Campus Lead',
    accent: 'amber',
    detail: 'Founded campus chapters (GDSC, µLearn) & co-led IEEEXtreme across 80+ Kerala branches',
  },
];

export const CHAPTERS = [
  { id: 'hero', code: '00', title: 'The Hook', navLabel: 'The Story' },
  { id: 'origin', code: '01', title: 'The Origin', navLabel: 'Chapters' },
  { id: 'trenches', code: '02', title: 'The Trenches', navLabel: 'Experience' },
  { id: 'builds', code: '03', title: 'The Builds', navLabel: 'Builds' },
  { id: 'arsenal', code: '04', title: 'The Arsenal', navLabel: 'Arsenal' },
  { id: 'connect', code: '05', title: 'Next Chapter', navLabel: 'Connect' },
];

export const EDUCATION = {
  degree: 'B.Tech in Computer Science and Engineering',
  institution: 'Lourdes Matha College of Science and Technology (LMCST)',
  university: 'APJ Abdul Kalam Technological University',
  cohort: '2021 – 2025 Cohort',
  priorEducation: [
    { level: 'Higher Secondary', school: 'St Thomas Higher Secondary School', years: '2019 – 2021' },
    { level: 'Secondary School (Class 10)', school: 'Lourdes Mount Public School', years: '2019' },
  ],
  highlights: [
    'Balanced core CS fundamentals (OS, DBMS, Algorithms, Cryptography) with multi-chapter campus leadership',
    'Built and pitched KSUM-funded prototypes, global hackathon builds, and verifiable cloud security systems',
  ],
};

export const LEADERSHIP_TIMELINE = [
  {
    id: 'placement',
    role: 'Placement Coordinator & Innovation Mentor (LMCST)',
    organization: 'Lourdes Matha College of Science and Technology',
    badge: 'Jan 2025 – Present • Placement & Mentorship',
    period: 'Jan 2025 – Present (Placement Coord. June 2026 – Present)',
    summary:
      'Managed recruiter relations, student placement drives, interview pipelines, and mentored student builders through ideation, prototyping, and pitching.',
    impact: [
      'Coordinated placement activities including company outreach, student registration, interview scheduling, and recruitment drives',
      'Served as liaison between students, recruiters, and placement team while maintaining recruitment records and documentation',
      'Guided student teams through ideation, user-driven prototyping, feasibility evaluation, and startup pitches',
    ],
    accent: 'cyan',
  },
  {
    id: 'ieee',
    role: 'Chair & Secretary — IEEE Student Branch (LMCST) & IEEE SPS Chapter',
    organization: 'LMCST • IEEE Kerala Section',
    badge: 'IEEEXtreme 18.0 Kerala Co-Lead',
    period: 'Jan 2024 – Apr 2025 (IEEEXtreme Co-Lead: May – Oct 2024)',
    summary:
      'Directed technical talks, coding workshops, hackathons, and membership drives, and served as Kerala Section Co-Lead for IEEEXtreme 18.0 across 80+ student branches.',
    impact: [
      'Mentored and coordinated IEEEXtreme 18.0 activities across 80+ IEEE student branches in Kerala',
      'Organized IEEE Student Branch & SPS Chapter technical talks, coding workshops, and state-level hackathons with industry experts',
    ],
    accent: 'amber',
  },
  {
    id: 'gdsc',
    role: 'Google Developer Student Club (GDSC) Lead',
    organization: 'Google Developer Groups on Campus • LMCST',
    badge: 'Founding Chapter Lead',
    period: 'Oct 2024 – Apr 2025',
    summary:
      'Founded and led the first GDSC chapter at LMCST, organizing hands-on bootcamps, hackathons, and Google cloud/AI developer sessions.',
    impact: [
      'Established the campus chapter from scratch to cultivate a student-focused engineering community',
      'Hosted practical workshops covering Google Cloud, Flutter, and generative AI tooling',
    ],
    accent: 'cyan',
  },
  {
    id: 'iedc',
    role: 'IEDC Finance & Student Lead / Nodal Officer',
    organization: 'Innovation & Entrepreneurship Development Centre • KSUM',
    badge: 'KSUM Ecosystem',
    period: 'Aug 2023 – Apr 2025',
    summary:
      'Spearheaded campus innovation initiatives, managed IEDC budgeting and financial planning, and represented LMCST at Kerala Startup Mission (KSUM) summits.',
    impact: [
      'Managed budgeting and financial planning for IEDC events while coordinating student-industry networking initiatives',
      'Facilitated student ideation sprints and represented LMCST at Kerala Startup Mission summits like Huddle Global & FFS Preincubation',
    ],
    accent: 'amber',
  },
  {
    id: 'mulearn',
    role: 'GTech µLearn, GDSC & TinkerHub Campus Founder/Lead',
    organization: 'GTech µLearn • Google Developer Groups • TinkerHub (LMCST)',
    badge: 'Level 7 • 3 Campus Chapters Started',
    period: 'Aug 2023 – Apr 2025',
    summary:
      'Founded and started the first µLearn, GDG on Campus (GDSC), and TinkerHub chapters at LMCST, earning Level 7 recognition for peer-to-peer technical upskilling.',
    impact: [
      'Started the µLearn LMC chapter, GDG on Campus (GDSC), and TinkerHub Campus community from the ground up',
      'Achieved GTech MuLearner Level 7 recognition across coding, problem-solving, and community leadership',
    ],
    accent: 'cyan',
  },
];

export const EXPERIENCES = [
  {
    id: 'setora',
    role: 'Founder & CEO (Co-Founder & Director)',
    company: 'SETORA Private Limited',
    location: 'Thiruvananthapuram',
    period: '2026 – Present',
    type: 'Startup Founding',
    accent: 'amber',
    tagline: 'Building smart campus technology solutions from ideation to incorporation.',
    bullets: [
      'Building smart campus technology solutions from ideation to incorporation.',
      "Led company incorporation, statutory compliance, product architecture, and ecosystem positioning within Kerala's startup network.",
    ],
    tags: ['Product Architecture', 'Smart Campus Tech', 'Incorporation & Strategy', 'Stakeholder Leadership'],
  },
  {
    id: 'kompetenzen',
    role: 'Python Full Stack Development Intern',
    company: 'Kompetenzen Technologies',
    location: 'Thiruvananthapuram, Kerala',
    period: 'May 2025 – Dec 2025',
    type: 'Full-Stack Engineering',
    accent: 'cyan',
    tagline: 'Shipping dynamic Python/Django/Flask applications, APIs, auth, and test workflows.',
    bullets: [
      'Developed and maintained dynamic web applications using Python, Django/Flask, modern JavaScript frameworks, and relational databases.',
      'Designed and integrated database models, RESTful APIs, and secure authentication mechanisms.',
      'Supported deployment and automated testing processes to deliver scalable, high-performance solutions.',
    ],
    tags: ['Python', 'Django / Flask', 'JavaScript', 'REST APIs', 'Auth & DB Models', 'Testing & Deployment'],
  },
  {
    id: 'trinity',
    role: 'Software Development Intern',
    company: 'Trinity Software Technologies',
    location: 'Trivandrum, Kerala',
    period: 'Aug 2024 – Mar 2025',
    type: 'Software Engineering & Cloud Security',
    accent: 'cyan',
    tagline: 'Engineered Smart Wipe cryptographic cloud data deletion and backend client deliverables.',
    bullets: [
      'Developed a Smart Wipe scheme for cloud computing — an efficient, publicly verifiable data-deletion protocol ensuring secure erasure and compliance.',
      'Designed cryptographic proof mechanisms enabling auditors and stakeholders to verify deletion without compromising confidentiality, alongside backend/UI client modules.',
      'Gained hands-on experience in secure cloud storage, data privacy, and performance-optimized implementation techniques.',
    ],
    tags: ['C# / .NET', 'Cloud Security', 'Cryptographic Proofs', 'SQL', 'Backend & UI Modules'],
  },
];

export const PROJECT_CATEGORIES = ['All', 'AI & ML', 'Full-Stack & Mobile', 'Cloud & Security'];

export const PROJECTS = [
  {
    id: 'farm-direct',
    title: 'Farm Direct',
    subtitle: 'KSUM & CPCRI Supported Startup Project',
    badge: 'KSUM Seed Funded',
    accent: 'amber',
    categories: ['Full-Stack & Mobile'],
    previewImage: withBase('photos/idea-fest-award.jpg'),
    repoUrl: 'https://github.com/AKSHAYKRISHNA012',
    story:
      'Eliminating middlemen by connecting local farmers directly with consumers with real-time inventory, secure orders, and transparent pricing.',
    tech: ['Flutter', 'Firebase', 'Dart'],
    highlight: 'Awarded startup funding from Kerala Startup Mission (KSUM) & supported alongside CPCRI.',
    architectureFlow: [
      { stage: 'Farmer App (Flutter)', detail: 'Harvest listing & live stock updates' },
      { stage: 'Firebase Auth & Rules', detail: 'Role-verified farmer & buyer sessions' },
      { stage: 'Cloud Firestore Sync', detail: 'Real-time pricing & inventory ledger' },
      { stage: 'Direct Consumer Order', detail: 'Transparent farm-to-door fulfillment' },
    ],
    caseStudy: {
      problem:
        'Local farmers lose significant margins to multi-tier intermediaries while consumers pay inflated prices without transparent origin or harvest freshness tracking.',
      solution:
        'Built a scalable cross-platform mobile marketplace enabling direct farmer-to-consumer sales with real-time crop inventory, secure ordering, and Firebase-backed authentication.',
      architecture:
        'Flutter + Dart mobile frontend integrated with Firebase Authentication and Cloud Firestore for real-time inventory synchronization and order tracking.',
      outcome:
        'Promoted fair pricing and transparency with Kerala Startup Mission (KSUM) funding recognition and Central Plantation Crops Research Institute (CPCRI) collaboration.',
    },
  },
  {
    id: 'agri-guru',
    title: 'Agri Guru',
    subtitle: 'Infosys Global Hackathon 2025',
    badge: 'Global Hackathon',
    accent: 'cyan',
    categories: ['AI & ML', 'Full-Stack & Mobile'],
    repoUrl: 'https://github.com/AKSHAYKRISHNA012',
    story:
      'AI-powered intelligent advisory system for farmers providing real-time crop recommendations, weather alerts, and soil health insights.',
    tech: ['React.js', 'Node.js', 'Gemini API'],
    highlight: 'Built for Infosys Global Hackathon 2025 with real-time crop, weather & soil guidance.',
    architectureFlow: [
      { stage: 'Farmer Query UI (React)', detail: 'Soil, crop stage & location inputs' },
      { stage: 'Node.js Orchestrator', detail: 'Context enrichment & weather signals' },
      { stage: 'Gemini API Reasoning', detail: 'Agronomy & pest mitigation synthesis' },
      { stage: 'Actionable Advisory', detail: 'Real-time alerts & crop guidance' },
    ],
    caseStudy: {
      problem:
        'Smallholder farmers struggle to access timely, hyper-local insights combining crop selection, weather warnings, and soil health diagnostics.',
      solution:
        'Created an AI-powered agricultural advisory assistant using the Gemini API to deliver real-time crop recommendations, weather alerts, and soil health insights.',
      architecture:
        'React.js frontend communicating with a Node.js API layer that contextualizes farm parameters and streams structured Gemini API guidance.',
      outcome:
        'Delivered an accessible end-to-end intelligent farmer advisory prototype for the Infosys Global Hackathon 2025.',
    },
  },
  {
    id: 'smart-wipe',
    title: 'Smart Wipe',
    subtitle: 'Cloud Data Security',
    badge: 'Cryptographic Proof',
    accent: 'cyan',
    categories: ['Cloud & Security'],
    repoUrl: 'https://github.com/AKSHAYKRISHNA012',
    story:
      'Publicly verifiable cloud data deletion system using Invertible Bloom Filters so auditors and users can detect malicious cloud behavior and trust data is truly erased.',
    tech: ['C#', '.NET Framework', 'SQL', 'Invertible Bloom Filters'],
    highlight: 'Low-complexity verifiable erasure protocol engineered for large-scale cloud environments.',
    architectureFlow: [
      { stage: 'Client Deletion Request', detail: 'Authenticated data-wipe trigger (.NET)' },
      { stage: 'SQL Block Erasure', detail: 'Target cloud records overwritten/purged' },
      { stage: 'Invertible Bloom Filter', detail: 'Compact cryptographic proof generation' },
      { stage: 'Public Audit Verification', detail: 'Detects tampering without leaking data' },
    ],
    caseStudy: {
      problem:
        'In outsourced cloud storage, users cannot independently confirm whether deleted files were genuinely purged or retained silently by a misbehaving cloud provider.',
      solution:
        'Designed an efficient, scalable, publicly verifiable deletion protocol using Invertible Bloom Filters and cryptographic proofs so stakeholders can verify erasure without exposing confidential data.',
      architecture:
        'Implemented on C# and the .NET Framework with SQL storage integration, encoding outsourced block proofs into Invertible Bloom Filters for low-complexity verification.',
      outcome:
        'Successfully demonstrated at Trinity Software Technologies as a compliance-ready, confidentiality-preserving cloud deletion protocol.',
    },
  },
  {
    id: 'seo-intelligence',
    title: 'SEO Intelligence',
    subtitle: 'AI Search Analyzer',
    badge: 'SEO • GEO • AEO',
    accent: 'amber',
    categories: ['AI & ML'],
    repoUrl: 'https://github.com/AKSHAYKRISHNA012',
    story:
      'Next-generation optimization analyzer auditing websites across traditional SEO, Generative Engine Optimization (GEO), and Answer Engine Optimization (AEO).',
    tech: ['Python', 'AI/LLM APIs', 'Web Analytics'],
    highlight: 'Audits discoverability for both classic search engines and LLM answer engines.',
    architectureFlow: [
      { stage: 'Python Crawler & Parser', detail: 'DOM, schema & semantic extraction' },
      { stage: 'Classic SEO Checks', detail: 'Metadata, links & crawlability score' },
      { stage: 'GEO / AEO LLM Audit', detail: 'Citation readiness & answer clarity' },
      { stage: 'Prioritized Scorecard', detail: 'Actionable remediation roadmap' },
    ],
    caseStudy: {
      problem:
        'Conventional SEO auditors check legacy keyword metrics while missing how AI answer engines and LLMs retrieve, cite, and synthesize page content.',
      solution:
        'Engineered a Python-driven auditing tool evaluating pages across traditional SEO, Answer Engine Optimization (AEO), and Generative Engine Optimization (GEO).',
      architecture:
        'Automated Python crawler and DOM analyzer feeding structural and semantic page signals into LLM evaluation pipelines for actionable remediation scoring.',
      outcome:
        'Equips product and growth teams with clear diagnostics for AI-era search visibility.',
    },
  },
  {
    id: 'dorsal-vein',
    title: 'Dorsal Hand Vein Authentication',
    subtitle: 'Biometric Security',
    badge: 'Contactless CV',
    accent: 'cyan',
    categories: ['AI & ML', 'Cloud & Security'],
    repoUrl: 'https://github.com/AKSHAYKRISHNA012',
    story:
      'Contactless biometric identity verification using subsurface dorsal hand vein patterns resistant to spoofing.',
    tech: ['Python', 'OpenCV', 'Machine Learning'],
    highlight: 'Spoof-resistant vascular biometric pipeline powered by computer vision & ML.',
    architectureFlow: [
      { stage: 'Contactless Capture', detail: 'Dorsal hand ROI segmentation' },
      { stage: 'OpenCV Enhancement', detail: 'CLAHE contrast & noise filtering' },
      { stage: 'Vascular Feature Map', detail: 'Subsurface vein ridge extraction' },
      { stage: 'ML Identity Matcher', detail: 'Spoof-resistant verification decision' },
    ],
    caseStudy: {
      problem:
        'Surface-level biometrics like fingerprints suffer from hygiene issues, epidermal wear, and physical spoofing vulnerabilities.',
      solution:
        'Developed a contactless computer vision authentication pipeline capturing and matching subsurface dorsal hand vein patterns.',
      architecture:
        'Python and OpenCV image enhancement pipeline (ROI segmentation, CLAHE normalization, noise filtering) paired with ML classification models.',
      outcome:
        'Delivered hygienic, spoof-resistant biometric verification for high-assurance access workflows.',
    },
  },
  {
    id: 'ai-pm-assistant',
    title: 'AI Project Management Assistant',
    subtitle: 'Acsia Hackathon 2025 Finalist',
    badge: 'Technopark Finalist',
    accent: 'amber',
    categories: ['AI & ML', 'Full-Stack & Mobile'],
    previewImage: withBase('photos/acsia-hackathon.jpg'),
    repoUrl: 'https://github.com/AKSHAYKRISHNA012',
    story:
      'AI-driven assistant for automotive software teams integrating Jira, GitHub, and MS Teams to auto-generate dashboards, predict risks/delays, and surface real-time resource insights.',
    tech: ['Python', 'FastAPI', 'PyTorch', 'LangChain', 'React.js', 'PostgreSQL', 'Neo4j', 'Docker', 'Kubernetes', 'AWS'],
    highlight: 'Selected as Finalist and pitched live at Technopark (Acsia Hackathon 2025).',
    architectureFlow: [
      { stage: 'Jira + GitHub + Teams', detail: 'Live sprint, commit & chat ingestion' },
      { stage: 'FastAPI + LangChain', detail: 'PyTorch risk prediction & task graph' },
      { stage: 'PostgreSQL + Neo4j', detail: 'Relational metrics & dependency graph' },
      { stage: 'React Ops Dashboard', detail: 'Automated delay alerts & capacity view' },
    ],
    caseStudy: {
      problem:
        'Automotive software teams lose visibility across fragmented Jira tickets, GitHub commits, and MS Teams threads, making sprint risks and resource bottlenecks hard to spot early.',
      solution:
        'Built an AI workflow assistant integrating Jira, GitHub, and MS Teams to automate sprint dashboards, predict delivery delays, and generate actionable resource insights.',
      architecture:
        'FastAPI + LangChain + PyTorch intelligence services backed by PostgreSQL and Neo4j knowledge graphs, containerized with Docker/Kubernetes on AWS and surfaced in React.js.',
      outcome:
        'Selected as a Finalist at Acsia Hackathon 2025 and pitched live at Technopark, Thiruvananthapuram.',
    },
  },
  {
    id: 'automated-testing-suite',
    title: 'Automated Testing for Web App',
    subtitle: 'QA & CI Automation',
    badge: '90% Coverage',
    accent: 'cyan',
    categories: ['Cloud & Security'],
    repoUrl: 'https://github.com/AKSHAYKRISHNA012',
    story:
      'End-to-end automated regression suite validating core web workflows—achieving 90% test coverage and cutting manual QA effort by 60%.',
    tech: ['Selenium', 'Python', 'PyTest', 'Jenkins'],
    highlight: 'Achieved 90% test coverage and reduced manual testing effort by 60%.',
    architectureFlow: [
      { stage: 'Jenkins CI Trigger', detail: 'Automated build & staging deploy hook' },
      { stage: 'PyTest Orchestrator', detail: 'Parameterized fixtures & test suites' },
      { stage: 'Selenium WebDriver', detail: 'Page-Object E2E workflow validation' },
      { stage: 'Coverage & Pass Gate', detail: '90% workflow coverage, -60% manual QA' },
    ],
    caseStudy: {
      problem:
        'Manual regression cycles across rapidly evolving web releases slowed down deployments and left core user journeys vulnerable to regressions.',
      solution:
        'Architected a modular Selenium + PyTest automation suite wired into Jenkins CI pipelines to verify authentication, forms, and critical user flows on every build.',
      architecture:
        'Page-Object-Model Selenium WebDriver tests orchestrated via PyTest fixtures and executed automatically in Jenkins CI jobs.',
      outcome:
        'Reached 90% core workflow test coverage while reducing manual testing effort by 60%.',
    },
  },
  {
    id: 'fake-currency-detection',
    title: 'Fake Currency Detection',
    subtitle: 'Computer Vision & Forensics',
    badge: 'CV Anomaly Detection',
    accent: 'amber',
    categories: ['AI & ML'],
    repoUrl: 'https://github.com/AKSHAYKRISHNA012',
    story:
      'Counterfeit currency detection system using computer vision and machine learning to analyze security features and flag note anomalies.',
    tech: ['Python', 'OpenCV', 'Machine Learning'],
    highlight: 'Automated visual inspection of micro-security features for reliable note authentication.',
    architectureFlow: [
      { stage: 'Note Image Input', detail: 'Perspective alignment & normalization' },
      { stage: 'OpenCV Feature Zones', detail: 'Security thread, watermark & texture' },
      { stage: 'ML Classifier', detail: 'Anomaly scoring across genuine features' },
      { stage: 'Verification Output', detail: 'Authentic vs. counterfeit confidence flag' },
    ],
    caseStudy: {
      problem:
        'Manual inspection of currency security features is error-prone and slow in high-volume cash-handling environments.',
      solution:
        'Built an OpenCV and ML-powered visual forensic pipeline that extracts key security regions from currency note images and classifies authenticity.',
      architecture:
        'Python image preprocessing (alignment, edge/texture extraction, feature descriptors) paired with supervised ML classifiers for anomaly detection.',
      outcome:
        'Demonstrated fast, repeatable counterfeit screening across multi-feature currency checks.',
    },
  },
];

export const GITHUB_FALLBACK_REPOS = [
  {
    name: 'AKSHAYKRISHNA012',
    description: 'Engineering profile, AI/ML builds, cloud security & full-stack prototypes.',
    language: 'Python / React',
    url: 'https://github.com/AKSHAYKRISHNA012',
  },
  {
    name: 'Smart-Wipe-Cloud-Deletion',
    description: 'Verifiable outsourced cloud data deletion using Invertible Bloom Filters (C# / .NET).',
    language: 'C#',
    url: 'https://github.com/AKSHAYKRISHNA012',
  },
  {
    name: 'Agri-Guru-Gemini',
    description: 'AI agricultural advisory system built with React, Node.js, and Gemini API.',
    language: 'JavaScript',
    url: 'https://github.com/AKSHAYKRISHNA012',
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    title: 'Languages',
    accent: 'cyan',
    skills: ['Python', 'Java', 'C', 'C++', 'C#', 'JavaScript (ES6+)', 'Dart', 'SQL'],
  },
  {
    id: 'frontend',
    title: 'Frontend & Mobile',
    accent: 'amber',
    skills: ['React.js', 'Flutter', 'HTML5/CSS3', 'Tailwind CSS', 'Figma (Wireframing & Prototyping)'],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    accent: 'cyan',
    skills: ['Django', 'Flask', 'FastAPI', 'Node.js', 'ASP.NET Core', 'Spring Boot', 'REST APIs'],
  },
  {
    id: 'ai',
    title: 'AI / ML & Computer Vision',
    accent: 'amber',
    skills: [
      'PyTorch',
      'TensorFlow',
      'Keras',
      'LangChain',
      'Gemini API',
      'OpenCV',
      'scikit-learn',
      'Pandas & NumPy',
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud, DevOps & QA',
    accent: 'cyan',
    skills: [
      'AWS (EC2, S3, Lambda, RDS)',
      'Docker',
      'Kubernetes',
      'Jenkins',
      'Git/GitHub',
      'Selenium',
      'PyTest',
      'Postman',
      'Cisco Networking Basics',
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    accent: 'amber',
    skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Neo4j', 'Firebase'],
  },
  {
    id: 'product',
    title: 'Product & Execution',
    accent: 'cyan',
    skills: [
      'Agile Project Management',
      'Technical Coordination',
      'Stakeholder Communication',
      'Rapid Prototyping',
    ],
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Cryptography I',
    issuer: 'Stanford University (Coursera) • Prof. Dan Boneh',
    date: 'June 2022',
  },
  {
    title: 'Networking Basics',
    issuer: 'Cisco Networking Academy',
    date: 'Certified',
  },
  {
    title: 'Data Management and Machine Learning',
    issuer: 'LT EduTech',
    date: 'Nov 2022 – Jun 2023',
  },
  {
    title: 'Project Development Using Java for Beginners',
    issuer: 'Java, JavaScript, HTML',
    date: 'Certified',
  },
];

export const RECOGNITIONS = [
  {
    title: 'Viksit Bharat Young Leaders Dialogue 2025',
    detail:
      'Represented Kerala at Bharat Mandapam, New Delhi, in the presence of Hon’ble PM Shri Narendra Modi on scaling India as a global startup hub.',
    accent: 'amber',
  },
  {
    title: 'KSUM ₹60,000 Startup Funding & IDEA FEST Winner',
    detail:
      'Secured ₹60,000 KSUM startup funding for a visually impaired travel assistant & won KSUM IDEA FEST 2022; K-DISC YIP Preliminary Winner & Mentor.',
    accent: 'cyan',
  },
  {
    title: 'Acsia Hackathon 2025 Finalist & Global Hackathons',
    detail:
      'Finalist pitched live at Technopark; competed in NASA Space Apps 2025, Infosys Global Hackathon 2025, Meta Spark AR & ISRO Space Week.',
    accent: 'amber',
  },
  {
    title: 'Amazon KDP Author',
    detail:
      "Published creator of children's activity books (Would You Rather? Superpowers & Sci-Fi Edition for Kids).",
    accent: 'cyan',
  },
];

export const CONFERENCES_AND_WRITING = [
  {
    type: 'National Summit',
    title: 'Viksit Bharat Young Leaders Dialogue 2025',
    venue: 'Bharat Mandapam, New Delhi',
    detail:
      'Represented Kerala on "How to Become INDIA as Startup Capital of the World" in the presence of Hon’ble PM Shri Narendra Modi.',
    accent: 'amber',
  },
  {
    type: 'Workshop',
    title: 'AIORI-2 (Advanced Internet Operations Research)',
    venue: 'IEEE India Council • NIXI • MeitY • IIFON (July 2025)',
    detail:
      'Regional Faculty Workshop at Mar Baselios College of Engineering & Technology focused on internet infrastructure & operations.',
    accent: 'cyan',
  },
  {
    type: 'Startup Ecosystem',
    title: 'Huddle Global & FFS Preincubation (KSUM)',
    venue: 'Kerala Startup Mission (KSUM)',
    detail:
      'Showcased products, trained in Fail Fast or Succeed (FFS) rapid prototyping, and engaged startup & industry leaders.',
    accent: 'amber',
  },
  {
    type: 'Publication & Aerospace',
    title: 'Amazon KDP Book & ISRO Space Week Report',
    venue: 'Amazon KDP • ISRO World Space Week 2022',
    detail:
      'Published "Would You Rather? Superpowers & Sci-Fi Edition for Kids" and authored "In Orbit: Space Station Design Challenge".',
    accent: 'cyan',
  },
];

export const TARGET_ROLES = [
  'Full-Stack Developer',
  'Python / Backend Engineer',
  'AI/ML Engineer',
  'QA & Automation Engineer',
  'Project Manager / Coordinator',
];

export const FEATURED_VIDEO = {
  id: '2KeBLcsFw_E',
  embedUrl: 'https://www.youtube.com/embed/2KeBLcsFw_E?rel=0',
  watchUrl: 'https://youtu.be/2KeBLcsFw_E?si=yjQyHt65nKvilarS',
  source: 'Asianet News',
  badge: 'Media & Broadcast Feature',
  title: 'Kerala Youth Contingent — Viksit Bharat Young Leaders Dialogue 2025',
  originalTitle:
    '10-ാം ക്ലാസ് വിദ്യാർത്ഥി മുതൽ ഡോക്ടർ വരെ; വികസിത് ഭാരത് ലീഡേഴ്സ് ഡയലോഗിൽ കേരളത്തിൽ നിന്ന് ഇവർ',
  description:
    'Featured in Asianet News coverage highlighting the Kerala youth delegation selected to represent the state at Bharat Mandapam, New Delhi.',
};

export const ORBIT_MILESTONES = [
  {
    id: 'school-10',
    orbitNumber: '01',
    phase: 'Pre-Orbit Foundation',
    period: 'Till Class 10 (2019)',
    title: 'Lourdes Mount Public School',
    subtitle: 'Where discipline & curiosity took root',
    story:
      'Completed schooling up to Class 10 at Lourdes Mount Public School—building early discipline, curiosity for technology, and foundational problem-solving.',
    tags: ['Class 10', 'Lourdes Mount Public School', 'Foundation'],
    accent: 'cyan',
    radiusRatio: 0.28,
    angleDeg: -140,
  },
  {
    id: 'school-12',
    orbitNumber: '02',
    phase: 'Pre-Orbit Prep',
    period: 'Class 11 – 12 (2019 – 2021)',
    title: 'St. Thomas Higher Secondary School',
    subtitle: 'Sharpening analytical & science fundamentals',
    story:
      'Completed Higher Secondary education at St. Thomas Higher Secondary School, sharpening analytical thinking and preparing to enter Computer Science engineering.',
    tags: ['Class 12', 'St. Thomas HSS', 'Computer Science Path'],
    accent: 'cyan',
    radiusRatio: 0.36,
    angleDeg: -95,
  },
  {
    id: 'college-ignition',
    orbitNumber: '03',
    phase: 'Ignition — The Real Orbit Starts',
    period: '2021 • B.Tech CSE Entry',
    title: 'Lourdes Matha College of Science & Technology (LMCST)',
    subtitle: 'Joining B.Tech CS ignited the real orbit',
    story:
      'Joined B.Tech Computer Science and Engineering at LMCST. Stepping onto campus marked the true ignition point—where coding met real-world communities.',
    tags: ['B.Tech CSE', 'LMCST', 'Orbit Ignition'],
    accent: 'amber',
    radiusRatio: 0.44,
    angleDeg: -50,
  },
  {
    id: 'whatsapp-yip',
    orbitNumber: '04',
    phase: 'The Curiosity Spark',
    period: '2021 – 2022',
    title: 'College WhatsApp Group → First YIP Idea',
    subtitle: 'One message sparked everything',
    story:
      'Inside college WhatsApp groups, messages kept pouring in about idea submissions and innovation calls. Out of pure curiosity, submitted a first idea to K-DISC YIP (Young Innovators Programme).',
    tags: ['Curiosity', 'K-DISC YIP', 'First Idea Pitch'],
    accent: 'cyan',
    radiusRatio: 0.52,
    angleDeg: -5,
    photoId: 'idea-fest-award',
  },
  {
    id: 'tvm-to-kottayam',
    orbitNumber: '05',
    phase: 'Liftoff Trajectory',
    period: '2022 • Turning Point',
    title: 'IEDC Summit 2022 @ SJCET (TVM → Kottayam)',
    subtitle: 'The call that launched the real journey',
    story:
      'The IEDC Cell Coordinator called with an invitation to attend IEDC Summit 2022 at SJCET. That journey from Thiruvananthapuram to Kottayam became the liftoff point—and the momentum has never stopped since.',
    tags: ['TVM → Kottayam', 'IEDC Summit 2022', 'SJCET Palai'],
    accent: 'amber',
    radiusRatio: 0.62,
    angleDeg: 38,
    photoId: 'iedc-nodal-meetup',
  },
  {
    id: 'campus-chapters',
    orbitNumber: '06',
    phase: 'Orbital Velocity',
    period: '2022 – 2025',
    title: 'Building the Entire Campus Tech Ecosystem',
    subtitle: 'Founded chapters & led state-wide initiatives',
    story:
      'From that summit forward: served as IEDC Finance Lead & IEDC Student Lead, IEEE Secretary & IEEE Chairman, started the µLearn LMC chapter, started GDG on Campus (GDSC), and started the TinkerHub campus chapter.',
    tags: [
      'IEDC Finance & Student Lead',
      'IEEE Secretary & Chairman',
      'Started µLearn LMC',
      'Started GDG on Campus',
      'Started TinkerHub Campus',
    ],
    accent: 'cyan',
    radiusRatio: 0.72,
    angleDeg: 85,
    photoId: 'permute-award-closeup',
  },
  {
    id: 'graduation-2025',
    orbitNumber: '07',
    phase: 'Orbit Milestone',
    period: '2025 • Time’s Up',
    title: 'B.Tech CSE Graduation (2025 Cohort)',
    subtitle: 'Time’s up as a student—stepping up as a builder & mentor',
    story:
      'Graduated in 2025 with a B.Tech in Computer Science and Engineering—carrying production internships (Trinity & Kompetenzen), KSUM funding, and national recognition at Bharat Mandapam.',
    tags: ['2025 Graduate', 'B.Tech CSE', 'Viksit Bharat 2025'],
    accent: 'amber',
    radiusRatio: 0.80,
    angleDeg: 132,
    photoId: 'viksit-bharat-group',
  },
  {
    id: 'postgrad-setora',
    orbitNumber: '08',
    phase: 'High-Orbit Leadership & Founding',
    period: '2025 – 2026',
    title: 'Mentor, Nodal Officer, Placement Coord. & Founder/CEO of SETORA',
    subtitle: 'Leading at LMCST while founding SETORA Private Limited',
    story:
      'After graduation, returned to give back at the same college as Innovation Mentor, IEDC Nodal Officer, and Placement Coordinator—while founding and leading SETORA Private Limited as Founder & CEO (Co-Founder & Director) building smart campus technology.',
    tags: [
      'Innovation Mentor',
      'IEDC Nodal Officer',
      'Placement Coordinator',
      'Founder & CEO — SETORA Pvt Ltd',
    ],
    accent: 'amber',
    radiusRatio: 0.89,
    angleDeg: 175,
    photoId: 'ponnada-felicitation',
  },
  {
    id: 'escape-velocity',
    orbitNumber: '09',
    phase: 'Escape Velocity — Next Orbit',
    period: 'Now & Beyond',
    title: 'Breaking Out of the Comfort Zone → New Journey',
    subtitle: 'Leaving the familiar orbit to build at larger scale',
    story:
      'The orbit is now accelerating outward—stepping out of the comfort zone to pursue new engineering challenges, high-impact software/AI products, and global-scale teams.',
    tags: ['Out of Comfort Zone', 'New Journey', 'Full-Stack / AI / Product', 'Ready Now'],
    accent: 'cyan',
    radiusRatio: 0.98,
    angleDeg: 215,
    isEscape: true,
    photoId: 'huddle-solo',
  },
];

export const GALLERY_CATEGORIES = [
  'All',
  'Hackathons & Tech',
  'Startups & Huddle',
  'National & Press',
  'Community & Honors',
];

export const GALLERY_PHOTOS = [
  {
    id: 'ai-impact-summit',
    src: withBase('photos/ai-impact-summit.jpg'),
    title: 'IndiaAI — Kerala Regional AI Impact Summit 2026',
    venue: 'MeitY • Digital India • Kerala IT',
    category: 'National & Press',
    caption: 'Attending the Kerala Regional AI Impact Conference 2026 under IndiaAI & Digital India.',
    objectPosition: 'object-top',
  },
  {
    id: 'ust-recognition',
    src: withBase('photos/ust-recognition.jpg'),
    title: 'UST Technopark — Stage Certificate Recognition',
    venue: 'UST Global Campus, Thiruvananthapuram',
    category: 'Hackathons & Tech',
    caption: 'Receiving a Certificate of Appreciation on stage at UST Technopark.',
    objectPosition: 'object-top',
  },
  {
    id: 'tinkerhub-impact-award',
    src: withBase('photos/tinkerhub-impact-award.jpg'),
    title: 'TinkerHub × Samāgata × KSUM — Impact Meet Recognition',
    venue: 'TinkerHub Foundation • KSUM',
    category: 'Community & Honors',
    caption: 'Honored at the TinkerHub & KSUM Women TechMakers Impact Meet.',
    objectPosition: 'object-top',
  },
  {
    id: 'iedc-nodal-meetup',
    src: withBase('photos/iedc-nodal-meetup.jpg'),
    title: 'IEDC Nodal Officer’s Meetup — Kerala Startup Mission',
    venue: 'IEDC Summit 2025 • KSUM',
    category: 'Community & Honors',
    caption: 'With statewide IEDC Nodal Officers and student leads planning campus entrepreneurship initiatives.',
    objectPosition: 'object-center',
  },
  {
    id: 'isro-mahendragiri',
    src: withBase('photos/isro-mahendragiri.jpg'),
    title: 'ISRO Propulsion Complex (IPRC), Mahendragiri',
    venue: 'ISRO IPRC, Mahendragiri',
    category: 'Hackathons & Tech',
    caption: 'Technical immersion visit at ISRO Propulsion Complex alongside PSLV & LVM3 launch vehicle displays.',
    objectPosition: 'object-center',
  },
  {
    id: 'ust-delegation',
    src: withBase('photos/ust-delegation.jpg'),
    title: 'UST Technopark — Campus Industry Connect Cohort',
    venue: 'UST Global Campus, Thiruvananthapuram',
    category: 'Community & Honors',
    caption: 'Coordinating and leading the student engineering delegation at UST Technopark.',
    objectPosition: 'object-center',
  },
  {
    id: 'industrial-port-visit',
    src: withBase('photos/industrial-port-visit.jpg'),
    title: 'Maritime & Port Operations Technical Visit',
    venue: 'Industrial Field Visit',
    category: 'Hackathons & Tech',
    caption: 'On-site engineering and infrastructure tour with safety gear at marine operations dock.',
    objectPosition: 'object-center',
  },
  {
    id: 'huddle-solo',
    src: withBase('photos/huddle-solo.jpg'),
    title: 'Huddle Global 2026 — Founder & Ecosystem Delegate',
    venue: 'Kerala Startup Mission (KSUM)',
    category: 'Startups & Huddle',
    caption: 'Representing SETORA and student-built innovation at Huddle Global 2026.',
    objectPosition: 'object-top',
  },
  {
    id: 'acsia-hackathon',
    src: withBase('photos/acsia-hackathon.jpg'),
    title: 'Acsia Hackathon 2025 — Technopark Finalists',
    venue: 'Acsia Technologies, Technopark',
    category: 'Hackathons & Tech',
    caption: 'Finalist cohort at Acsia Hackathon 2025 where we pitched the AI Project Management Assistant live.',
    objectPosition: 'object-center',
  },
  {
    id: 'permute-award-closeup',
    src: withBase('photos/permute-award-closeup.jpg'),
    title: 'GTech µLearn PERµTE — Stage Award Recognition',
    venue: 'PERµTE Conclave • GTech µLearn',
    category: 'Community & Honors',
    caption: 'Receiving the µLearn recognition plaque on stage alongside ecosystem partners.',
    objectPosition: 'object-top',
  },
  {
    id: 'permute-stage',
    src: withBase('photos/permute-stage.jpg'),
    title: 'PERµTE — Kerala as India’s Skill Capital',
    venue: 'GTech µLearn Flagship Conclave',
    category: 'Community & Honors',
    caption: 'Industry–Academia–Government–Civic Society conclave stage recognition.',
    objectPosition: 'object-center',
  },
  {
    id: 'hackathon-sprint',
    src: withBase('photos/hackathon-sprint.jpg'),
    title: 'Hackathon Engineering Sprint — Live Prototyping',
    venue: 'Hackathon Build Floor',
    category: 'Hackathons & Tech',
    caption: 'Building, debugging, and shipping full-stack & AI prototypes under sprint deadlines.',
    objectPosition: 'object-center',
  },
  {
    id: 'pitch-jury-panel',
    src: withBase('photos/pitch-jury-panel.jpg'),
    title: 'Product Pitch & Technical Review Session',
    venue: 'Technopark / Innovation Review',
    category: 'Hackathons & Tech',
    caption: 'Presenting architecture and product roadmap with team members during evaluation.',
    objectPosition: 'object-top',
  },
  {
    id: 'faya80-group',
    src: withBase('photos/faya80-group.jpg'),
    title: 'FAYA:80 — Technopark Developer Meetup',
    venue: 'FAYA:80, Technopark Trivandrum',
    category: 'Hackathons & Tech',
    caption: 'Tech community meetup at FAYA:80 Technopark connecting with engineers and speakers.',
    objectPosition: 'object-center',
  },
  {
    id: 'faya80-circle',
    src: withBase('photos/faya80-circle.jpg'),
    title: 'FAYA:80 Fireside Circle & Open Tech Discussion',
    venue: 'FAYA:80, Technopark',
    category: 'Hackathons & Tech',
    caption: 'Interactive peer engineering circle discussing architecture, careers, and product craft.',
    objectPosition: 'object-center',
  },
  {
    id: 'devfest-2026',
    src: withBase('photos/devfest-2026.jpg'),
    title: 'DevFest Thiruvananthapuram × Cloud Community Days 2026',
    venue: 'GDG & GDG Cloud Thiruvananthapuram',
    category: 'Community & Honors',
    caption: 'Engaging with Google Developer Groups & Cloud builders across Trivandrum.',
    objectPosition: 'object-center',
  },
  {
    id: 'devfest-auditorium',
    src: withBase('photos/devfest-auditorium.jpg'),
    title: 'DevFest Thiruvananthapuram — Full Auditorium',
    venue: 'GDG Thiruvananthapuram',
    category: 'Community & Honors',
    caption: 'Full-house developer community gathering at DevFest Thiruvananthapuram.',
    objectPosition: 'object-center',
  },
  {
    id: 'idea-fest-award',
    src: withBase('photos/idea-fest-award.jpg'),
    title: 'KSUM IDEA FEST Winner — Stage Felicitation',
    venue: 'Kerala Startup Mission',
    category: 'Startups & Huddle',
    caption: 'Receiving recognition on stage at Kerala Startup Mission IDEA FEST.',
    objectPosition: 'object-center',
  },
  {
    id: 'ponnada-felicitation',
    src: withBase('photos/ponnada-felicitation.jpg'),
    title: 'Placement Officers Meet — Ceremonial Felicitation',
    venue: 'Placement Officers Conclave • LMCST',
    category: 'Community & Honors',
    caption: 'Honored with a ceremonial shawl at the Placement Officers Meet for coordinating campus recruitment & industry relations.',
    objectPosition: 'object-top',
  },
  {
    id: 'viksit-bharat-group',
    src: withBase('photos/viksit-bharat-group.jpg'),
    title: 'Viksit Bharat Young Leaders Dialogue 2025',
    venue: 'New Delhi • National Delegation',
    category: 'National & Press',
    caption: 'With the Kerala delegation at Viksit Bharat Young Leaders Dialogue 2025 in New Delhi.',
    objectPosition: 'object-center',
  },
  {
    id: 'bharat-mandapam-hall',
    src: withBase('photos/bharat-mandapam-hall.jpg'),
    title: 'Bharat Mandapam Auditorium — National Youth Dialogue',
    venue: 'Bharat Mandapam, New Delhi',
    category: 'National & Press',
    caption: 'Inside the plenary hall at Bharat Mandapam representing Kerala on startup leadership.',
    objectPosition: 'object-center',
  },
  {
    id: 'rajbhavan-group',
    src: withBase('photos/rajbhavan-group.jpg'),
    title: 'Kerala Raj Bhavan — State Contingent Send-Off',
    venue: 'Kerala Raj Bhavan, Thiruvananthapuram',
    category: 'National & Press',
    caption: 'Official Kerala delegation portrait with the Hon’ble Governor of Kerala at Raj Bhavan.',
    objectPosition: 'object-center',
  },
  {
    id: 'rajbhavan-governor',
    src: withBase('photos/rajbhavan-governor.jpg'),
    title: 'Hon’ble Governor Addressing Kerala Youth Contingent',
    venue: 'Kerala Raj Bhavan',
    category: 'National & Press',
    caption: 'Address by Hon’ble Governor Rajendra Vishwanath Arlekar ahead of Bharat Mandapam.',
    objectPosition: 'object-center',
  },
  {
    id: 'viksit-press-clipping',
    src: withBase('photos/viksit-press-clipping.jpg'),
    title: 'State Press Coverage — Viksit Bharat Kerala Delegation',
    venue: 'Malayalam Print Media',
    category: 'National & Press',
    caption: 'Newspaper coverage of the 39-member Kerala youth delegation sent off from Raj Bhavan.',
    objectPosition: 'object-center',
  },
  {
    id: 'huddle-balloon',
    src: withBase('photos/huddle-balloon.jpg'),
    title: 'Huddle Global 2026 — Tech Keralam Pavilion',
    venue: 'Kovalam, Thiruvananthapuram',
    category: 'Startups & Huddle',
    caption: 'At the Tech Keralam / KSUM installation during Huddle Global 2026.',
    objectPosition: 'object-center',
  },
  {
    id: 'huddle-trio',
    src: withBase('photos/huddle-trio.jpg'),
    title: 'Founders & Builders Meetup at Huddle Global',
    venue: 'Huddle Global • KSUM',
    category: 'Startups & Huddle',
    caption: 'Connecting with fellow builders and founders at Huddle Global.',
    objectPosition: 'object-top',
  },
  {
    id: 'huddle-discussion',
    src: withBase('photos/huddle-discussion.jpg'),
    title: 'Startup Networking & Product Pitch Conversations',
    venue: 'Huddle Global',
    category: 'Startups & Huddle',
    caption: 'Discussing startup product architecture and ecosystem collaboration.',
    objectPosition: 'object-top',
  },
  {
    id: 'tech-office-meetup',
    src: withBase('photos/tech-office-meetup.jpg'),
    title: 'Industry Engineering & Product Team Meetup',
    venue: 'Technopark Ecosystem',
    category: 'Hackathons & Tech',
    caption: 'Collaborating with software engineering teams and industry mentors.',
    objectPosition: 'object-center',
  },
  {
    id: 'cohort-steps',
    src: withBase('photos/cohort-steps.jpg'),
    title: 'State Tech & Hackathon Builders Cohort',
    venue: 'Kerala Developer Community',
    category: 'Hackathons & Tech',
    caption: 'With fellow student developers, mentors, and hackathon participants.',
    objectPosition: 'object-center',
  },
  {
    id: 'iedc-summit-26',
    src: withBase('photos/iedc-summit-26.jpg'),
    title: 'IEDC Summit 2026 — Campus Innovators Contingent',
    venue: 'Sahrdaya College of Engineering & Technology',
    category: 'Community & Honors',
    caption: 'Leading and representing student innovators at IEDC Summit 26.',
    objectPosition: 'object-center',
  },
  {
    id: 'community-session',
    src: withBase('photos/community-session.jpg'),
    title: 'Developer & Community Technical Session',
    venue: 'Kerala Tech Ecosystem',
    category: 'Community & Honors',
    caption: 'Active participation in hands-on developer workshops and peer sessions.',
    objectPosition: 'object-center',
  },
  {
    id: 'leadership-roundtable',
    src: withBase('photos/leadership-roundtable.jpg'),
    title: 'Placement Officers Meet & Industry Roundtable',
    venue: 'State Placement Officers Conclave',
    category: 'Community & Honors',
    caption: 'Collaborating with institutional placement officers, corporate recruiters, and academic coordinators.',
    objectPosition: 'object-center',
  },
];

export const JOURNEY_STOPS = [
  {
    id: 'trivandrum-campus',
    step: '01',
    city: 'Thiruvananthapuram, Kerala',
    venue: 'LMCST & Kerala Raj Bhavan',
    title: 'Engineering Roots & State Delegation',
    period: '2021 – 2025',
    metric: 'GDSC Lead • IEDC • Placement Coordinator',
    accent: 'cyan',
    photoId: 'rajbhavan-group',
    audioSrc: withBase('audio/trivandrum-campus.wav'),
    mapPoint: { x: 158, y: 446 },
    calloutPos: { x: 84, y: 406 },
    transcript:
      'Stop one: Thiruvananthapuram. At Lourdes Matha College of Science and Technology, Akshay built his engineering foundation—leading GDSC, IEDC, and campus placements before standing at Kerala Raj Bhavan with the state contingent.',
  },
  {
    id: 'mahendragiri-isro',
    step: '02',
    city: 'Mahendragiri, Tamil Nadu',
    venue: 'ISRO Propulsion Complex (IPRC)',
    title: 'Aerospace & Industrial Field Immersion',
    period: 'Technical Field Study',
    metric: 'Mission-Critical Reliability Focus',
    accent: 'amber',
    photoId: 'isro-mahendragiri',
    audioSrc: withBase('audio/mahendragiri-isro.wav'),
    mapPoint: { x: 186, y: 468 },
    calloutPos: { x: 256, y: 472 },
    transcript:
      'Stop two: Mahendragiri and industrial field immersion. Technical visits at the ISRO Propulsion Complex and maritime docks sharpened a systems mindset focused on reliability and precision.',
  },
  {
    id: 'kerala-ieee',
    step: '03',
    city: 'Across Kerala (Central Corridor)',
    venue: 'IEEE Kerala Section • GTech µLearn',
    title: 'Statewide Tech Community Operations',
    period: '2023 – 2025',
    metric: '80+ IEEE Student Branches • Level 7',
    accent: 'cyan',
    photoId: 'permute-award-closeup',
    audioSrc: withBase('audio/kerala-ieee.wav'),
    mapPoint: { x: 146, y: 392 },
    calloutPos: { x: 74, y: 344 },
    transcript:
      'Stop three: Statewide across Kerala. Co-leading IEEEXtreme across more than eighty engineering student branches and scaling GTech MuLearn to Level Seven turned local campus energy into statewide execution.',
  },
  {
    id: 'technopark-acsia',
    step: '04',
    city: 'Technopark, Thiruvananthapuram',
    venue: 'Acsia Hackathon • UST • Kompetenzen & Trinity',
    title: 'Production Python, AI & Cloud Security',
    period: '2024 – 2025',
    metric: '90% PyTest Coverage • Smart Wipe',
    accent: 'amber',
    photoId: 'acsia-hackathon',
    audioSrc: withBase('audio/technopark-acsia.wav'),
    mapPoint: { x: 132, y: 428 },
    calloutPos: { x: 56, y: 448 },
    transcript:
      'Stop four: Technopark Thiruvananthapuram. Reaching the Acsia Hackathon twenty-twenty-five finals with an AI Project Management Assistant, earning stage honors at U.S.T., and engineering Python APIs, Smart Wipe cloud security, and ninety-percent PyTest automation.',
  },
  {
    id: 'kovalam-setora',
    step: '05',
    city: 'Kovalam & Trivandrum, Kerala',
    venue: 'SETORA Pvt Ltd • KSUM Huddle Global',
    title: 'Startup Incorporation & KSUM Grant',
    period: '2022 – Present',
    metric: '₹60,000 KSUM Grant • IDEA FEST Winner',
    accent: 'cyan',
    photoId: 'huddle-solo',
    audioSrc: withBase('audio/kovalam-setora.wav'),
    mapPoint: { x: 172, y: 424 },
    calloutPos: { x: 256, y: 416 },
    transcript:
      'Stop five: SETORA Private Limited and KSUM Huddle Global in Kovalam. Backed by sixty thousand rupees in Kerala Startup Mission grant funding and an IDEA FEST win, Akshay incorporated SETORA to ship real campus technology.',
  },
  {
    id: 'delhi-mandapam',
    step: '06',
    city: 'New Delhi, India',
    venue: 'Bharat Mandapam • Viksit Bharat 2025',
    title: 'National Youth Leadership & Next Chapter',
    period: 'Jan 2025 – Present',
    metric: 'Kerala State Delegate • Bharat Mandapam',
    accent: 'amber',
    photoId: 'bharat-mandapam-hall',
    audioSrc: withBase('audio/delhi-mandapam.wav'),
    mapPoint: { x: 192, y: 128 },
    calloutPos: { x: 276, y: 120 },
    transcript:
      'Final stop: Bharat Mandapam in New Delhi. Representing Kerala at the Viksit Bharat Young Leaders Dialogue twenty-twenty-five—ready to bring full-stack AI engineering and founder ownership to global software teams.',
  },
];
