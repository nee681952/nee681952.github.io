
"use strict";

/* ==========================================
   PORTFOLIO ASSISTANT CHAT STORAGE
   Persistent Browser-Based Chat History
========================================== */

(() => {

    const STORAGE_KEY = "portfolio_assistant_history_v1";

    const MAX_MESSAGES = 100;

    function sanitizeMessage(message) {

        if (!message || typeof message !== "object") {
            return null;
        }

        if (!["user", "assistant"].includes(message.role)) {
            return null;
        }

        if (typeof message.text !== "string") {
            return null;
        }

        const links = Array.isArray(message.links)

            ? message.links.filter(link =>

                link &&
                typeof link.label === "string" &&
                typeof link.url === "string"

            ).slice(0, 20).map(link => ({

                label: link.label.slice(0, 200),

                url: link.url.slice(0, 2000),

                newTab: Boolean(link.newTab)

            }))

            : [];

        return {

            role: message.role,

            text: message.text.slice(0, 20000),

            links: links,

            timestamp:
                typeof message.timestamp === "string"
                    ? message.timestamp.slice(0, 50)
                    : new Date().toISOString(),

            topic:
                typeof message.topic === "string"
                    ? message.topic.slice(0, 100)
                    : null

        };

    }

    /* ===== Load Saved Conversation ===== */

    function load() {

        try {

            const saved = localStorage.getItem(
                STORAGE_KEY
            );

            if (!saved) {
                return [];
            }

            const history = JSON.parse(saved);

            if (!Array.isArray(history)) {
                return [];
            }

            return history
                .slice(-MAX_MESSAGES)
                .map(sanitizeMessage)
                .filter(Boolean);

        } catch (error) {

            console.warn(
                "[Chat Storage] Unable to load history.",
                error
            );

            return [];

        }

    }

    /* ===== Save Conversation ===== */

    function save(history) {

        try {

            const limitedHistory = history

                .slice(-MAX_MESSAGES)

                .map(sanitizeMessage)

                .filter(Boolean);

            localStorage.setItem(

                STORAGE_KEY,

                JSON.stringify(limitedHistory)

            );

            return true;

        } catch (error) {

            console.warn(
                "[Chat Storage] Unable to save history.",
                error
            );

            return false;

        }

    }

    /* ===== Add New Message ===== */

    function add(message) {

        const history = load();

        const sanitized = sanitizeMessage(message);

        if (!sanitized) {
            return false;
        }

        history.push(sanitized);

        return save(history);

    }

    /* ===== Clear Saved Conversation ===== */

    function clear() {

        try {

            localStorage.removeItem(STORAGE_KEY);

            return true;

        } catch (error) {

            console.warn(
                "[Chat Storage] Unable to clear history.",
                error
            );

            return false;

        }

    }

    /* ===== Synchronize Browser Tabs ===== */

    function subscribe(callback) {

        const listener = event => {

            if (
                event.key === STORAGE_KEY ||
                event.key === null
            ) {

                callback(load());

            }

        };

        window.addEventListener(
            "storage",
            listener
        );

        return () => {

            window.removeEventListener(
                "storage",
                listener
            );

        };

    }

    /* ===== Public Storage Interface ===== */

    window.portfolioChatStorage = {

        load,

        save,

        add,

        clear,

        subscribe

    };

    console.log(
        "[Chat Storage] Initialized successfully."
    );

})();
