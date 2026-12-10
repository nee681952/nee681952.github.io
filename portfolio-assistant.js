
"use strict";

/* ==========================================
   INTELLIGENT PORTFOLIO ASSISTANT
   Version: 1.0.0
   No API Key Required
========================================== */

class PortfolioAssistant {

    constructor() {

        this.knowledge = null;
        this.isReady = false;
        this.lastTopic = null;

    }

    /* ===== Load Knowledge Base ===== */

    async initialize() {

        try {

            const response = await fetch(
                "./portfolio-knowledge.json"
            );

            if (!response.ok) {
                throw new Error(
                    "Unable to load knowledge base."
                );
            }

            this.knowledge = await response.json();

            this.isReady = true;

            console.log(
                "[Portfolio Assistant] Initialized successfully."
            );

            return true;

        } catch (error) {

            console.error(
                "[Portfolio Assistant]", error
            );

            this.isReady = false;

            return false;

        }

    }

    /* ===== Normalize User Input ===== */

    normalize(text) {

        return String(text || "")
            .toLowerCase()
            .normalize("NFKC")
            .replace(/[^a-z0-9\s]/g, " ")
            .replace(/\s+/g, " ")
            .trim();

    }

    /* ===== Spelling Similarity ===== */

    editDistance(first, second) {

        const matrix = Array.from(
            { length: first.length + 1 },
            () => Array(second.length + 1).fill(0)
        );

        for (let i = 0; i <= first.length; i++) {
            matrix[i][0] = i;
        }

        for (let j = 0; j <= second.length; j++) {
            matrix[0][j] = j;
        }

        for (let i = 1; i <= first.length; i++) {

            for (let j = 1; j <= second.length; j++) {

                const cost =
                    first[i - 1] === second[j - 1]
                        ? 0 : 1;

                matrix[i][j] = Math.min(

                    matrix[i - 1][j] + 1,

                    matrix[i][j - 1] + 1,

                    matrix[i - 1][j - 1] + cost

                );

            }

        }

        return matrix[first.length][second.length];

    }

    /* ===== Intelligent Keyword Matching ===== */

    matches(message, keywords) {

        const normalized = this.normalize(message);

        const words = normalized.split(" ");

        return keywords.some(keyword => {

            const target = this.normalize(keyword);

            if (!target) return false;

            if (
                ` ${normalized} `.includes(
                    ` ${target} `
                )
            ) {
                return true;
            }

            if (
                target.length < 5 ||
                target.includes(" ")
            ) {
                return false;
            }

            return words.some(word => {

                if (word.length < 4) {
                    return false;
                }

                return this.editDistance(
                    word, target
                ) <= 1;

            });

        });

    }

    /* ===== Standard Response Format ===== */

    createResponse(text, links = [], topic = null) {

        if (topic) {
            this.lastTopic = topic;
        }

        return {

            text: text,

            links: links,

            topic: topic

        };

    }

    /* ===== Create Navigation Link ===== */

    pageLink(label, destination) {

        return {

            label: label,

            url: destination,

            newTab: !destination.startsWith(
                "index.html"
            )

        };

    }

    /* ===== Format List ===== */

    formatList(items) {

        return items
            .map(item => `• ${item}`)
            .join("\n");

    }

    /* ===== Introduction Response ===== */

    getIntroduction() {

        const profile = this.knowledge.profile;

        return this.createResponse(

            `${profile.name} is an MCA graduate and a fresher interested in Software Development, Python Development and Data Analytics.\n\n` +

            `${profile.summary}\n\n` +

            `Career interests:\n` +

            this.formatList(profile.career_interests),

            [
                this.pageLink(
                    "About Me",
                    this.knowledge.navigation.about
                )
            ],

            "about"

        );

    }

    /* ===== Skills Response ===== */

