
"use strict";

/* =====================================
   INTERACTIVE PORTFOLIO TERMINAL
===================================== */

(() => {

    const terminal = document.getElementById("terminal");

    if (!terminal) return;


    /* ===== Terminal Elements ===== */

    const screen = document.getElementById("terminalScreen");

    const output = document.getElementById("terminalOutput");

    const input = document.getElementById("terminalInput");

    const form = document.getElementById("terminalForm");

    const clearButton = document.getElementById("terminalClear");

    const quickButtons = terminal.querySelectorAll("[data-command]");

    const welcome = terminal.querySelector(".terminal-welcome");


    /* ===== Terminal State ===== */

    const commandHistory = [];

    let historyIndex = 0;

    let currentDraft = "";

    let animationTimers = new Set();

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


    /* ===== Available Sections ===== */

    const sections = {

        home: "home",

        about: "about",

        education: "education.html",

        skills: "skills",

        tools: "tools.html",

        strengths: "strengths.html",

        projects: "projects",

        playground: "playground.html",

        terminal: "terminal.html",

        certificates: "certifications.html",

        workshops: "workshops-events.html",

        highlights: "highlights.html",

        faq: "faq.html",

        resume: "resume",

        contact: "contact"

    };


    /* ===== Scroll Terminal ===== */

    function scrollToBottom() {

        screen.scrollTop = screen.scrollHeight;

    }


    /* ===== Focus Input ===== */

    function focusInput() {

        input.focus({ preventScroll: true });

    }


    /* ===== Create Command Entry ===== */

    function createEntry(command) {

        const entry = document.createElement("div");

        entry.className = "terminal-entry";

        const commandLine = document.createElement("div");

        commandLine.className = "terminal-command-line";

        commandLine.textContent =
            "visitor@portfolio:~$ " + command;

        const response = document.createElement("div");

        response.className = "terminal-response";

        entry.appendChild(commandLine);

        entry.appendChild(response);

        output.appendChild(entry);

        while (output.children.length > 100) {

            output.firstElementChild.remove();

        }

        return response;

    }


    /* ===== Typing Animation ===== */

    function typeResponse(element, message) {

        if (reducedMotion.matches) {

            element.textContent = message;

            scrollToBottom();

            return;

        }

        let index = 0;

        const timer = setInterval(() => {

            if (!element.isConnected) {

                clearInterval(timer);

                animationTimers.delete(timer);

                return;

            }

            index += 8;

            element.textContent =
                message.slice(0, index);

            scrollToBottom();

            if (index >= message.length) {

                clearInterval(timer);

                animationTimers.delete(timer);

            }

        }, 12);

        animationTimers.add(timer);

    }


    /* ===== Display Response ===== */

    function printResponse(
        command,
        message,
        type = ""
    ) {

        const response = createEntry(command);

        if (type) {

            response.classList.add(type);

        }

        typeResponse(response, message);

        scrollToBottom();

    }


    /* ===== Display Clickable Links ===== */

    function printLinks(command, message, links) {

        const response = createEntry(command);

        const description = document.createElement("div");

        description.textContent = message;

        response.appendChild(description);

        links.forEach(item => {

            const line = document.createElement("div");

            const link = document.createElement("a");

            link.textContent = item.label;

            link.href = item.url;

            if (item.external) {

                link.target = "_blank";

                link.rel = "noopener noreferrer";

            }

            line.appendChild(link);

            response.appendChild(line);

        });

        scrollToBottom();

    }


    /* ===== Clear Terminal ===== */

    function clearTerminal() {

        animationTimers.forEach(timer => {

            clearInterval(timer);

        });

        animationTimers.clear();

        output.replaceChildren();

        if (welcome) {

            welcome.hidden = true;

        }

        input.value = "";

        scrollToBottom();

        focusInput();

    }


    /* ===== Navigate to Section ===== */

    
function navigateToSection(sectionName) {

    const name = String(sectionName || "")
        .trim()
        .toLowerCase();

    if (!Object.hasOwn(sections, name)) {

        return `Section not found: ${name || "(empty)"}
Type "sections" to view available sections.`;

    }

    const destination = sections[name];

    if (name === "terminal") {

        return "You are already on the Portfolio Terminal page.";

    }

    const mainSections = [

        "home",
        "about",
        "skills",
        "projects",
        "resume",
        "contact"

    ];

    if (mainSections.includes(name)) {

        window.location.href = destination;

        return `Navigating to ${name}...`;

    }

    window.open(
        destination,
        "_blank",
        "noopener,noreferrer"
    );

    return `Opening ${name} in a new browser tab...`;

}


    /* ===== Command Execution ===== */

    function executeCommand(rawCommand) {

        const command = rawCommand.trim();

        if (!command) return;

        commandHistory.push(command);

        if (commandHistory.length > 100) {

            commandHistory.shift();

        }

        historyIndex = commandHistory.length;

        currentDraft = "";

        input.value = "";

        const parts = command.toLowerCase().split(/\s+/);

        const action = parts[0];

        const argument = parts.slice(1).join(" ");


        switch (action) {


            /* ===== Help ===== */

            case "help":

                printResponse(command,

`AVAILABLE COMMANDS
----------------------------------------

help        Show available commands
about       View professional introduction
skills      View technical skills
projects    Explore portfolio projects
education   View academic qualifications
tools       View development tools
strengths   View professional strengths
resume      Access professional resumes
contact     View contact options
github      Visit GitHub profile
certificates View certifications
workshops   View workshops and events
whoami      Display current visitor
date        Display current date and time
sections    List available sections
goto        Navigate to a section
history     View command history
clear       Clear terminal screen
version     Display terminal version

Example:
goto projects
goto playground

Keyboard Shortcuts:
Enter       Execute command
Up Arrow    Previous command
Down Arrow  Next command
Ctrl + L    Clear terminal
Tab         Command autocomplete`

                );

                break;


            /* ===== About ===== */

            case "about":

                printResponse(command,

`ABOUT ME
----------------------------------------

I am an MCA graduate with a strong
interest in software development,
Python programming and data analytics.

I enjoy building practical applications,
working with databases and transforming
data into meaningful business insights.

Career Focus:
- Software Development
- Python Development
- Data Analytics

Current Status:
Fresher | Open to career opportunities`

                );

                break;


            /* ===== Skills ===== */

            case "skills":

                printResponse(command,

`TECHNICAL SKILLS
----------------------------------------

Programming:
  Python, SQL, JavaScript

Web Development:
  HTML, CSS, Flask, Django (Basics)

Databases:
  MySQL

Data Analytics:
  Power BI, MS Excel, Pandas, NumPy

Developer Tools:
  Git, GitHub, VS Code, PyCharm

Core Concepts:
  Object-Oriented Programming
  Database Management
  Data Cleaning
  Data Visualization
  Problem Solving`

                );

                break;


            /* ===== Projects ===== */

            case "projects":

                printLinks(command,

`PORTFOLIO PROJECTS
----------------------------------------

01. CartNexa
    Inventory Management System

02. Deepfake Detection
    Real vs AI-Generated Faces

03. Rail Pass Management System

04. E-Commerce Sales & Business Analytics

05. EV Market Analysis

Explore project descriptions and technologies:
`,

                    [

                        {
                            label: "View All Projects",
                            url: "#projects"
                        },

                        {
                            label: "Explore GitHub Repositories",
                            url: "https://github.com/nee681952",
                            external: true
                        }

                    ]

                );

                break;


            /* ===== Education ===== */

            case "education":

                printResponse(command,

`ACADEMIC QUALIFICATIONS
----------------------------------------

Master of Computer Applications (MCA)
Bapuji Institute of Engineering and Technology
Davangere, Karnataka
2024 - 2026
CGPA: 8.46

Bachelor of Computer Applications (BCA)
Veerashaiva Degree College
Ballari, Karnataka
2021 - 2024
CGPA: 8.31`

                );

                break;


            /* ===== Tools ===== */

            case "tools":

                printResponse(command,

`DEVELOPMENT TOOLKIT
----------------------------------------

Programming:
  Python, SQL, JavaScript, HTML, CSS

Frameworks:
  Flask, Django

Analytics:
  Power BI, Excel, Pandas, NumPy

Development Environment:
  VS Code, PyCharm

Version Control:
  Git, GitHub

Database:
  MySQL`

                );

                break;


            /* ===== Strengths ===== */

            case "strengths":

                printResponse(command,

`PROFESSIONAL STRENGTHS
----------------------------------------

01. Problem Solving
02. Analytical Thinking
03. Continuous Learning
04. Adaptability
05. Attention to Detail
06. Technical Curiosity`

                );

                break;


            /* ===== Resume ===== */

            case "resume":

                printLinks(command,

`PROFESSIONAL RESUMES
----------------------------------------

Choose a resume based on your requirements:
`,

                    [

                        {
                            label: "View Software Developer Resume",
                            url: "assests/Neeraj_Software_Engineer_Ressume.pdf",
                            external: true
                        },

                        {
                            label: "View Data Analyst Resume",
                            url: "assests/Neeraj_Data_Analyst_Resumee.pdf",
                            external: true
                        },

                        {
                            label: "Visit Resume Section",
                            url: "#resume"
                        }

                    ]

                );

                break;


            /* ===== Contact ===== */

            case "contact":

                printLinks(command,

`CONTACT INFORMATION
----------------------------------------

Open to entry-level career opportunities,
professional connections and collaborations.

Connect with me:
`,

                    [

                        {
                            label: "Email: nee681952@gmail.com",
                            url: "mailto:nee681952@gmail.com"
                        },

                        {
                            label: "GitHub Profile",
                            url: "https://github.com/nee681952",
                            external: true
                        },

                        {
                            label: "Visit Contact Section",
                            url: "#contact"
                        }

                    ]

                );

                break;


            /* ===== GitHub ===== */

            case "github":

                printLinks(command,

`GITHUB PROFILE
----------------------------------------

Explore my projects, repositories
and development activities.
`,

                    [

                        {
                            label: "github.com/nee681952",
                            url: "https://github.com/nee681952",
                            external: true
                        }

                    ]

                );

                break;


            /* ===== Certificates ===== */

            case "certificates":

                printLinks(command,

`PROFESSIONAL CERTIFICATIONS
----------------------------------------

Explore my certifications and completed
learning programs in the Certificates section.
`,

                    [

                        {
                            label: "View Certifications",
                            url: "#certifications"
                        }

                    ]

                );

                break;


            /* ===== Workshops ===== */

            case "workshops":

                printLinks(command,

`WORKSHOPS & EVENTS
----------------------------------------

Explore my technical workshops,
learning experiences and participation.
`,

                    [

                        {
                            label: "View Workshops & Events",
                            url: "#workshops-events"
                        }

                    ]

                );

                break;


            /* ===== Visitor ===== */

            case "whoami":

                printResponse(command,

`Username: visitor
Environment: Portfolio Terminal
Access Level: Guest
Session: Active
Mode: Interactive Exploration`,

                    "success"

                );

                break;


            /* ===== Date ===== */

            case "date":

                printResponse(
                    command,
                    new Date().toLocaleString()
                );

                break;


            /* ===== Available Sections ===== */

            case "sections":

                printResponse(command,

                    "AVAILABLE PORTFOLIO SECTIONS\n" +
                    "----------------------------------------\n\n" +

                    Object.keys(sections)
                        .filter(name =>
                            document.getElementById(sections[name])
                        )
                        .map(name => "goto " + name)
                        .join("\n")

                );

                break;


            /* ===== Navigation ===== */

            case "goto":

                if (!argument) {

                    printResponse(
                        command,
                        "Usage: goto <section>\n" +
                        "Example: goto projects",
                        "error"
                    );

                } else {

                    navigateToSection(command, argument);

                }

                break;


            /* ===== History ===== */

            case "history":

                printResponse(command,

                    commandHistory.map((item, index) =>

                        `${index + 1}. ${item}`

                    ).join("\n")

                );

                break;


            /* ===== Version ===== */

            case "version":

                printResponse(command,

`Portfolio Terminal v1.0
Interface: Interactive CLI
Technology: HTML, CSS, JavaScript
Environment: Browser-Based
Encoding: UTF-8`,

                    "success"

                );

                break;


            /* ===== Clear ===== */

            case "clear":

                clearTerminal();

                break;


            /* ===== Unknown Command ===== */

            default:

                printResponse(command,

                    `Command not found: ${action}\n` +
                    "Type 'help' to view available commands.",

                    "error"

                );

        }

        scrollToBottom();

    }


    /* ===== Form Submission ===== */

    form.addEventListener("submit", event => {

        event.preventDefault();

        executeCommand(input.value);

        focusInput();

    });


    /* ===== Quick Command Buttons ===== */

    quickButtons.forEach(button => {

        button.addEventListener("click", () => {

            executeCommand(button.dataset.command);

            focusInput();

        });

    });


    /* ===== Clear Button ===== */

    clearButton.addEventListener(
        "click",
        clearTerminal
    );


    /* ===== Autocomplete Commands ===== */

    const availableCommands = [

        "help",
        "about",
        "skills",
        "projects",
        "education",
        "tools",
        "strengths",
        "resume",
        "contact",
        "github",
        "certificates",
        "workshops",
        "whoami",
        "date",
        "sections",
        "goto",
        "history",
        "clear",
        "version"

    ];


    /* ===== Keyboard Controls ===== */

    input.addEventListener("keydown", event => {


        /* Previous Command */

        if (event.key === "ArrowUp") {

            event.preventDefault();

            if (historyIndex === commandHistory.length) {

                currentDraft = input.value;

            }

            if (historyIndex > 0) {

                historyIndex--;

                input.value =
                    commandHistory[historyIndex];

            }

        }


        /* Next Command */

        if (event.key === "ArrowDown") {

            event.preventDefault();

            if (
                historyIndex <
                commandHistory.length - 1
            ) {

                historyIndex++;

                input.value =
                    commandHistory[historyIndex];

            } else {

                historyIndex = commandHistory.length;

                input.value = currentDraft;

            }

        }


        /* Clear Terminal Shortcut */

        if (

            (event.ctrlKey || event.metaKey) &&

            event.key.toLowerCase() === "l"

        ) {

            event.preventDefault();

            clearTerminal();

        }


        /* Command Autocomplete */

        if (event.key === "Tab" && !event.shiftKey) {

            const value = input.value.trim().toLowerCase();

            if (!value) return;

            const isNavigation = value.startsWith("goto ");

            const prefix = isNavigation
                ? value.slice(5)
                : value;

            const candidates = isNavigation
                ? Object.keys(sections)
                : availableCommands;

            const matches = candidates.filter(command =>

                command.startsWith(prefix)

            );

            if (matches.length === 1) {

                event.preventDefault();

                input.value = isNavigation
                    ? "goto " + matches[0]
                    : matches[0];

            } else if (matches.length > 1) {

                event.preventDefault();

                printResponse(
                    "autocomplete",
                    matches.join("    ")
                );

            }

        }

    });


    /* ===== Terminal Initialized ===== */

    console.log(
        "Portfolio Terminal initialized successfully."
    );

})();
