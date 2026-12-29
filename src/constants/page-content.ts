export const homeContent = {
    hero: {
        heading: {
            ln1: "Hi, I'm Erika.",
            ln2: "I like to solve problems.",
        },
        subheading:
            "I'm a front-end developer with more than a decade of experience. From quick scripts to full-stack web apps, I love making things work. This is where I share my work, side projects, and curiosities.",
        cta: "See My Work",
        ctaLink: "/work",
        secondaryCta: "Get in Touch",
        secondaryCtaLink: "/contact",
    },
    portfolio: {
        sectionId: "work",
        title: "Projects, notes, and things I've built.",
        description: [
            "A mix of working apps, ongoing experiments, and posts about solving everyday problems with code."
        ],
        viewAllText: "View All Work",
        ctaLink: "/work",
    },
};

export const caseStudiesContent = {
    header: {
        title: "Projects & Posts",
        description:
            "A collection of things I've built, notes I've written, and the problems behind them—from cleaning up old code to starting from scratch.",
    },
    filter: {
        allLabel: "All",
    },
};

export const caseStudyDetailsContent = {
    navigation: {
        backLabel: "Back to All Work",
        backHref: "/work",
    },
    sections: {
        challenge: {
            label: "The Problem",
        },
        approach: {
            label: "Figuring It Out",
        },
        decisions: {
            title: "Big Decisions",
        },
        execution: {
            title: "The Build",
        },
        outcomes: {
            label: "How It Turned Out",
        },
    },
    sidebar: {
        contextLabel: "The Background",
        architectureLabel: "The Tech",
        artifactsLabel: "Project Files",
    },
    footerDefaults: {
        title: "Working on something like this?",
        description:
            "Every project has its own quirks. If this one sounds familiar, I'd love to hear what you're working on.",
        buttonText: "Say Hello",
    },
};

export const aboutContent = {
    header: {
        title: "Front-End Developer <br>& Curious Tech Person",
        subtitle: "I've been doing this for more than a decade, mostly as a front-end developer with some solid back-end chops. And it doesn't end with the traditional web stack. A quick tool in Google Workspace? I can do that. A script for your desktop? Cool, that too. I use Google Workspace the most, but I'm not scared to write an add-on, plugin, or script for any platform. Front end, back end, connecting systems, trying new things: I love it all."
    },
    philosophy: {
        label: "How I Think About Tech",
        content: [
            "I'm curious, and I love making do with what we have. Often the best fix uses the tools already in front of us. What matters is that it works for the person who needs it.",
            "Years of agency and product work taught me that things turn out best when design and code work together from day one. Looking at the big picture helps me catch problems early and make choices that actually help the people using it.",
            "Tools come and go, but the basics stick around. Whether I'm reorganizing a database, sketching screens in Figma, or automating a boring task, I want to make things clearer and leave them easy to live with.",
            "I can't leave a discussion about developer philosophy without discussing my own approach to integrating AI into my workflow. It's a powerful tool and I love it, but I'm still navigating how to use it effectively in my work. Different projects call for different approaches. Greenfield projects might lean heavily on AI, while complicated legacy code might require a more hands-on, traditional approach. A small, scrappy team is going to be different than a large organization with established processes and the resources to support a commitment to a full agentic workflow. I am always learning and adapting to find the right balance—and most importantly, how to set it up so that the agents I do use are effective, conserve tokens, and create value. I can say this: I really enjoy learning about it and exploring its potential."
        ],
        linkedinLabel: "My Work History",
        linkedinHref: "https://www.linkedin.com/in/enielsen0001",
    },
    competencies: {
        label: "What I'm Good At",
        defaults: [
            {
                principle: "Front-End Development",
                description:
                    "Building fast, reusable pieces with React, Next.js, and Vue, with care for how things look and feel.",
            },
            {
                principle: "Design & User Experience",
                description:
                    "Planning how people move through an app, building clickable mockups in Figma, and organizing complicated information so it makes sense.",
            },
            {
                principle: "Back-End & Connections",
                description:
                    "Setting up reliable services behind the scenes and connecting apps to content systems and other tools without making a mess.",
            },
            {
                principle: "Sorting Out the Unknown",
                description:
                    "Taking a fuzzy idea or a messy old system and turning it into clear next steps and an early version to try.",
            },
            {
                principle: "Building to Last",
                description:
                    "Leaving behind tidy code and helpful notes so the next person can pick it up with confidence.",
            },
        ],
    },
    toolkit: {
        label: "My Toolbox",
        description: "The tools I reach for to take an idea all the way to a finished product.",
        categories: [
            {
                type: "Front-End",
                items: ["React", "Next.js", "Vue", "TypeScript", "JavaScript (ES6+)", "Tailwind CSS", "SCSS"]
            },
            {
                type: "Design & Planning",
                items: ["Figma", "Interface Design", "Wireframing", "User Flow Mapping", "Information Architecture"]
            },
            {
                type: "Back-End",
                items: ["Laravel", "PHP", "Node.js", "REST & GraphQL APIs", "Technical Documentation"]
            },
            {
                type: "Platforms & Content Tools",
                items: ["Google Workspace", "Add-ons & Plugins", "Scripts", "Sanity.io", "Shopify & Liquid", "WordPress", "Custom Headless Architecture"]
            }
        ]
    },
    identity: {
        title: "How I Like to Build",
        description: [
            "I believe good work comes from clear communication, honest conversations, and practical choices. I like it when people share what they know and solve problems together.",
                "I like getting people unstuck, writing down how things work, and building things that hold up in real life.",
                "I'm always looking for ways to improve my process, learn new tools, and find smarter solutions to recurring problems.",
            "Most importantly, I try to lead with curiosity and genuine enjoyment of the craft."
        ]
    },
    footer: {
        title: "Let's talk tech.",
        description:
            "Whether it's a tricky problem, a fun tool, or an idea you're working on, I'm happy to hear about it.",
        buttonText: "Connect on LinkedIn",
        buttonHref: "https://www.linkedin.com/in/enielsen0001",
    },
};