    getSkills() {

        const skills = this.knowledge.skills;

        return this.createResponse(

            `Technical Skills\n\n` +

            `Programming:\n` +
            skills.programming.join(", ") +

            `\n\nWeb Development:\n` +
            skills.web_development.join(", ") +

            `\n\nDatabase Management:\n` +
            skills.database_management.join(", ") +

            `\n\nData Analytics:\n` +
            skills.data_analytics.join(", ") +

            `\n\nBusiness Intelligence:\n` +
            skills.business_intelligence.join(", ") +

            `\n\nSpreadsheet Analysis:\n` +
            skills.spreadsheet_analysis.join(", "),

            [
                this.pageLink(
                    "View Skills",
                    this.knowledge.navigation.skills
                ),

                this.pageLink(
                    "Tools & Technologies",
                    this.knowledge.navigation.tools
                )
            ],

            "skills"

        );

    }

    /* ===== Specific Skill Response ===== */

    getSpecificSkill(message) {

        const skills = this.knowledge.skills;

        const categories = {

            programming: "Programming",

            web_development: "Web Development",

            database_management: "Database Management",

            data_analytics: "Data Analytics",

            business_intelligence: "Business Intelligence",

            spreadsheet_analysis: "Spreadsheet Analysis",

            developer_tools: "Developer Tools",

            additional_tools: "Additional Tools"

        };

        const matched = [];

        for (const [category, items]
            of Object.entries(skills)) {

            for (const skill of items) {

                if (this.matches(message, [skill])) {

                    matched.push({
                        skill,
                        category: categories[category]
                    });

                }

            }

        }

        if (!matched.length) {
            return null;
        }

        const unique = [
            ...new Set(
                matched.map(item => item.skill)
            )
        ];

        return this.createResponse(

            `Neeraj's listed skills include ${unique.join(", ")}.\n\n` +

            `You can explore his technical skills and related projects for more information.`,

            [
                this.pageLink(
                    "View Technical Skills",
                    this.knowledge.navigation.skills
                ),

                this.pageLink(
                    "Explore Projects",
                    this.knowledge.navigation.projects
                )
            ],

            "skills"

        );

    }

    /* ===== Projects Response ===== */

    getProjects() {

        const projects = this.knowledge.projects;

        const projectList = projects.map(
            (project, index) =>

                `${index + 1}. ${project.name}\n` +

                `Category: ${project.category}`

        ).join("\n\n");

        return this.createResponse(

            `Featured Portfolio Projects\n\n` +

            projectList +

            `\n\nAsk me about a specific project to learn more.`,

            [
                this.pageLink(
                    "View All Projects",
                    this.knowledge.navigation.projects
                )
            ],

            "projects"

        );

    }

    /* ===== Individual Project Response ===== */

    getProjectDetails(project) {

        return this.createResponse(

            `${project.name}\n\n` +

            `Category: ${project.category}\n\n` +

            `${project.description}\n\n` +

            `Technologies Used:\n` +

            project.technologies.join(", ") +

            `\n\nKey Features:\n` +

            this.formatList(project.features || []),

            [
                this.pageLink(
                    "Explore Projects",
                    this.knowledge.navigation.projects
                ),

                this.pageLink(
                    "Visit GitHub",
                    this.knowledge.contact.github
                )
            ],

            project.id

        );

    }

    /* ===== Identify Individual Project ===== */

    findProject(message) {

        const projects = this.knowledge.projects;

        const normalized = this.normalize(message);

        for (const project of projects) {

            if (
                normalized.includes(
                    this.normalize(project.name)
                )
            ) {
                return project;
            }

        }

        const aliases = {

            deepfake: [
                "deepfake",
                "deep fake",
                "fake face detection"
            ],

            cartnexa: [
                "cartnexa",
                "inventory management",
                "stock management"
            ],

            ecommerce: [
                "ecommerce analytics",
                "e commerce sales",
                "sales analytics",
                "rfm analysis"
            ],

            "ev-market": [
                "ev market",
                "electric vehicle",
                "ev analysis"
            ],

            "rail-pass": [
                "rail pass",
                "railway pass",
                "student pass"
            ]

        };

        return projects.find(project =>

            this.matches(
                message,
                aliases[project.id] || []
            )

        ) || null;

    }

