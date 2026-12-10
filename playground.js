/* =====================================
   INTERACTIVE CODING PLAYGROUND
   Execution Engine Configuration
===================================== */

"use strict";

const PLAYGROUND_CONFIG = Object.freeze({

    python: {
        name: "Python",
        filename: "main.py",
        runtimeURL:
            "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js",
        indexURL:
            "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/"
    },

    javascript: {
        name: "JavaScript",
        filename: "main.js"
    },

    sql: {
        name: "SQL",
        filename: "query.sql",
        runtimeURL:
            "https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.13.0/sql-wasm.js",
        indexURL:
            "https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.13.0/"
    },

    executionTimeout: 10000,
    initializationTimeout: 120000,
    maxOutputLength: 50000

});


/* =====================================
   PLAYGROUND CODE EXAMPLES
===================================== */

const PLAYGROUND_EXAMPLES = {

    /* ===== Python Examples ===== */

    python: {

        hello: `# Hello World

name = "Developer"

print(f"Hello, {name}!")
print("Welcome to my coding playground!")`,

        variables: `# Python Variables

name = "Python Developer"
experience = 0
is_learning = True

print("Role:", name)
print("Experience:", experience)
print("Learning:", is_learning)`,

        loops: `# Python Loops

for i in range(1, 11):
    print(f"Number: {i}")

print("Loop completed!")`,

        functions: `# Python Functions

def add(a, b):
    return a + b

result = add(25, 15)

print("Result:", result)`,

        calculator: `# Simple Python Calculator

a = 20
b = 5

print("Addition:", a + b)
print("Subtraction:", a - b)
print("Multiplication:", a * b)
print("Division:", a / b)`

    },

    /* ===== JavaScript Examples ===== */

    javascript: {

        hello: `// Hello World

const name = "Developer";

console.log("Hello, " + name + "!");
console.log("Welcome to my coding playground!");`,

        variables: `// JavaScript Variables

const role = "Software Developer";
let experience = 0;
const isLearning = true;

console.log("Role:", role);
console.log("Experience:", experience);
console.log("Learning:", isLearning);`,

        loops: `// JavaScript Loops

for (let i = 1; i <= 10; i++) {
    console.log("Number:", i);
}

console.log("Loop completed!");`,

        functions: `// JavaScript Functions

function add(a, b) {
    return a + b;
}

const result = add(25, 15);

console.log("Result:", result);`,

        calculator: `// Simple JavaScript Calculator

const a = 20;
const b = 5;

console.log("Addition:", a + b);
console.log("Subtraction:", a - b);
console.log("Multiplication:", a * b);
console.log("Division:", a / b);`

    },

    /* ===== SQL Examples ===== */

    sql: {

        hello: `-- Select All Records

SELECT * FROM products;`,

        variables: `-- Filter Records

SELECT product_name, category, price
FROM products
WHERE price > 1000
ORDER BY price DESC;`,

        loops: `-- Group By and Aggregation

SELECT
    category,
    COUNT(*) AS total_products,
    ROUND(AVG(price), 2) AS average_price
FROM products
GROUP BY category;`,

        functions: `-- SQL Aggregate Functions

SELECT
    COUNT(*) AS total_products,
    SUM(price) AS total_price,
    AVG(price) AS average_price,
    MAX(price) AS highest_price,
    MIN(price) AS lowest_price
FROM products;`,

        calculator: `-- Sales Revenue Calculation

SELECT
    product_name,
    price,
    quantity,
    price * quantity AS total_revenue
FROM products
ORDER BY total_revenue DESC;`

    }

};


/* ===== Example Display Names ===== */

