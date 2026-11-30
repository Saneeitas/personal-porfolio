/**
 * Single source of truth for the portfolio's content.
 * Edit this file to update your profile, experience and projects.
 */

export const site = {
  url: "https://saneeitas.com",
  name: "Muhammad Sani Ibrahim",
  shortName: "Muhammad",
  handle: "sanee-itas",
  title: "CTO & Software Engineer",
  tagline: "Building secure, scalable systems.",
  focus: ["Cloud Security", "DevSecOps", "AI Security"],
  location: "Kano, Nigeria",
  timezone: "Africa/Lagos",
  email: "saneeitas@gmail.com",
  /** WhatsApp number in international format, digits only (+234 703 341 5593). Used by the contact form. */
  whatsapp: "2347033415593",
  avatar: "/images/headshot.jpeg",
  /** Drop a PDF at public/resume.pdf and the "Download résumé" buttons appear automatically. */
  resume: "/resume.pdf",
  description:
    "Muhammad Sani Ibrahim is Co-Founder & CTO at YARE and a DevSecOps Engineer at Techsion, building secure, scalable systems across software, cloud and AI, with a focus on cloud security, DevSecOps and AI security.",
  // Set `available` to false to hide the "open to" badge on the home page.
  availability: {
    available: true,
    label: "Open to DevSecOps & cloud security opportunities",
  },
};