    /* ===== Education Response ===== */

    getEducation() {

        const education = this.knowledge.education;

        const details = education.map(item =>

            `${item.degree} (${item.short_name})\n` +

            `${item.institution}\n` +

            `Duration: ${item.start_year} - ${item.end_year}\n` +

            `CGPA: ${item.cgpa}`

        ).join("\n\n");

        return this.createResponse(

            `Educational Qualifications\n\n${details}`,

            [
                this.pageLink(
                    "View Education",
                    this.knowledge.navigation.education
                )
            ],

            "education"

        );

    }

    /* ===== Resume Response ===== */

    getResume(message) {

        const resumes = this.knowledge.resumes;

        let selected = resumes;

        if (
            this.matches(message, [
                "data analyst",
                "data analytics"
            ])
        ) {

            selected = resumes.filter(item =>
                item.category === "Data Analytics"
            );

        } else if (
            this.matches(message, [
                "software",
                "python",
                "developer"
            ])
        ) {

            selected = resumes.filter(item =>
                item.category === "Software Development"
            );

        }

        return this.createResponse(

            `You can view the following professional resume${selected.length > 1 ? "s" : ""}:\n\n` +

            this.formatList(
                selected.map(item => item.name)
            ),

            selected.map(item =>
                this.pageLink(item.name, item.url)
            ),

            "resume"

        );

    }

    /* ===== Career Response ===== */

    getCareer() {

        const career = this.knowledge.career;

        return this.createResponse(

            `Professional Status: ${career.experience_level}\n\n` +

            `Preferred Job Roles:\n` +

            this.formatList(career.preferred_roles) +

            `\n\nAreas of Interest:\n` +

            this.formatList(career.interests),

            [
                this.pageLink(
                    "View Resume",
                    this.knowledge.navigation.resume
                ),

                this.pageLink(
                    "Contact Neeraj",
                    this.knowledge.navigation.contact
                )
            ],

            "career"

        );

    }

    /* ===== Certifications Response ===== */

    getCertificates() {

        return this.createResponse(

            `Selected Certifications\n\n` +

            this.formatList(
                this.knowledge.certifications.items
            ) +

            `\n\nVisit the Certificates page to explore the complete collection.`,

            [
                this.pageLink(
                    "View Certificates",
                    this.knowledge.navigation.certificates
                )
            ],

            "certificates"

        );

    }

    /* ===== Workshops Response ===== */

    getWorkshops() {

        const workshops = this.knowledge.workshops;

        return this.createResponse(

            `Workshops & Events\n\n` +

            workshops.map(item =>

                `${item.name}\n${item.institution}`

            ).join("\n\n"),

            [
                this.pageLink(
                    "View Workshops & Events",
                    this.knowledge.navigation.workshops
                )
            ],

            "workshops"

        );

    }

    /* ===== Professional Strengths ===== */

    getStrengths() {

        return this.createResponse(

            `Professional Strengths\n\n` +

            this.formatList(
                this.knowledge.professional_strengths
            ),

            [
                this.pageLink(
                    "View Professional Strengths",
                    this.knowledge.navigation.strengths
                )
            ],

            "strengths"

        );

    }

    /* ===== Achievements Response ===== */

    getAchievements() {

        return this.createResponse(

            `Achievements & Highlights\n\n` +

            this.formatList(
                this.knowledge.achievements
            ),

            [
                this.pageLink(
                    "View Highlights",
                    this.knowledge.navigation.highlights
                )
            ],

            "highlights"

        );

    }

    /* ===== Tools Response ===== */

    getTools() {

        const skills = this.knowledge.skills;

        return this.createResponse(

            `Development Tools:\n` +

            this.formatList(skills.developer_tools) +

            `\n\nAnalytics Tools:\n` +

            this.formatList([
                "Power BI",
                "Microsoft Excel",
                "Pandas",
                "NumPy",
                "MySQL"
            ]),

            [
                this.pageLink(
                    "Tools & Technologies",
                    this.knowledge.navigation.tools
                )
            ],

            "tools"

        );

    }

