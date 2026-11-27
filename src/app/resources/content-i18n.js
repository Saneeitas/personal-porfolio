import { InlineCode } from "@/once-ui/components";

const createI18nContent = (t) => {
    const person = {
        firstName: 'Muhammad',
        lastName:  'Sani Ibrahim',
        get name() {
            return `${this.firstName} ${this.lastName}`;
        },
        role:      t("person.role"),
        avatar:    '/images/avatar.png',
        location:  'Africa/Lagos',
        languages: ['English', 'Hausa']
    }

    const newsletter = {
        display: true,
        title: <>{t("newsletter.title")}</>,
        description: <>{t("newsletter.description")}</>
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
        label: t("home.label"),
        title: t("home.title", {name: person.name}),
        description: t("home.description", {role: person.role}),
        headline: <>{t("home.headline")}</>,
        subline: <>{t("home.subline")}</>
    }

    const about = {
        label: t("about.label"),
        title: t("about.title"),
        description: t("about.description", {name: person.name, role: person.role, location: person.location}),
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
            title: t("about.intro.title"),
            description: <>{t("about.intro.description")}</>
        },
        work: {
            display: true,
            title: t("about.work.title"),
            experiences: [
                {
                    company: 'YARE',
                    timeframe: t("about.work.experiences.YARE.timeframe"),
                    role: t("about.work.experiences.YARE.role"),
                    achievements: t("about.work.experiences.YARE.achievements").split(";"),
                    images: []
                },
                {
                    company: 'Northino',
                    timeframe: t("about.work.experiences.Northino.timeframe"),
                    role: t("about.work.experiences.Northino.role"),
                    achievements: t("about.work.experiences.Northino.achievements").split(";"),
                    images: []
                }
            ]
        },
        studies: {
            display: true,
            title: t("about.studies.title"),
            institutions: [
                {
                    name: 'Iconic Open University',
                    description: <>{t("about.studies.institutions.Iconic Open University.description")}</>,
                },
                {
                    name: 'Al-Qalam University, Katsina',
                    description: <>{t("about.studies.institutions.Al-Qalam University, Katsina.description")}</>,
                }
            ]
        },
        technical: {
            display: true,
            title: t("about.technical.title"),
            skills: [
                {
                    title: 'Backend Engineering',
                    description: <>{t("about.technical.skills.Backend.description")}</>,
                    images: []
                },
                {
                    title: 'Cloud Infrastructure',
                    description: <>{t("about.technical.skills.Cloud.description")}</>,
                    images: []
                }
            ]
        }
    }

    const blog = {
        label: t("blog.label"),
        title: t("blog.title"),
        description: t("blog.description", {name: person.name})
    }

    const work = {
        label: t("work.label"),
        title: t("work.title"),
        description: t("work.description", {name: person.name})
    }

    const gallery = {
        label: t("gallery.label"),
        title: t("gallery.title"),
        description: t("gallery.description", {name: person.name}),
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

    return {
        person,
        social,
        newsletter,
        home,
        about,
        blog,
        work,
        gallery
    }
};

export { createI18nContent };