const PLAYGROUND_EXAMPLE_LABELS = {

    python: {
        hello: "Hello World",
        variables: "Variables",
        loops: "Loops",
        functions: "Functions",
        calculator: "Calculator"
    },

    javascript: {
        hello: "Hello World",
        variables: "Variables",
        loops: "Loops",
        functions: "Functions",
        calculator: "Calculator"
    },

    sql: {
        hello: "Select Records",
        variables: "Filter Records",
        loops: "Group By",
        functions: "Aggregate Functions",
        calculator: "Revenue Calculation"
    }

};


/* =====================================
   PLAYGROUND LANGUAGE SWITCHING
===================================== */

const Playground = (() => {

    const section = document.getElementById("playground");

    if (!section) return null;

    /* ===== HTML Elements ===== */

    const elements = {

        tabs: section.querySelectorAll(".language-tab"),

        editor: document.getElementById("playgroundCode"),

        example: document.getElementById("playgroundExample"),

        filename: document.getElementById("playgroundFileName"),

        output: document.getElementById("playgroundOutput"),

        status: document.getElementById("playgroundStatus"),

        language: document.getElementById("playgroundLanguage"),

        executionTime: document.getElementById(
            "playgroundExecutionTime"
        ),

        runButton: document.getElementById("runPlaygroundCode"),

        resetButton: document.getElementById("resetPlaygroundCode"),

        copyButton: document.getElementById("copyPlaygroundCode"),

        clearButton: document.getElementById("clearPlaygroundOutput")

    };


    /* ===== Playground State ===== */

    const state = {

        language: "python",
        example: "hello",
        isRunning: false

    };


    /* ===== Update Execution Status ===== */

    function setStatus(message, type = "") {

        elements.status.textContent = message;

        elements.status.className = type;

    }


    /* ===== Clear Output ===== */

    function clearOutput() {

        elements.output.textContent =
            "Click Run Code to execute your program.";

        elements.output.classList.remove("error");

        elements.executionTime.textContent =
            "Execution Time: --";

        setStatus("Ready");

    }


    /* ===== Update Example Options ===== */

    function updateExampleOptions() {

        const labels =
            PLAYGROUND_EXAMPLE_LABELS[state.language];

        elements.example.replaceChildren();

        Object.entries(labels).forEach(([value, label]) => {

            const option = document.createElement("option");

            option.value = value;

            option.textContent = label;

            elements.example.appendChild(option);

        });

        elements.example.value = state.example;

    }


    /* ===== Load Selected Example ===== */

    function loadExample(example = "hello") {

        if (state.isRunning) return;

        const examples =
            PLAYGROUND_EXAMPLES[state.language];

        if (!Object.hasOwn(examples, example)) return;

        state.example = example;

        elements.example.value = example;

        elements.editor.value = examples[example];

        clearOutput();

    }


    /* ===== Change Programming Language ===== */

    function changeLanguage(language) {

        if (state.isRunning) return;

        if (!Object.hasOwn(PLAYGROUND_EXAMPLES, language)) return;

        state.language = language;

        state.example = "hello";

        elements.tabs.forEach(tab => {

            const isActive =
                tab.dataset.language === language;

            tab.classList.toggle("active", isActive);

            tab.setAttribute(
                "aria-pressed",
                String(isActive)
            );

        });

        elements.filename.textContent =
            PLAYGROUND_CONFIG[language].filename;

        elements.language.textContent =
            "Language: " + PLAYGROUND_CONFIG[language].name;

        updateExampleOptions();

        loadExample("hello");

    }


    /* ===== Language Tab Events ===== */

    elements.tabs.forEach(tab => {

        tab.addEventListener("click", () => {

            changeLanguage(tab.dataset.language);

        });

    });


    /* ===== Example Selection Event ===== */

    elements.example.addEventListener("change", () => {

        loadExample(elements.example.value);

    });


    /* ===== Initialize Playground ===== */

    changeLanguage("python");


    /* ===== Public Playground Interface ===== */

    return {

        elements,
        state,
        setStatus,
        clearOutput,
        loadExample,
        changeLanguage

    };

})();



/* =====================================
   SANDBOX EXECUTION CONTROLLER
===================================== */