    /* ===== Contact Response ===== */

    getContact() {

        const contact = this.knowledge.contact;

        return this.createResponse(

            `You can connect with Neeraj through the following channels:\n\n` +

            `Email: ${contact.email}\n\n` +

            `WhatsApp, LinkedIn and GitHub are also available.`,

            [
                this.pageLink(
                    "Send Email",
                    `mailto:${contact.email}`
                ),

                this.pageLink(
                    "Open WhatsApp",
                    contact.whatsapp
                ),

                this.pageLink(
                    "LinkedIn",
                    contact.linkedin
                ),

                this.pageLink(
                    "GitHub",
                    contact.github
                )
            ],

            "contact"

        );

    }

    /* ===== Ongoing Projects ===== */

    getOngoingProjects() {

        const projects =
            this.knowledge.ongoing_projects || [];

        return this.createResponse(

            `Ongoing Projects\n\n` +

            projects.map(project =>

                `${project.name}\n\n` +

                `Status: ${project.status}\n\n` +

                `${project.description}\n\n` +

                `Technologies: ${project.technologies.join(", ")}`

            ).join("\n\n"),

            [],

            "ongoing_projects"

        );

    }

    /* ===== Navigation Assistant ===== */

    getNavigation(message) {

        const navigation = this.knowledge.navigation;

        const pages = {

            home: ["home", "homepage"],

            about: ["about", "about me"],

            skills: ["skills"],

            projects: ["projects"],

            resume: ["resume"],

            contact: ["contact"],

            education: ["education"],

            tools: ["tools", "technologies"],

            strengths: ["strengths"],

            playground: [
                "playground",
                "coding playground"
            ],

            terminal: [
                "terminal",
                "portfolio terminal"
            ],

            certificates: [
                "certificates",
                "certifications"
            ],

            workshops: [
                "workshops",
                "events"
            ],

            highlights: ["highlights"],

            faq: ["faq"]

        };

        for (const [page, keywords]
            of Object.entries(pages)) {

            if (this.matches(message, keywords)) {

                return this.createResponse(

                    `You can open the ${page} page using the link below.`,

                    [
                        this.pageLink(
                            `Open ${page.charAt(0).toUpperCase() + page.slice(1)}`,
                            navigation[page]
                        )
                    ],

                    page

                );

            }

        }

        return null;

    }

    /* ===== Main Question Recognition Engine ===== */