export const socials = [
  { name: "GitHub", href: "https://github.com/saneeitas" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/msibrahim/" },
  { name: "Newsletter", href: "https://www.linkedin.com/newsletters/7316211411997650946/" },
];

export const newsletter = {
  name: "Code Currents",
  cadence: "Published weekly on LinkedIn",
  /** LinkedIn newsletter page (all editions). */
  href: "https://www.linkedin.com/newsletters/7316211411997650946/",
  /** One-click LinkedIn subscribe link. */
  subscribe: "https://www.linkedin.com/build-relation/newsletter-follow?entityUrn=7316211411997650946",
  description: "Software, cloud, security and AI insights, tools, tips and trends, curated by a developer for developers.",
};

/** Shown in the terminal card in the home-page hero. */
export const terminal = [
  { cmd: "whoami", out: ["muhammad-sani-ibrahim  (sanee-itas)"] },
  { cmd: "cat role.txt", out: ["co-founder & cto      @ yare", "devsecops-engineer    @ techsion"] },
  { cmd: "cat focus.txt", out: ["cloud-security", "devsecops", "ai-security"] },
];

/** Short bio paragraphs, used on the About page. */
export const bio = [
  "I'm a software engineer, technology leader and entrepreneur focused on building secure, scalable and impactful technology, with 5+ years across software, cloud infrastructure and security.",
  "My work spans backend engineering, system architecture, API development, cloud infrastructure and full-stack product development. I've contributed to products across several industries, always optimising for reliability, scalability and maintainability.",
  "As Co-Founder and CTO at YARE, and previously at Northino, I lead engineering, architecture and technical strategy, working with teams to turn ideas into practical products people actually use. As a DevSecOps Engineer at Techsion, I work on cloud infrastructure, security automation and secure software delivery.",
  "I'm deepening my expertise in cloud security, DevSecOps and cybersecurity, with a growing focus on AI security and the security of autonomous systems. I'm especially interested in how we build intelligent systems that are not only capable, but secure, reliable and trustworthy.",
  "I'm currently pursuing a Master's in Information Technology, specialising in Cybersecurity and Digital Forensics.",
];

/** What you're doing right now, shown prominently on the home page. */
export const now = [
  {
    label: "Leading",
    title: "Co-Founder & CTO, YARE",
    body: "African translation, localisation and voice-over platform connecting clients with verified native language professionals.",
  },
  {
    label: "Securing",
    title: "DevSecOps Engineer, Techsion",
    body: "Cloud infrastructure, security automation, CI/CD and secure software delivery.",
  },
  {
    label: "Studying",
    title: "Master's in IT: Cybersecurity & Digital Forensics",
    body: "Capstone: a hybrid vulnerability assessment framework for autonomous AI agents.",
  },
];

export const focusAreas = [
  {
    title: "Software Engineering & System Architecture",
    body: "Backend services, APIs and distributed systems designed to stay fast and maintainable as they grow.",
  },
  {
    title: "Cloud Computing & Cloud Security",
    body: "Multi-cloud infrastructure on AWS, Azure and GCP, secure by default, observable and cost-aware.",
  },
  {
    title: "DevSecOps & Security Engineering",
    body: "Security built into CI/CD, infrastructure and code review, not bolted on at the end.",
  },
  {
    title: "AI Security & Autonomous Systems",
    body: "Building AI-powered and agentic systems that are capable, reliable and trustworthy, governed in line with ISO/IEC 42001.",
  },
  {
    title: "Technology Leadership & Entrepreneurship",
    body: "Building engineering teams, roadmaps and products from zero to production scale.",
  },
];

/** The DevSecOps pipeline strip on the home page. */
export const devsecops = {
  stages: ["Code", "Commit", "Build", "Test", "Security scan", "Deploy", "Monitor"],
  highlight: "Security scan",
  practices: [
    { title: "Secure CI/CD", body: "Security gates built into every pipeline stage." },
    { title: "Infrastructure security", body: "Hardened, automated and auditable infrastructure." },
    { title: "Cloud security", body: "Identity, network and workload protection in the cloud." },
    { title: "Automated security testing", body: "Vulnerability and compliance checks on every change." },
    { title: "Container security", body: "Image scanning and secure container runtime practices." },
    { title: "Monitoring & observability", body: "Visibility into systems, security events and reliability." },
    { title: "Compliance", body: "ISO/IEC 27001 and ISO/IEC 42001 applied in practice." },
    { title: "Infrastructure as Code", body: "Reproducible, reviewable, version-controlled infrastructure." },
  ],
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  url?: string;
  summary: string;
  highlights: string[];
};

export const experience: Experience[] = [
  {
    company: "Techsion",
    role: "DevSecOps Engineer",
    period: "Jun 2026 – Present",
    summary: "DevSecOps, cloud infrastructure, security automation, CI/CD and secure software delivery practices.",
    highlights: [
      "Building security gates and automated checks into CI/CD pipelines.",
      "Infrastructure automation and cloud security across delivery workflows.",
    ],
  },
  {
    company: "YARE",
    role: "Co-Founder & CTO",
    period: "Sep 2025 – Present",
    url: "https://yare.northino.com/",
    summary: "Leading technical direction across product architecture, engineering strategy, infrastructure, security and technology decisions.",
    highlights: [
      "Architecting a marketplace that connects clients with verified translators and voice artists across African languages.",
      "Own the technical roadmap end to end: backend services, cloud infrastructure and AI pipelines.",
    ],
  },
  {
    company: "Ctrl F2",
    role: "Software Engineer",
    period: "Sep 2024 – Sep 2026",
    url: "https://ctrlf2.com/",
    summary: "Built and shipped client and in-house products, including SmartOps360, SafePickup and Ctrl F2 Kiosk, across AWS, GCP and DigitalOcean.",
    highlights: [
      "Web applications, platform features, integrations and engineering workflows.",
      "Cloud infrastructure with Docker-based CI/CD pipelines on GitHub Actions.",
      "Technical proposals covering architecture, timelines and cost estimates for client approval.",
    ],
  },
  {
    company: "Northino",
    role: "Co-Founder & CTO",
    period: "Feb 2021 – Sep 2025",
    url: "https://northino.com/",
    summary: "Co-founded and led the technical direction of an e-learning platform serving 15,000+ learners.",
    highlights: [
      "Built the complete backend: authentication, content delivery, course management and admin dashboards.",
      "Implemented AI-assisted translation workflows for African-language localisation.",
      "Defined cloud infrastructure, DevOps workflows and the roadmap from zero to production scale.",
    ],
  },
  {
    company: "Bookbay",
    role: "Senior Backend Engineer",
    period: "2024",
    summary: "Led scalable Node.js / Express backend services supporting core platform features.",
    highlights: [
      "Cut API response latency by ~30% through query optimisation and better indexing.",
      "Implemented secure authentication and authorisation.",
    ],
  },
  {
    company: "Pailot Services",
    role: "Backend Engineer",
    period: "2023 – 2025",
    summary: "Backend services for a decentralised logistics platform with blockchain-based payment workflows.",
    highlights: ["Designed RESTful APIs and database schemas for reliable, consistent data flow."],
  },
  {
    company: "FlexiSAF Edusoft",
    role: "Backend Development Intern",
    period: "2024",
    summary: "Built backend components with Java and Spring for enterprise application architecture.",
    highlights: ["Schema migrations with Flyway; explored Quarkus for cloud-native services."],
  },
];

/** "Career at a glance" timeline on the About page. */
export const timeline = [
  { year: "2021", title: "Co-Founder & CTO, Northino" },
  { year: "2023", title: "BSc Software Engineering completed" },
  { year: "2024", title: "Software Engineer, Ctrl F2" },
  { year: "2025", title: "Co-Founder & CTO, YARE" },
  { year: "2026", title: "Master's in IT, Cybersecurity & Digital Forensics" },
  { year: "2026", title: "DevSecOps Engineer, Techsion" },
  { year: "2026", title: "ISO/IEC 27001 & 42001 Lead Implementer" },
  { year: "2026", title: "Certified Cloud Security Engineer (CCSE)" },
];

export const education = [
  {
    school: "Iconic University",
    degree: "Master's in Information Technology (Cybersecurity & Digital Forensics)",
    period: "2026 – Present",
  },
  {
    school: "Al-Qalam University, Katsina",
    degree: "BSc Software Engineering",
    period: "2019 – 2023",
  },
];

export const skills = [
  {
    group: "Backend",
    items: ["Node.js", "TypeScript", "Python", "FastAPI", "Java", "Spring", "REST APIs", "Microservices", "PostgreSQL", "MongoDB", "Redis"],
  },
  {
    group: "Cloud & DevOps",
    items: ["AWS", "Azure", "Google Cloud", "DigitalOcean", "Terraform", "CloudFormation", "Docker", "Kubernetes", "ECS Fargate", "GitHub Actions", "Linux"],
  },
  {
    group: "Security & Compliance",
    items: ["Cloud Security", "DevSecOps", "Pipeline Security", "Penetration Testing", "Vulnerability Management", "IAM & Least Privilege", "Zero Trust", "ISO/IEC 27001", "ISO/IEC 42001", "Digital Forensics"],
  },
  {
    group: "AI & Systems",
    items: ["AI Agent Security", "AI Governance", "Prompt Injection Testing", "LLM Integration", "Multilingual NLP", "Distributed Systems", "Observability"],
  },
];

const ICDFA = "International Cybersecurity and Digital Forensics Academy (ICDFA)";

export type Certification = {
  name: string;
  /** Specialisation or subtitle, e.g. "AI Management Systems". */
  detail?: string;
  issuer: string;
  date: string;
  credentialId?: string;
  /** Shown in the highlight strip on the home page. */
  headline?: boolean;
};

/** Professional certifications, newest first. */
export const certifications: Certification[] = [
  {
    name: "Certified Cloud Security Engineer (CCSE)",
    detail: "AWS Cloud Security Engineering",
    issuer: ICDFA,
    date: "Nov 2026",
    credentialId: "CRT-20261125-E81E05576E2C",
    headline: true,
  },
  {
    name: "ISO/IEC 42001:2023 Lead Implementer",
    detail: "AI Management Systems",
    issuer: ICDFA,
    date: "Nov 2026",
    headline: true,
  },
  {
    name: "ISO/IEC 27001:2022 Lead Implementer",
    detail: "Information Security Management",
    issuer: ICDFA,
    date: "Oct 2026",
    credentialId: "ICDFA-2026-7829-6871EC5E-cb",
    headline: true,
  },
  {
    name: "From Recon to Report: A Practical Guide to Professional Penetration Testing",
    issuer: "Brightversity",
    date: "Jul 2026",
    credentialId: "77ce319c-6181-4023-ae6c-f3f161f2a2e8",
  },
  { name: "AI Skills Fest 2026", issuer: "Microsoft", date: "Jun 2026" },
  {
    name: "Cloud Security Fundamentals",
    issuer: "Palo Alto Networks",
    date: "May 2026",
    credentialId: "xt1eOX7QqB",
  },
  { name: "ISC2 Candidate", issuer: "ISC2", date: "May 2026 · Expires May 2027" },
  {
    name: "Professional Cybersecurity and Ethical Hacking Foundations",
    issuer: "AQskill",
    date: "Mar 2026",
    credentialId: "256431A153084",
  },
  { name: "Software Development with Amazon Q Developer", issuer: "Amazon", date: "Certified" },
];

/** AWS Academy Graduate training badges, newest first. */
export const awsBadges = [
  { name: "Cloud Web Application Builder", date: "Nov 2026" },
  { name: "Microservices and CI/CD Pipeline Builder", date: "Oct 2026" },
  { name: "Cloud Security Foundations", date: "Oct 2026" },
  { name: "Cloud Developing", date: "Sep 2026" },
  { name: "Cloud Architecting", date: "Aug 2026" },
  { name: "Cloud Security Builder", date: "Aug 2026" },
  { name: "Cloud Operations", date: "Jun 2026" },
  { name: "Cloud Foundations", date: "Apr 2026" },
];


export type AppLink = {
  store: "App Store" | "Google Play";
  href: string;
  /** Optional qualifier when a product has more than one app, e.g. "Business". */
  label?: string;
};

export type Project = {
  title: string;
  /** Live URL, rendered as an interactive iframe preview. */
  url: string;
  description: string;
  role?: string;
  year?: string;
  tags: string[];
  /** 1440×900 screenshot shown under the iframe while it loads (or alone if not embeddable). */
  image?: string;
  /** Published mobile apps for this product. */
  apps?: AppLink[];
  /** Slug of a case study in src/content/projects (optional). */
  caseStudy?: string;
  /** Set to false for sites that refuse to be embedded (X-Frame-Options / CSP). */
  embeddable?: boolean;
  /** Show on the home page. */
  featured?: boolean;
};

const play = (id: string, label?: string): AppLink => ({
  store: "Google Play",
  href: `https://play.google.com/store/apps/details?id=${id}`,
  label,
});
const appStore = (path: string, label?: string): AppLink => ({
  store: "App Store",
  href: `https://apps.apple.com/us/app/${path}`,
  label,
});

/** Products & platforms. Each one is shown as a live iframe preview. */
export const projects: Project[] = [
  {
    title: "YARE",
    url: "https://yare.northino.com/",
    description:
      "African translation, localisation and voice-over marketplace connecting clients with verified native translators and voice artists.",
    role: "Co-Founder & CTO",
    year: "2025 – Now",
    tags: ["AI", "Marketplace", "Localisation"],
    image: "/images/previews/yare.jpg",
    apps: [appStore("yare-speak-africa/id6762661076"), play("com.northino.yare")],
    featured: true,
  },
  {
    title: "Inlyne",
    url: "https://inlyne.io/",
    description:
      "Book a spot or join the line at barbers, salons, spas and clinics. Live wait times and check-in from your phone, with a companion app for businesses.",
    role: "Software Engineer · Ctrl F2",
    tags: ["Booking", "Queueing", "Mobile"],
    image: "/images/previews/inlyne.jpg",
    apps: [play("com.ctrlf2.inlyne"), play("com.ctrlf2.inlynebiz", "Business")],
    featured: true,
  },
  {
    title: "SmartOps360",
    url: "https://smart360.ctrlf2.com/",
    description:
      "Integrated CRM, customer success and maintenance-management (CMMS) SaaS for HVAC operators and SMBs: work orders, assets, inventory and quoting in one workspace.",
    role: "Software Engineer · Ctrl F2",
    tags: ["SaaS", "CRM", "CMMS"],
    image: "/images/previews/smartops360.jpg",
    apps: [appStore("unified-ops/id6799865228"), play("com.ctrlf2.unifiedops")],
    featured: true,
  },
  {
    title: "SafePickup",
    url: "https://safepickup.ctrlf2.com/",
    description:
      "Real-time school dismissal platform for parents, teachers and administrators, with live pickup tracking and instant alerts.",
    role: "Software Engineer · Ctrl F2",
    tags: ["SaaS", "Real-time", "EdTech"],
    image: "/images/previews/safepickup.jpg",
    apps: [appStore("safepickup-app/id6764855376"), play("com.safepickup.app")],
    featured: true,
  },
  {
    title: "El Zaahaby TeleMedCare",
    url: "https://www.elzahabytelemed.com/",
    description:
      "Telemedicine platform connecting patients with doctors through secure video consultations, bookings and visit notes.",
    role: "Software Engineer · Ctrl F2",
    tags: ["HealthTech", "Video", "Security"],
    image: "/images/previews/elzahaby.jpg",
    apps: [appStore("el-zaahaby-medicals/id6801573400"), play("com.elzahabytelemed.web")],
    featured: true,
  },
  {
    title: "Northino",
    url: "https://northino.com/",
    description:
      "Building Africa's localised digital ecosystem. The umbrella for Northino Learning, Media and YARE, breaking language barriers with technology.",
    role: "Co-Founder & CTO",
    year: "2021 – 2025",
    tags: ["EdTech", "AI", "Platform"],
    image: "/images/previews/northino.jpg",
    caseStudy: "northino-ai-learning-platform",
    featured: true,
  },
  {
    title: "Ctrl F2 Kiosk",
    url: "https://kiosk.ctrlf2.com/",
    description:
      "Self-order kiosks, counter POS, kitchen display, QR and tap-to-pay, bookings and visitor check-in on one platform.",
    role: "Software Engineer · Ctrl F2",
    tags: ["POS", "Payments", "Hardware"],
    image: "/images/previews/kiosk.jpg",
  },
  {
    title: "Arrivy Partner Portal",
    url: "https://partners.arrivy.com/",
    description: "Partner portal for Arrivy's field-service scheduling and dispatch platform.",
    tags: ["Field service", "Portal", "SaaS"],
    image: "/images/previews/arrivy.jpg",
    // Arrivy sends X-Frame-Options: DENY, so only the screenshot is shown.
    embeddable: false,
  },
  {
    title: "Albeet",
    url: "https://www.albeet.io/",
    description: "Property rental management platform connecting hosts and guests: listings, search, bookings and host tooling.",
    tags: ["PropTech", "Marketplace", "Payments"],
    image: "/images/previews/albeet.jpg",
  },
  {
    title: "REI Nationwide",
    url: "https://www.reinationwide.com/",
    description:
      "Nationwide real estate investment company: acquisitions, due diligence, renovation management and an investor network.",
    tags: ["Real estate", "Investors", "Web"],
    image: "/images/previews/reinationwide.jpg",
  },
  {
    title: "REI Nationwide Buys Houses",
    url: "https://reinationwidebuyshouses.com/",
    description: "Seller-facing site for fast, as-is cash offers on houses, with an offer form, how-it-works guide and FAQs.",
    tags: ["Real estate", "Lead gen", "Web"],
    image: "/images/previews/reinationwide-buys.jpg",
  },
  {
    title: "City of Noor",
    url: "https://www.cityofnoor.com/",
    description:
      "Bilingual (English / Arabic) site for a sustainable residential community built around values and family, with homes and registration of interest.",
    tags: ["Real estate", "Bilingual", "Web"],
    image: "/images/previews/cityofnoor.jpg",
  },
  {
    title: "WeFleet",
    url: "https://wedofleets.com/",
    description:
      "Mobile oil change and preventive maintenance service in Dallas, with estimates and bookings for homes, workplaces and fleet lots.",
    tags: ["Booking", "Fleet", "Web"],
    image: "/images/previews/wefleet.jpg",
  },
  {
    title: "International Food Bazaar",
    url: "https://www.foodbazaar.com.au/",
    description:
      "Site for a monthly halal food festival in Australia: events calendar, vendor applications and sponsorship.",
    tags: ["Events", "Community", "Web"],
    image: "/images/previews/foodbazaar.jpg",
  },
  {
    title: "Ctrl F2",
    url: "https://ctrlf2.com/",
    description: "Software development studio delivering client products with multi-cloud infrastructure and Docker-based CI/CD.",
    role: "Software Engineer",
    year: "2024 – 2026",
    tags: ["Multi-cloud", "CI/CD", "Full-stack"],
    image: "/images/previews/ctrlf2.jpg",
    caseStudy: "ctrlf2-software-engineering",
  },
  {
    title: "Northino Learning",
    url: "https://learning.northino.com/",
    description: "AI-powered learning platform with real-time translation and African-language localisation, serving 15,000+ learners.",
    role: "Co-Founder & CTO",
    tags: ["EdTech", "AI", "Node.js"],
    image: "/images/previews/northino-learning.jpg",
    caseStudy: "northino-ai-learning-platform",
  },
  {
    title: "Northino Studio",
    url: "https://studio.northino.com/",
    description: "Northino's creative and marketing agency: production, on-camera talent and marketing execution for startups and companies.",
    role: "Co-Founder & CTO",
    tags: ["Agency", "Media", "Web"],
    image: "/images/previews/northino-studio.jpg",
  },
  {
    title: "The Chop Nation",
    url: "https://www.thechopnation.com/",
    description: "Booking site for a private hibachi chef service: menus, service areas, pricing calculator and reservations.",
    tags: ["Booking", "Web"],
    image: "/images/previews/chop-nation.jpg",
  },
  {
    title: "My Halal Hibachi",
    url: "https://myhalalhibachi.com/",
    description: "Reservations and marketing site for a premium halal hibachi experience brought to customers' homes.",
    tags: ["Booking", "Web"],
    image: "/images/previews/hibachi.jpg",
  },
  {
    title: "Rawad Al Salam",
    url: "https://www.rawadalsalam.com/",
    description: "Bilingual (English / Arabic) site for a Halal meat importer supplying Oman and the wider GCC market.",
    tags: ["Bilingual", "Web"],
    image: "/images/previews/rawadalsalam.jpg",
  },
];

export type SecurityProject = {
  title: string;
  repo: string;
  category: "Cloud Security" | "DevSecOps" | "AI Security";
  summary: string;
  highlights: string[];
  stack: string[];
  /** Short terminal-style excerpt shown on the card. */
  snippet?: string;
  featured?: boolean;
};

/** Security engineering work, open source on GitHub. */
export const securityProjects: SecurityProject[] = [
  {
    title: "AgentSec Hybrid",
    repo: "https://github.com/Saneeitas/agentsec-hybrid",
    category: "AI Security",
    summary:
      "A hybrid vulnerability assessment framework for autonomous AI agents, combining deterministic checks with adaptive, model-assisted probes. My Master's cybersecurity capstone.",
    highlights: [
      "Deterministic rules for configuration, access control, tool permissions and secret exposure",
      "Adaptive probes for prompt injection, unauthorised tool use and sensitive-data leakage",
      "Evidence-validated, de-duplicated and risk-prioritised findings across both methods",
      "Reproducible experiments comparing deterministic-only, adaptive-only and hybrid scanning",
    ],
    stack: ["Python", "FastAPI", "TypeScript", "Fastify", "React", "PostgreSQL", "Docker"],
    snippet: `dashboard  React / TypeScript
    │
api        Fastify ──── PostgreSQL
    │
scanner    FastAPI
    ├─ deterministic rules
    ├─ adaptive test runner
    └─ hybrid: normalise → validate → prioritise`,
    featured: true,
  },
  {
    title: "Cloud Misconfiguration Scanner",
    repo: "https://github.com/Saneeitas/cloud-misconfig-scanner",
    category: "Cloud Security",
    summary:
      "Read-only Python CLI that audits AWS and Azure accounts for security misconfigurations and explains exactly how to fix each one.",
    highlights: [
      "Allowlisted read-only SDK proxies, safe to point at production",
      "Public S3 policies, wildcard IAM, missing MFA, encryption and logging gaps",
      "Remediation steps with console paths and CLI commands; versioned JSON output for pipelines",
    ],
    stack: ["Python", "AWS", "Azure", "CLI"],
    snippet: `$ scanner scan --provider aws --severity-threshold high
AWS-IAM-001  Critical  Action:* on Resource:*
AWS-S3-001   Critical  public bucket policy
AWS-IAM-002  High      console user without MFA
Summary: 3 findings · Critical 2 · High 1`,
    featured: true,
  },
  {
    title: "AWS Secure Cloud Infrastructure",
    repo: "https://github.com/Saneeitas/aws-secure-cloud-infrastructure",
    category: "Cloud Security",
    summary:
      "A secure, monitored AWS environment for a financial-services scenario, built in the console, then codified twice as Terraform and CloudFormation.",
    highlights: [
      "Defence in depth: IAM + bucket policy + KMS key policy, validated with role-based access tests",
      "VPC segmentation, NACLs and AWS Network Firewall",
      "CloudTrail, Config auto-remediation and brute-force alarms",
    ],
    stack: ["Terraform", "CloudFormation", "KMS", "Network Firewall", "OPA"],
    snippet: `s3       policy · public-access block · versioning
network  VPC · NACLs · Network Firewall · flow logs
kms      CMK · rotation · least-privilege key policy
monitor  CloudTrail · Config remediation · alarms
iac      terraform/ · cloudformation/`,
    featured: true,
  },
  {
    title: "Azure Secure Cloud Infrastructure",
    repo: "https://github.com/Saneeitas/azure-secure-cloud-infrastructure",
    category: "Cloud Security",
    summary:
      "A Zero Trust Azure environment with least-privilege RBAC, segmented networking and Key Vault, codified as Terraform and ARM templates.",
    highlights: [
      "Resource-scoped RBAC and managed identities; no shared credentials",
      "Default-deny NSGs, SSH restricted to a single admin IP, private storage",
      "Activity Log alerting and Defender for Cloud posture review",
    ],
    stack: ["Terraform", "ARM", "Entra ID", "Key Vault", "Defender"],
  },
  {
    title: "Microservices CI/CD on AWS",
    repo: "https://github.com/Saneeitas/aws-microservices-cicd-terraform",
    category: "DevSecOps",
    summary:
      "A monolith split into two containerised microservices on ECS Fargate behind an ALB, with blue/green deployments via CodePipeline and CodeDeploy, all in Terraform.",
    highlights: [
      "Path-based ALB routing across two availability zones",
      "Blue/green deployments with a 5-minute rollback window",
      "Images in ECR; pipelines triggered by code and image changes",
    ],
    stack: ["Terraform", "ECS Fargate", "CodePipeline", "CodeDeploy", "Docker"],
  },
];