// New section for non-work projects and things you find interesting.
// It needs its own page (for example /notes) before it will show up.
export const notesContent = {
    header: {
        title: "Notes & Side Projects",
        description:
            "My corner for personal projects, experiments, and tech things I find interesting. Not everything here is polished or work related, and that's the fun of it.",
    },
    emptyState: "New things are on the way. Check back soon.",
};

export const contactContent = {
    header: {
        title: "Say Hello.",
        subtitle:
            "Have an idea, a tricky problem, or something cool to share? My inbox is open.",
    },
    main: {
        title: "Start a Conversation",
        description: [
            "Send me an email or connect on LinkedIn. I always enjoy talking with people who like building things.",
        ],
    },
    channels: [
        {
            label: "Email",
            value: "hello@erikanielsen.dev",
            href: "mailto:hello@erikanielsen.dev",
            type: "email",
            description: "For questions, ideas, or just to say hi.",
        },
        {
            label: "LinkedIn",
            value: "Connect with me",
            href: "https://www.linkedin.com/in/enielsen0001",
            type: "linkedin",
            description: "See my background and work history.",
        },
        {
            label: "GitHub",
            value: "See my code",
            href: "https://github.com/enielsen0001",
            type: "github",
            description: "Browse my projects, experiments, and code samples.",
        },
    ],
    sidebar: {
        consultation: {
            title: "What I Like to Build",
            text: "The kinds of things I enjoy:",
            items: [
                "Building user interfaces and design systems",
                "Connecting the front and back of an app",
                "Carefully updating old, fragile code",
                "Making internal tools and automating repeat tasks",
                "Writing add-ons, plugins, and scripts, especially for Google Workspace",
            ],
        },
        intake: {
            title: "Things I Love Talking About",
            text: "Always happy to swap ideas on:",
            items: [
                "Growing apps built with React, Vue, or Next.js",
                "Practical ways to clean up messy code",
                "Managing website content in flexible ways",
                "All things AI, from models to applications"
            ],
        },
    },
};

export const headerContent = {
    navigation: [
        { path: "/", label: "Home" },
        { path: "/work", label: "Work" },
        { path: "/about", label: "About" },
        { path: "/contact", label: "Contact" },
    ],
};

export const footerContent = {
    cta: {
        title: "Want to talk tech?",
        description:
            "I'm always glad to meet people building interesting things. Drop me a line anytime.",
        buttonText: "Reach Out",
        buttonHref: "/contact",
    },
    legal: {
        privacy: { name: "Privacy Policy", href: "/privacy" }
    },
    bottom: {
        brandName: "Erika Nielsen",
        tagline: "Yes, I was in a very black-and-white phase when I made this site.",
    },
};

export const privacyPolicyContent = {
    title: "Privacy Policy",
    lastUpdated: "July 2026",
    sections: [
        {
            heading: "1. Information I Collect",
            body: "I do not require you to provide any personal information to browse this website. However, I use third-party tracking software, specifically Google Analytics, to automatically collect certain non-personally identifiable information when you visit. This includes your IP address, browser type, operating system, referring URLs, device characteristics, and anonymized patterns of how you interact with these pages."
        },
        {
            heading: "2. How I Use Your Information",
            body: "The traffic data collected via Google Analytics is utilized strictly for performance monitoring, site optimization, and user experience enhancements. It helps me understand which case studies or technical posts are engaging to visitors and ensures the application runs smoothly across different devices. This data is aggregated and anonymized; I do not use it to identify individual users or cross-reference it with personal identities."
        },
        {
            heading: "3. Cookies and Tracking Technologies",
            body: "Google Analytics utilizes cookies, small text files placed on your device, to collect standard internet log data and visitor behavior patterns. You have the right to accept or refuse these cookies. Most web browsers automatically accept cookies, but you can typically modify your browser settings to decline them, or use a private browsing mode (like Incognito) if you prefer."
        },
        {
            heading: "4. Third-Party Data Sharing",
            body: "I do not sell, trade, or lease any data collected from this website to outside third parties. Data processing is handled entirely through Google's secure analytics infrastructure and is subject to Google's standard Privacy Policy and data protection terms."
        },
        {
            heading: "5. Contact Information",
            body: "If you have any questions regarding this privacy policy or the tracking metrics used on this application, feel free to reach out via my contact page."
        }
    ]
};