    async ask(input) {

        if (!this.isReady) {

            return this.createResponse(

                "The Portfolio Assistant is currently unavailable. Please refresh the page and try again."

            );

        }

        const message = this.normalize(
            String(input || "").slice(0, 500)
        );

        if (!message) {

            return this.createResponse(
                "Please enter a question."
            );

        }

        /* Greetings */

        if (
            /^(hi|hello|hey|good morning|good afternoon|good evening)$/
                .test(message)
        ) {

            return this.createResponse(
                this.knowledge.assistant.welcome
            );

        }

        /* Appreciation */

        if (
            /^(thanks|thank you|thank you so much|thanks a lot|great|awesome)$/
                .test(message)
        ) {

            return this.createResponse(

                "You're welcome! Feel free to ask me anything else about the portfolio."

            );

        }

        /* Assistant Information */

        if (
            this.matches(message, [
                "who are you",
                "what are you",
                "are you ai",
                "how do you work"
            ])
        ) {

            return this.createResponse(

                "I am an intelligent portfolio assistant powered by JavaScript and a structured knowledge base. I answer questions about Neeraj's professional profile without using paid AI APIs."

            );

        }

        /* Resume Requests */

        if (
            this.matches(message, [
                "resume",
                "cv",
                "curriculum vitae"
            ])
        ) {
            return this.getResume(message);
        }

        /* Page Navigation */

        if (
            this.matches(message, [
                "open",
                "navigate",
                "go to",
                "take me to",
                "visit"
            ])
        ) {

            const navigation =
                this.getNavigation(message);

            if (navigation) {
                return navigation;
            }

        }

        /* Ongoing Projects */

        if (
            this.matches(message, [
                "free fire",
                "ongoing project",
                "current project",
                "gaming analytics"
            ])
        ) {
            return this.getOngoingProjects();
        }

        /* Individual Project */

        const project = this.findProject(message);

        if (project) {
            return this.getProjectDetails(project);
        }

        /* Contact */

        if (
            this.matches(message, [
                "contact",
                "email",
                "phone",
                "whatsapp",
                "linkedin",
                "github",
                "reach him"
            ])
        ) {
            return this.getContact();
        }

        /* Education */

        if (
            this.matches(message, [
                "education",
                "qualification",
                "degree",
                "college",
                "university",
                "cgpa",
                "mca",
                "bca",
                "academic"
            ])
        ) {
            return this.getEducation();
        }

        /* Certificates */

        if (
            this.matches(message, [
                "certificate",
                "certificates",
                "certification",
                "certifications"
            ])
        ) {
            return this.getCertificates();
        }

        /* Workshops */

        if (
            this.matches(message, [
                "workshop",
                "workshops",
                "events"
            ])
        ) {
            return this.getWorkshops();
        }

        /* Professional Strengths */

        if (
            this.matches(message, [
                "strength",
                "strengths",
                "soft skills",
                "personal qualities"
            ])
        ) {
            return this.getStrengths();
        }

        /* Achievements */

        if (
            this.matches(message, [
                "achievement",
                "achievements",
                "highlights",
                "awards",
                "volunteer"
            ])
        ) {
            return this.getAchievements();
        }

        /* Career Information */

        if (
            this.matches(message, [
                "job",
                "career",
                "hire",
                "hiring",
                "recruitment",
                "fresher",
                "experience",
                "opportunity",
                "opportunities",
                "job roles"
            ])
        ) {
            return this.getCareer();
        }

        /* General Projects */

        if (
            this.matches(message, [
                "project",
                "projects",
                "applications",
                "portfolio projects"
            ])
        ) {
            return this.getProjects();
        }

        /* Tools */

        if (
            this.matches(message, [
                "tools",
                "technologies",
                "development tools",
                "software tools"
            ])
        ) {
            return this.getTools();
        }

        /* Specific Technical Skills */

        const skillResponse =
            this.getSpecificSkill(message);

        if (skillResponse) {
            return skillResponse;
        }

        /* General Skills */

        if (
            this.matches(message, [
                "skill",
                "skills",
                "technical skills",
                "programming languages"
            ])
        ) {
            return this.getSkills();
        }

        /* Introduction */

        if (
            this.matches(message, [
                "about",
                "introduce",
                "introduction",
                "who is neeraj",
                "tell me about neeraj",
                "profile",
                "background"
            ])
        ) {
            return this.getIntroduction();
        }

        /* Interactive Features */

        if (
            this.matches(message, [
                "playground",
                "terminal",
                "faq"
            ])
        ) {

            const navigation =
                this.getNavigation(message);

            if (navigation) {
                return navigation;
            }

        }

        /* Context-Based Follow-up */

        if (
            this.matches(message, [
                "tell me more",
                "more details",
                "explain more"
            ])
        ) {

            const previousProject =
                this.knowledge.projects.find(
                    item => item.id === this.lastTopic
                );

            if (previousProject) {

                return this.getProjectDetails(
                    previousProject
                );

            }

            if (this.lastTopic === "skills") {
                return this.getSkills();
            }

            if (this.lastTopic === "projects") {
                return this.getProjects();
            }

            if (this.lastTopic === "education") {
                return this.getEducation();
            }

        }

        /* Unknown Question */

        return this.createResponse(

            this.knowledge.assistant.fallback,

            [
                this.pageLink(
                    "Contact Neeraj",
                    this.knowledge.navigation.contact
                )
            ]

        );

    }

}

/* ===== Initialize Portfolio Assistant ===== */

window.portfolioAssistant =
    new PortfolioAssistant();

window.portfolioAssistantReady =
    window.portfolioAssistant.initialize();
