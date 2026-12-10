
"use strict";

/* ==========================================
   PORTFOLIO RECRUITER ASSISTANT
   Intelligent Hiring & Career Responses
========================================== */

(() => {

    const assistant = window.portfolioAssistant;

    if (!assistant) {

        console.error(
            "[Recruiter Assistant] Main engine not found."
        );

        return;

    }

    const originalAsk = assistant.ask.bind(assistant);

    /* ===== Recruiter Contact Links ===== */

    function contactLinks() {

        const contact = assistant.knowledge.contact;

        return [

            assistant.pageLink(
                "Send Email",
                `mailto:${contact.email}`
            ),

            assistant.pageLink(
                "Contact on WhatsApp",
                contact.whatsapp
            ),

            assistant.pageLink(
                "View LinkedIn",
                contact.linkedin
            )

        ];

    }

    /* ===== Resume Links ===== */

    function resumeLinks(category = null) {

        let resumes = assistant.knowledge.resumes;

        if (category) {

            resumes = resumes.filter(
                item => item.category === category
            );

        }

        return resumes.map(item =>

            assistant.pageLink(
                item.name,
                item.url
            )

        );

    }

    /* ===== Recruiter Response ===== */

    function reply(text, links = []) {

        return assistant.createResponse(

            text,

            links,

            "recruiter"

        );

    }

    /* ===== Python Developer Suitability ===== */

    function pythonDeveloper() {

        return reply(

            "Python Developer — Candidate Profile\n\n" +

            "Neeraj is an MCA graduate interested in " +
            "entry-level Python development opportunities.\n\n" +

            "Relevant Technical Skills:\n" +

            "• Python programming\n" +
            "• Object-oriented programming\n" +
            "• Flask framework\n" +
            "• Django basics\n" +
            "• SQL and MySQL\n" +
            "• Git and GitHub\n\n" +

            "Relevant Projects:\n" +

            "• CartNexa - Inventory Management System\n" +
            "• Deepfake Detection System\n\n" +

            "His academic and personal projects demonstrate " +
            "practical exposure to Python application development, " +
            "database integration and backend functionality.",

            [
                ...resumeLinks("Software Development"),

                assistant.pageLink(
                    "Explore Projects",
                    assistant.knowledge.navigation.projects
                ),

                ...contactLinks()
            ]

        );

    }

    /* ===== Software Developer Suitability ===== */

    function softwareDeveloper() {

        return reply(

            "Software Developer — Candidate Profile\n\n" +

            "Neeraj is an MCA graduate seeking entry-level " +
            "software development opportunities.\n\n" +

            "Relevant Technical Skills:\n" +

            "• Python\n" +
            "• HTML, CSS and JavaScript\n" +
            "• Flask and Django basics\n" +
            "• SQL and MySQL\n" +
            "• Git and GitHub\n" +
            "• Problem solving\n\n" +

            "Relevant Projects:\n" +

            "• CartNexa - Inventory Management System\n" +
            "• Deepfake Detection System\n" +
            "• Rail Pass Management System\n\n" +

            "His project experience includes web application " +
            "development, relational databases and software functionality.",

            [
                ...resumeLinks("Software Development"),

                assistant.pageLink(
                    "View Projects",
                    assistant.knowledge.navigation.projects
                ),

                ...contactLinks()
            ]

        );

    }

    /* ===== Data Analyst Suitability ===== */

    function dataAnalyst() {

        return reply(

            "Data Analyst — Candidate Profile\n\n" +

            "Neeraj is an MCA graduate interested in " +
            "data analytics and business intelligence opportunities.\n\n" +

            "Relevant Technical Skills:\n" +

            "• SQL and MySQL\n" +
            "• Microsoft Excel\n" +
            "• Power BI and DAX\n" +
            "• Python, Pandas and NumPy\n" +
            "• Data cleaning\n" +
            "• Data visualization\n" +
            "• Dashboard development\n\n" +

            "Relevant Projects:\n" +

            "• E-Commerce Sales and Business Analytics\n" +
            "• EV Market Analysis\n" +
            "• Free Fire Gaming Intelligence and Performance Analytics (In Progress)\n\n" +

            "His analytics projects demonstrate practical " +
            "exposure to data preparation, SQL analysis, " +
            "business reporting and interactive dashboards.",

            [
                ...resumeLinks("Data Analytics"),

                assistant.pageLink(
                    "View Analytics Projects",
                    assistant.knowledge.navigation.projects
                ),

                ...contactLinks()
            ]

        );

    }

    /* ===== Why Should We Hire Him? ===== */

    function hiringSuitability() {

        return reply(

            "Why Consider Neeraj for an Entry-Level Role?\n\n" +

            "• MCA graduate with a technical academic background.\n\n" +

            "• Practical project experience in software development " +
            "and data analytics.\n\n" +

            "• Knowledge of Python, SQL, MySQL, Power BI and Excel.\n\n" +

            "• Strong interest in problem solving, analytical thinking " +
            "and continuous learning.\n\n" +

            "• Willingness to develop new technical skills and " +
            "adapt to professional requirements.\n\n" +

            "His suitability for a specific position can be " +
            "evaluated through an interview or technical assessment.",

            [
                ...resumeLinks(),

                assistant.pageLink(
                    "Professional Strengths",
                    assistant.knowledge.navigation.strengths
                ),

                ...contactLinks()
            ]

        );

    }

    /* ===== Professional Experience ===== */

    function experienceResponse() {

        return reply(

            "Professional Experience\n\n" +

            "Neeraj is a fresher and an MCA graduate.\n\n" +

            "His practical experience includes academic projects, " +
            "personal projects and technical internship or training tasks.\n\n" +

            "Areas of Project Experience:\n" +

            "• Python application development\n" +
            "• Web development\n" +
            "• Database management\n" +
            "• SQL data analysis\n" +
            "• Power BI dashboards\n" +
            "• Business reporting\n\n" +

            "This project experience is not presented as " +
            "full-time professional employment.",

            [
                assistant.pageLink(
                    "View Projects",
                    assistant.knowledge.navigation.projects
                ),

                assistant.pageLink(
                    "View Certificates",
                    assistant.knowledge.navigation.certificates
                ),

                ...resumeLinks()
            ]

        );

    }

    /* ===== Salary Enquiries ===== */

    function salaryResponse() {

        return reply(

            "Salary Expectations\n\n" +

            "Salary expectations can be discussed directly with " +
            "Neeraj based on the job role, responsibilities, " +
            "location and company compensation structure.\n\n" +

            "Please contact him for further discussion.",

            contactLinks()

        );

    }

    /* ===== Joining Availability ===== */

    function joiningResponse() {

        return reply(

            "Joining Availability\n\n" +

            "Neeraj is a fresher interested in suitable " +
            "entry-level career opportunities.\n\n" +

            "Please contact him directly to confirm his " +
            "current availability, joining date and notice period.",

            contactLinks()

        );

    }

    /* ===== Location and Relocation ===== */

    function locationResponse() {

        return reply(

            "Job Location and Relocation\n\n" +

            "Neeraj is based in Karnataka, India.\n\n" +

            "Preferred work location, relocation availability " +
            "and work arrangements can be discussed directly " +
            "with him according to the job requirements.",

            contactLinks()

        );

    }

    /* ===== Work Arrangement ===== */

    function workArrangement() {

        return reply(

            "Work Arrangement\n\n" +

            "For office-based, remote, hybrid, rotational shift " +
            "or other work arrangements, please contact Neeraj " +
            "directly to confirm his current preferences " +
            "and availability.",

            contactLinks()

        );

    }

    /* ===== Interview Scheduling ===== */

    function interviewResponse() {

        return reply(

            "Interview and Recruitment Enquiry\n\n" +

            "Thank you for considering Neeraj for a career opportunity.\n\n" +

            "Please share the following details when contacting him:\n\n" +

            "• Company name\n" +
            "• Job title\n" +
            "• Job description\n" +
            "• Work location\n" +
            "• Interview date and time\n" +
            "• Interview mode\n\n" +

            "You can connect directly through email or WhatsApp.",

            contactLinks()

        );

    }

    /* ===== Job Opportunity ===== */

    function opportunityResponse() {

        return reply(

            "Career Opportunities\n\n" +

            "Neeraj is interested in entry-level opportunities " +
            "in the following roles:\n\n" +

            assistant.formatList(
                assistant.knowledge.career.preferred_roles
            ) +

            "\n\nRecruiters can share suitable job descriptions " +
            "and hiring requirements through the contact options below.",

            [
                ...resumeLinks(),

                ...contactLinks()
            ]

        );

    }

    /* ===== Resume Recommendation ===== */

    function recommendResume(message) {

        if (
            assistant.matches(message, [
                "data analyst",
                "data analytics",
                "business intelligence",
                "power bi"
            ])
        ) {

            return reply(

                "For Data Analyst or Business Intelligence roles, " +
                "the Data Analyst Resume is the relevant choice.\n\n" +

                "It focuses on SQL, Excel, Power BI, data analysis " +
                "and analytics projects.",

                resumeLinks("Data Analytics")

            );

        }

        if (
            assistant.matches(message, [
                "python",
                "software",
                "backend",
                "developer"
            ])
        ) {

            return reply(

                "For Python Developer, Software Developer or " +
                "Backend Developer roles, the Software Developer " +
                "Resume is the relevant choice.\n\n" +

                "It focuses on programming, web development, " +
                "database management and software projects.",

                resumeLinks("Software Development")

            );

        }

        return reply(

            "Two professional resumes are available:\n\n" +

            "1. Software Developer Resume\n" +
            "Suitable for Python and software development roles.\n\n" +

            "2. Data Analyst Resume\n" +
            "Suitable for data analytics and business intelligence roles.\n\n" +

            "Please select the resume relevant to your hiring requirements.",

            resumeLinks()

        );

    }

    /* ===== Recruiter Question Recognition ===== */

    function recognizeRecruiterQuestion(message) {

        const matches = keywords =>
            assistant.matches(message, keywords);

        /* Salary */

        if (matches([
            "salary",
            "expected ctc",
            "compensation",
            "salary expectation",
            "package"
        ])) {
            return salaryResponse();
        }

        /* Joining Availability */

        if (matches([
            "notice period",
            "joining date",
            "immediate joiner",
            "when can he join",
            "available to join",
            "joining availability"
        ])) {
            return joiningResponse();
        }

        /* Relocation */

        if (matches([
            "relocate",
            "relocation",
            "preferred location",
            "job location",
            "where is he based"
        ])) {
            return locationResponse();
        }

        /* Work Arrangements */

        if (matches([
            "remote work",
            "work from home",
            "hybrid work",
            "work from office",
            "night shift",
            "rotational shift",
            "work arrangement"
        ])) {
            return workArrangement();
        }

        /* Interview */

        if (matches([
            "schedule interview",
            "schedule an interview",
            "arrange an interview",
            "interview availability",
            "conduct interview",
            "contact for interview"
        ])) {
            return interviewResponse();
        }

        /* Resume Recommendation */

        if (matches([
            "which resume",
            "recommend resume",
            "recommend a resume",
            "suitable resume",
            "best resume"
        ])) {
            return recommendResume(message);
        }

        /* Role Suitability */

        const suitabilityQuestion = matches([
            "suitable",
            "eligible",
            "qualified",
            "fit for",
            "candidate for",
            "consider him for",
            "hire him as"
        ]);

        if (suitabilityQuestion) {

            if (matches([
                "data analyst",
                "data analytics",
                "business intelligence",
                "power bi developer"
            ])) {
                return dataAnalyst();
            }

            if (matches([
                "python developer",
                "python development",
                "backend developer"
            ])) {
                return pythonDeveloper();
            }

            if (matches([
                "software developer",
                "software engineer",
                "full stack developer",
                "software development"
            ])) {
                return softwareDeveloper();
            }

        }

        /* Hiring Suitability */

        if (matches([
            "why should we hire",
            "why hire",
            "why should i hire",
            "why consider",
            "what makes him suitable"
        ])) {
            return hiringSuitability();
        }

        /* Experience */

        if (matches([
            "work experience",
            "professional experience",
            "years of experience",
            "previous employment",
            "experienced or fresher",
            "is he a fresher",
            "industry experience"
        ])) {
            return experienceResponse();
        }

        /* Job Opportunities */

        if (matches([
            "job opportunity",
            "job opportunities",
            "job opening",
            "job offer",
            "hiring enquiry",
            "hiring inquiry",
            "career opportunity",
            "recruitment opportunity"
        ])) {
            return opportunityResponse();
        }

        return null;

    }

    /* ===== Extend Existing Assistant ===== */

    assistant.ask = async function(input) {

        if (!assistant.isReady) {

            return originalAsk(input);

        }

        const message = assistant.normalize(
            String(input || "").slice(0, 500)
        );

        const recruiterResponse =
            recognizeRecruiterQuestion(message);

        if (recruiterResponse) {

            return recruiterResponse;

        }

        return originalAsk(input);

    };

    console.log(
        "[Recruiter Assistant] Initialized successfully."
    );

})();
