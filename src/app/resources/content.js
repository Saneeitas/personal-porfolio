import { InlineCode } from "@/once-ui/components";

const person = {
    firstName: 'Muhammad',
    lastName:  'Sani Ibrahim',
    get name() {
        return `${this.firstName} ${this.lastName}`;
    },
    role:      'Software Engineer · Cloud Architect · Security Engineer',
    avatar:    '/images/avatar.png',
    location:  'Africa/Lagos',
    languages: ['English', 'Hausa']
}

const newsletter = {
    display: true,
    title: <>Subscribe to Code Current</>,
    description: <>Backend engineering, cloud architecture, and security — written by a practitioner building systems that serve thousands across Africa.</>
}

const social = [
    {
        name: 'GitHub',
        icon: 'github',
        link: 'https://github.com/saneeitas',
    },
    {
        name: 'LinkedIn',
        icon: 'linkedin',
        link: 'https://www.linkedin.com/in/msibrahim/',
    },
    {
        name: 'Email',
        icon: 'email',
        link: 'mailto:muhdsanee87@gmail.com',
    },
]

const home = {
    label: 'Home',
    title: `${person.name} — Software Engineer & Cloud Architect`,
    description: `Software Engineer, Cloud Architect, and Security Engineer. Co-Founder & CTO at YARE. Building scalable systems and secure infrastructure across Africa.`,
    headline: <>Secure by Design. Scalable by Nature.</>,
    subline: <>I'm Muhammad — Software Engineer, Cloud Architect, and Co-Founder & CTO at <InlineCode>YARE</InlineCode>.<br/>I build backend systems, cloud infrastructure, and AI-powered platforms that serve 22,000+ users across Africa.</>
}

const about = {
    label: 'About',
    title: 'About me',
    description: `Meet ${person.name}, ${person.role} from Kano, Nigeria`,
    tableOfContent: {
        display: true,
        subItems: false
    },
    avatar: {
        display: true
    },
    calendar: {
        display: true,
        link: 'https://cal.com'
    },
    intro: {
        display: true,
        title: 'Introduction',
        description: <>Software Engineer, Cloud Architect, and Security Engineer based in Kano, Nigeria. I build the systems that don't make headlines — the backend infrastructure, cloud pipelines, and security layers that make products fast, reliable, and trustworthy at scale. Currently co-founding and leading engineering at YARE, an AI-powered multilingual content platform. Previously co-founded Northino, an e-learning platform serving 22,000+ learners with African-language-localized digital education. Pursuing a Master's in Cybersecurity & Digital Forensics while advancing expertise in cloud security, threat modeling, and secure software architecture.</>
    },
    work: {
        display: true,
        title: 'Work Experience',
        experiences: [
            {
                company: 'YARE',
                timeframe: 'Sept 2025 - Present',
                role: 'Co-Founder, CTO & Software Architect',
                achievements: [
                    <>Leading engineering, cloud infrastructure, and technical strategy for an AI-powered multilingual content platform.</>,
                    <>Architecting systems enabling creators, translators, and voice artists to collaborate at scale across African languages.</>,
                    <>Defining the full technical roadmap from backend services to cloud infrastructure to AI pipelines.</>
                ],
                images: [ /** @type {Array<{src: string, alt: string, width: number, height: number}>} */ ]
            },
            {
                company: 'Ctrl F2',
                timeframe: 'Sept 2024 - Present',
                role: 'Software Engineer',
                achievements: [
                    <>End-to-end development and deployment of client products across AWS, GCP, and DigitalOcean.</>,
                    <>Architected cloud infrastructure with CI/CD pipelines using Docker and GitHub Actions.</>,
                    <>Prepared technical proposals with architecture decisions, timelines, and cost estimates for client approval.</>
                ],
                images: []
            },
            {
                company: 'Northino',
                timeframe: '2021 - Present',
                role: 'Co-Founder & CTO',
                achievements: [
                    <>Co-founded and led technical architecture of a large-scale e-learning platform serving 22,000+ learners.</>,
                    <>Built complete backend: authentication, content delivery, course management, and admin dashboards.</>,
                    <>Implemented AI-assisted language translation workflows for African language localization.</>,
                    <>Defined cloud infrastructure, DevOps workflows, and the full technical roadmap from 0 to production scale.</>
                ],
                images: []
            },
            {
                company: 'Bookbay',
                timeframe: 'Feb 2024 - Oct 2024',
                role: 'Senior Backend Engineer',
                achievements: [
                    <>Led scalable backend services with Node.js/Express.js supporting core platform features.</>,
                    <>Reduced API response latency by ~30% through database query optimization and improved indexing.</>,
                    <>Implemented secure authentication and authorization mechanisms.</>
                ],
                images: []
            },
            {
                company: 'Pailot Services',
                timeframe: 'Feb 2023 - Mar 2025',
                role: 'Backend Engineer',
                achievements: [
                    <>Developed backend services for a decentralized logistics platform with blockchain-based payment workflows.</>,
                    <>Designed RESTful APIs and database schemas ensuring reliable data flow and consistency.</>
                ],
                images: []
            },
            {
                company: 'FlexiSAF Edusoft',
                timeframe: 'May 2024 - Aug 2024',
                role: 'Backend Development Intern',
                achievements: [
                    <>Built backend components using Java and Spring Framework for enterprise application architecture.</>,
                    <>Practiced schema migration with Flyway. Explored Quarkus for cloud-native services.</>
                ],
                images: []
            },
        ]
    },
    studies: {
        display: true,
        title: 'Education',
        institutions: [
            {
                name: 'Iconic Open University',
                description: <>MSc Cybersecurity & Digital Forensics · 2026–2027</>,
            },
            {
                name: 'Al-Qalam University, Katsina',
                description: <>BSc Software Engineering · 2019–2023</>,
            },
        ]
    },
    technical: {
        display: true,
        title: 'Technical Skills',
        skills: [
            {
                title: 'Backend Engineering',
                description: <>Node.js, Express.js, Java, Spring Framework, Quarkus, RESTful API Design, Microservices Architecture, PostgreSQL, MongoDB, Auth Systems, Performance Optimization.</>,
                images: []
            },
            {
                title: 'Cloud Infrastructure',
                description: <>AWS (Certified Foundations), Google Cloud Platform, DigitalOcean, Docker, CI/CD Pipeline Design, GitHub Actions, Cloud-native Architecture, Infrastructure as Code.</>,
                images: []
            },
            {
                title: 'Security Engineering',
                description: <>DevSecOps, Cloud Security (CCSE), Threat Modeling, Application Security, Secure Software Architecture, Zero-Trust Design, Security Operations.</>,
                images: []
            },
            {
                title: 'AI & Systems',
                description: <>AI-powered Product Architecture, Multilingual NLP Systems, Generative AI Integration, Distributed Systems, Blockchain/Web3, Technical Writing.</>,
                images: []
            },
        ]
    },
    portfolio: {
        display: true,
        title: 'Projects',
        projects: [
            {
                title: 'Northino Learning',
                image: '/images/portfolio/northino.png',
                url: 'https://learning.northino.com/'
            },
            {
                title: 'Northino Studio',
                image: '/images/portfolio/studio.png',
                url: 'https://studio.northino.com/'
            },
            {
                title: 'Ctrl F2',
                image: '/images/portfolio/ctrlf2.png',
                url: 'https://ctrlf2.com/'
            },
            {
                title: 'The Chop Nation',
                image: '/images/portfolio/chop-nation.png',
                url: 'http://thechopnation.com/'
            },
            {
                title: 'My Halal Hibachi',
                image: '/images/portfolio/hibachi.png',
                url: 'http://myhalalhibachi.com/'
            },
            {
                title: 'Rawad Salam',
                image: '/images/portfolio/assalam.png',
                url: 'https://rawadalsalam.com/'
            }
        ]
    }
}