(() => {

    if (!Playground) return;

    const {
        elements,
        state,
        setStatus,
        clearOutput
    } = Playground;

    let sandbox = null;
    let timeoutID = null;
    let startTime = 0;
    let executionID = 0;
    let workerSource = null;


    /* ===== Control Button States ===== */

    function setRunning(isRunning) {

        state.isRunning = isRunning;

        elements.runButton.disabled = isRunning;
        elements.resetButton.disabled = isRunning;
        elements.copyButton.disabled = isRunning;
        elements.clearButton.disabled = isRunning;
        elements.example.disabled = isRunning;
        elements.editor.readOnly = isRunning;

        elements.tabs.forEach(tab => {

            tab.disabled = isRunning;

        });

        elements.runButton.textContent = isRunning

            ? "⏳ Running..."

            : "▶ Run Code";

    }


    /* ===== Clean Up Sandbox ===== */

    function cleanupSandbox() {

        clearTimeout(timeoutID);

        timeoutID = null;

        if (sandbox) {

            sandbox.contentWindow?.postMessage({

                type: "stop"

            }, "*");

            sandbox.remove();

            sandbox = null;

        }

    }


    /* ===== Execution Time ===== */

    function updateExecutionTime() {

        const duration = performance.now() - startTime;

        elements.executionTime.textContent =

            "Execution Time: " +

            (duration < 1000

                ? duration.toFixed(0) + " ms"

                : (duration / 1000).toFixed(2) + " s");

    }


    /* ===== Finish Execution ===== */

    function finishExecution(output, isError = false) {

        executionID++;

        cleanupSandbox();

        elements.output.textContent = String(output).slice(
            0,
            PLAYGROUND_CONFIG.maxOutputLength
        );

        elements.output.classList.toggle(
            "error",
            isError
        );

        updateExecutionTime();

        setStatus(

            isError ? "Execution Failed" : "Success",

            isError ? "error" : "success"

        );

        setRunning(false);

    }


    /* ===== Execution Timeout ===== */

    function startTimeout(duration, message) {

        clearTimeout(timeoutID);

        timeoutID = setTimeout(() => {

            finishExecution(message, true);

        }, duration);

    }


    /* ===== Load Worker Source ===== */

    async function loadWorkerSource() {

        if (workerSource !== null) {

            return workerSource;

        }

        const response = await fetch(
            "./playground-worker.js"
        );

        if (!response.ok) {

            throw new Error(
                "Unable to load playground-worker.js"
            );

        }

        workerSource = await response.text();

        return workerSource;

    }


    /* ===== Receive Sandbox Results ===== */

    window.addEventListener("message", event => {

        if (!sandbox || !state.isRunning) return;

        if (event.source !== sandbox.contentWindow) return;

        if (event.origin !== "null") return;

        const data = event.data;

        if (!data || data.type !== "playground-result") return;

        const result = data.result;

        if (!result || typeof result !== "object") return;


        if (result.type === "running") {

            startTime = performance.now();

            setStatus("Running...", "running");

            elements.output.textContent =
                "Executing your program...";

            startTimeout(

                PLAYGROUND_CONFIG.executionTimeout,

                "Execution stopped: time limit exceeded."

            );

        }


        if (result.type === "success") {

            finishExecution(
                result.output || "Program completed."
            );

        }


        if (result.type === "error") {

            finishExecution(

                result.output || "Execution failed.",

                true

            );

        }

    });


    /* ===== Run Code ===== */

    async function runCode() {

        if (state.isRunning) return;

        const code = elements.editor.value;

        if (!code.trim()) {

            elements.output.textContent =
                "Please enter some code before running.";

            elements.output.classList.add("error");

            setStatus("Empty Code", "error");

            return;

        }

        cleanupSandbox();

        clearOutput();

        setRunning(true);

        const currentExecution = ++executionID;

        startTime = performance.now();

        setStatus("Initializing...", "running");

        elements.output.textContent =
            "Preparing isolated execution environment...";

        startTimeout(

            PLAYGROUND_CONFIG.initializationTimeout,

            "Initialization timed out. Please check your connection."

        );

        try {

            const source = await loadWorkerSource();

            if (currentExecution !== executionID) return;


            /* ===== Create Isolated Iframe ===== */

            const frame = document.createElement("iframe");

            frame.setAttribute(
                "sandbox",
                "allow-scripts"
            );

            frame.setAttribute(
                "title",
                "Isolated Code Execution"
            );

            frame.setAttribute(
                "aria-hidden",
                "true"
            );

            frame.referrerPolicy = "no-referrer";

            frame.hidden = true;

            frame.src = "./playground-sandbox.html";

            sandbox = frame;


            /* ===== Send Code to Sandbox ===== */

            frame.addEventListener("load", () => {

                if (
                    currentExecution !== executionID ||
                    sandbox !== frame
                ) return;

                frame.contentWindow.postMessage({

                    type: "execute",

                    workerSource: source,

                    payload: {

                        language: state.language,

                        code: code,

                        config: PLAYGROUND_CONFIG[state.language]

                    }

                }, "*");

            }, { once: true });


            frame.addEventListener("error", () => {

                if (currentExecution !== executionID) return;

                finishExecution(

                    "Unable to initialize execution sandbox.",

                    true

                );

            });


            document.body.appendChild(frame);

        } catch (error) {

            if (currentExecution !== executionID) return;

            finishExecution(error.message, true);

        }

    }


    /* ===== Run Button ===== */

    elements.runButton.addEventListener(
        "click",
        runCode
    );


    /* ===== Keyboard Shortcut ===== */

    elements.editor.addEventListener("keydown", event => {

        if (

            (event.ctrlKey || event.metaKey) &&

            event.key === "Enter"

        ) {

            event.preventDefault();

            runCode();

        }

    });


    /* ===== Page Cleanup ===== */

    window.addEventListener(
        "pagehide",
        cleanupSandbox
    );

})();


