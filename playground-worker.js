
/* =====================================
   CODING PLAYGROUND WEB WORKER
===================================== */

"use strict";

let pythonRuntime = null;
let sqlRuntime = null;

const MAX_OUTPUT = 50000;


/* ===== Python Execution Engine ===== */

async function executePython(code, config) {

    if (!pythonRuntime) {

        importScripts(config.runtimeURL);

        pythonRuntime = await loadPyodide({
            indexURL: config.indexURL
        });

    }

    self.postMessage({
        type: "running"
    });

    let output = "";

    function appendOutput(message) {

        if (output.length < MAX_OUTPUT) {
            output += String(message) + "\n";
        }

    }

    pythonRuntime.setStdout({
        batched: appendOutput
    });

    pythonRuntime.setStderr({
        batched: appendOutput
    });

    const globals = pythonRuntime.toPy({});

    try {

        const result = await pythonRuntime.runPythonAsync(
            code,
            { globals }
        );

        if (result !== undefined) {

            output += String(result) + "\n";

            if (result && typeof result.destroy === "function") {
                result.destroy();
            }

        }

        return output.trim() || "Program completed with no output.";

    } finally {

        globals.destroy();

    }

}


/* ===== JavaScript Execution Engine ===== */

async function executeJavaScript(code) {

    self.postMessage({
        type: "running"
    });

    let output = "";

    function formatValue(value) {

        if (typeof value === "string") {
            return value;
        }

        if (typeof value === "object" && value !== null) {

            try {
                return JSON.stringify(value, null, 2);
            } catch {
                return String(value);
            }

        }

        return String(value);

    }

    function appendOutput(...args) {

        if (output.length >= MAX_OUTPUT) return;

        output += args.map(formatValue).join(" ") + "\n";

    }

    const customConsole = {

        log: appendOutput,

        info: appendOutput,

        warn: (...args) => appendOutput("Warning:", ...args),

        error: (...args) => appendOutput("Error:", ...args),

        table: appendOutput,

        clear: () => {
            output = "";
        }

    };

    const AsyncFunction = Object.getPrototypeOf(
        async function () {}
    ).constructor;

    const program = new AsyncFunction(
        "console",
        code
    );

    const result = await program(customConsole);

    if (result !== undefined) {
        appendOutput(result);
    }

    return output.trim() || "Program completed with no output.";

}


/* ===== SQL Sample Database ===== */

function createSampleDatabase(SQL) {

    const database = new SQL.Database();

    database.run(`

        CREATE TABLE products (

            product_id INTEGER PRIMARY KEY,

            product_name TEXT NOT NULL,

            category TEXT NOT NULL,

            price REAL NOT NULL,

            quantity INTEGER NOT NULL

        );

        INSERT INTO products VALUES

            (1, 'Laptop', 'Electronics', 55000, 8),
            (2, 'Smartphone', 'Electronics', 22000, 15),
            (3, 'Keyboard', 'Accessories', 1200, 25),
            (4, 'Mouse', 'Accessories', 700, 40),
            (5, 'Monitor', 'Electronics', 15000, 10),
            (6, 'Office Chair', 'Furniture', 8500, 12),
            (7, 'Study Table', 'Furniture', 6500, 9),
            (8, 'Headphones', 'Accessories', 2500, 20),
            (9, 'Printer', 'Electronics', 12500, 6),
            (10, 'USB Cable', 'Accessories', 350, 50);

    `);

    return database;

}


/* ===== Format SQL Results ===== */

function formatSQLResults(results) {

    if (!results.length) {

        return "Query executed successfully.";

    }

    return results.map(result => {

        const columns = result.columns;

        const rows = result.values.map(row =>
            row.map(value =>
                value === null ? "NULL" : String(value)
            )
        );

        const widths = columns.map((column, index) => {

            return rows.reduce(
                (width, row) =>
                    Math.max(width, row[index].length),
                column.length
            );

        });

        function formatRow(row) {

            return "| " + row.map((value, index) =>

                String(value).padEnd(widths[index])

            ).join(" | ") + " |";

        }

        const separator = "+" + widths.map(width =>

            "-".repeat(width + 2)

        ).join("+") + "+";

        return [

            separator,

            formatRow(columns),

            separator,

            ...rows.map(formatRow),

            separator,

            `${rows.length} row(s) returned.`

        ].join("\n");

    }).join("\n\n");

}


/* ===== SQL Execution Engine ===== */

async function executeSQL(code, config) {

    if (!sqlRuntime) {

        importScripts(config.runtimeURL);

        sqlRuntime = await initSqlJs({

            locateFile: filename =>
                config.indexURL + filename

        });

    }

    self.postMessage({
        type: "running"
    });

    const database = createSampleDatabase(sqlRuntime);

    try {

        const results = database.exec(code);

        return formatSQLResults(results);

    } finally {

        database.close();

    }

}


/* ===== Worker Message Handler ===== */

self.onmessage = async function (event) {

    const { language, code, config } = event.data;

    try {

        let output;

        switch (language) {

            case "python":

                output = await executePython(code, config);
                break;

            case "javascript":

                output = await executeJavaScript(code);
                break;

            case "sql":

                output = await executeSQL(code, config);
                break;

            default:

                throw new Error("Unsupported programming language.");

        }

        if (output.length > MAX_OUTPUT) {

            output = output.slice(0, MAX_OUTPUT) +
                "\n\n[Output truncated]";

        }

        self.postMessage({

            type: "success",

            output

        });

    } catch (error) {

        self.postMessage({

            type: "error",

            output: error.message || String(error)

        });

    }

};