const blog = {
    label: 'Blog',
    title: 'Code Current — Engineering Insights',
    description: `Backend engineering, cloud architecture, and security — by ${person.name}`
}

const work = {
    label: 'Work',
    title: 'Projects & Case Studies',
    description: `Production systems and engineering case studies by ${person.name}`
}

const gallery = {
    label: 'Gallery',
    title: 'My photo gallery',
    description: `A photo collection by ${person.name}`,
    images: [
        { src: '/images/gallery/img-01.jpg', alt: 'image', orientation: 'vertical' },
        { src: '/images/gallery/img-02.jpg', alt: 'image', orientation: 'horizontal' },
        { src: '/images/gallery/img-03.jpg', alt: 'image', orientation: 'vertical' },
        { src: '/images/gallery/img-04.jpg', alt: 'image', orientation: 'horizontal' },
        { src: '/images/gallery/img-05.jpg', alt: 'image', orientation: 'horizontal' },
        { src: '/images/gallery/img-06.jpg', alt: 'image', orientation: 'vertical' },
        { src: '/images/gallery/img-07.jpg', alt: 'image', orientation: 'horizontal' },
        { src: '/images/gallery/img-08.jpg', alt: 'image', orientation: 'vertical' },
        { src: '/images/gallery/img-09.jpg', alt: 'image', orientation: 'horizontal' },
        { src: '/images/gallery/img-10.jpg', alt: 'image', orientation: 'horizontal' },
        { src: '/images/gallery/img-11.jpg', alt: 'image', orientation: 'vertical' },
        { src: '/images/gallery/img-12.jpg', alt: 'image', orientation: 'horizontal' },
        { src: '/images/gallery/img-13.jpg', alt: 'image', orientation: 'horizontal' },
        { src: '/images/gallery/img-14.jpg', alt: 'image', orientation: 'horizontal' },
    ]
}

export { person, social, newsletter, home, about, blog, work, gallery };