/* =====================================
   PLAYGROUND ACTION BUTTONS
===================================== */

(() => {

    if (!Playground) return;

    const {
        elements,
        state,
        loadExample,
        clearOutput
    } = Playground;


    /* ===== Reset Code ===== */

    elements.resetButton.addEventListener("click", () => {

        if (state.isRunning) return;

        loadExample(state.example);

        elements.editor.focus();

    });


    /* ===== Copy Code ===== */

    let copyTimeout;

    elements.copyButton.addEventListener("click", async () => {

        try {

            await navigator.clipboard.writeText(
                elements.editor.value
            );

            elements.copyButton.textContent = "✓ Copied!";

        } catch (error) {

            elements.copyButton.textContent = "Copy Failed";

        }

        clearTimeout(copyTimeout);

        copyTimeout = setTimeout(() => {

            elements.copyButton.textContent = "📋 Copy Code";

        }, 2000);

    });


    /* ===== Clear Output ===== */

    elements.clearButton.addEventListener("click", () => {

        if (state.isRunning) return;

        clearOutput();

        elements.output.textContent = "";

    });


    /* ===== Code Editor Indentation ===== */

    elements.editor.addEventListener("keydown", event => {

        if (state.isRunning) return;

        const editor = elements.editor;

        const start = editor.selectionStart;

        const end = editor.selectionEnd;


        /* Tab Key: Insert Four Spaces */

        if (event.key === "Tab" && !event.shiftKey) {

            event.preventDefault();

            editor.setRangeText(
                "    ",
                start,
                end,
                "end"
            );

        }


        /* Enter Key: Automatic Indentation */

        if (
            event.key === "Enter" &&
            !event.ctrlKey &&
            !event.metaKey &&
            !event.shiftKey
        ) {

            event.preventDefault();

            const beforeCursor = editor.value.slice(0, start);

            const currentLine = beforeCursor.split("\n").pop();

            let indentation =
                currentLine.match(/^[ \t]*/)[0];

            const trimmedLine = currentLine.trimEnd();

            if (
                (state.language === "python" &&
                 trimmedLine.endsWith(":")) ||

                (state.language === "javascript" &&
                 trimmedLine.endsWith("{"))
            ) {

                indentation += "    ";

            }

            editor.setRangeText(
                "\n" + indentation,
                start,
                end,
                "end"
            );

        }

    });

})();


/* =====================================
   PROFESSIONAL CODE EDITOR
===================================== */

(() => {

    if (!Playground) return;

    if (typeof CodeMirror === "undefined") {

        console.warn(
            "CodeMirror unavailable. Using basic editor."
        );

        return;

    }

    const { elements, state } = Playground;

    const textarea = elements.editor;

    const modes = {

        python: "python",

        javascript: "javascript",

        sql: "text/x-sql"

    };


    /* ===== Initialize CodeMirror ===== */

    const editor = CodeMirror.fromTextArea(textarea, {

        mode: modes[state.language],

        theme: "material-darker",

        lineNumbers: true,

        styleActiveLine: true,

        matchBrackets: true,

        autoCloseBrackets: true,

        indentUnit: 4,

        tabSize: 4,

        indentWithTabs: false,

        smartIndent: true,

        lineWrapping: false,

        autofocus: false,

        viewportMargin: 20,

        extraKeys: {

            "Tab": function (cm) {

                if (cm.somethingSelected()) {

                    cm.indentSelection("add");

                } else {

                    cm.replaceSelection("    ");

                }

            },

            "Shift-Tab": "indentLess",

            "Ctrl-Enter": function () {

                elements.runButton.click();

            },

            "Cmd-Enter": function () {

                elements.runButton.click();

            }

        }

    });

    editor.setSize("100%", 340);

    editor.getInputField().setAttribute(
        "aria-label",
        "Programming code editor"
    );


    /* ===== Synchronize Editor Content ===== */

    const valueDescriptor =
        Object.getOwnPropertyDescriptor(
            HTMLTextAreaElement.prototype,
            "value"
        );

    Object.defineProperty(textarea, "value", {

        configurable: true,

        get() {

            return editor.getValue();

        },

        set(value) {

            const newValue = String(value);

            if (editor.getValue() !== newValue) {

                editor.setValue(newValue);

            }

            valueDescriptor.set.call(
                textarea,
                newValue
            );

        }

    });


    /* ===== Save Changes to Textarea ===== */

    editor.on("change", () => {

        valueDescriptor.set.call(
            textarea,
            editor.getValue()
        );

    });


    /* ===== Language Synchronization ===== */

    function synchronizeLanguage() {

        editor.setOption(
            "mode",
            modes[state.language]
        );

        editor.refresh();

    }

    elements.tabs.forEach(tab => {

        tab.addEventListener(
            "click",
            synchronizeLanguage
        );

    });

    elements.example.addEventListener(
        "change",
        synchronizeLanguage
    );


    /* ===== Synchronize Read-Only State ===== */

    const observer = new MutationObserver(() => {

        editor.setOption(
            "readOnly",
            textarea.readOnly
        );

    });

    observer.observe(textarea, {

        attributes: true,

        attributeFilter: ["readonly"]

    });


    /* ===== Reset Button Focus ===== */

    elements.resetButton.addEventListener(
        "click",
        () => editor.focus()
    );


    /* ===== Responsive Editor ===== */

    window.addEventListener("resize", () => {

        editor.setSize(
            "100%",
            window.innerWidth <= 600 ? 280 : 340
        );

        editor.refresh();

    });

    editor.setSize(
        "100%",
        window.innerWidth <= 600 ? 280 : 340
    );

    synchronizeLanguage();

})();
