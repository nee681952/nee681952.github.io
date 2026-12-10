
"use strict";

/* ==========================================
   PORTFOLIO ASSISTANT CHAT CONTROLLER
   Version: 1.0.0
========================================== */

(() => {

    const widget = document.getElementById(
        "portfolioChatWidget"
    );

    const panel = document.getElementById(
        "portfolio-chat-panel"
    );

    const toggle = document.getElementById("paToggle");
    const close = document.getElementById("paClose");
    const clear = document.getElementById("paClear");
    const form = document.getElementById("paForm");
    const input = document.getElementById("paInput");
    const send = document.getElementById("paSend");
    const messages = document.getElementById("paMessages");
    const status = document.getElementById("paStatus");

    if (
        !widget || !panel || !toggle ||
        !close || !clear || !form ||
        !input || !send || !messages || !status
    ) {
        return;
    }

    const quickButtons = widget.querySelectorAll(
        ".pa-quick-button"
    );

    let isOpen = false;
    let isBusy = false;
    let isReady = false;
    let conversationVersion = 0;

    const assistant = window.portfolioAssistant;
    const storage = window.portfolioChatStorage;

    const defaultWelcome =
        "Hello! 👋\n\n" +
        "I'm Neeraj's virtual portfolio assistant.\n\n" +
        "Ask me about his skills, projects, education, " +
        "certifications, resume or career interests.";

    /* ===== Current Time ===== */

    function getCurrentTime(timestamp) {

    const date = timestamp

        ? new Date(timestamp)

        : new Date();

    const validDate = Number.isNaN(date.getTime())

        ? new Date()

        : date;

    return validDate.toLocaleTimeString(

        "en-IN",

        {
            hour: "2-digit",
            minute: "2-digit"
        }

    );

}

    /* ===== Scroll to Latest Message ===== */

    function scrollToBottom() {

        messages.scrollTop = messages.scrollHeight;

    }

    /* ===== Safe Response Links ===== */

    function createResponseLinks(links) {

        const container = document.createElement("div");

        container.className = "pa-response-links";

        for (const item of links) {

            if (!item || !item.url || !item.label) {
                continue;
            }

            try {

                const url = new URL(
                    item.url,
                    window.location.href
                );

                const allowedProtocols = [
                    "http:",
                    "https:",
                    "mailto:",
                    "tel:"
                ];

                if (
                    !allowedProtocols.includes(url.protocol)
                ) {
                    continue;
                }

                const link = document.createElement("a");

                link.textContent = item.label;
                link.href = url.href;

                if (
                    item.newTab &&
                    ["http:", "https:"].includes(url.protocol)
                ) {

                    link.target = "_blank";
                    link.rel = "noopener noreferrer";

                }

                container.appendChild(link);

            } catch (error) {

                console.warn(
                    "[Portfolio Assistant] Invalid link:",
                    item.url
                );

            }

        }

        return container;

    }

    /* ===== Add Chat Message ===== */

    
function addMessage(
    role,
    text,
    links = [],
    timestamp = new Date().toISOString(),
    shouldSave = true,
    topic = null
) {

    const message = document.createElement("div");

    message.className = `pa-message ${role}`;

    if (role === "assistant") {

        const avatar = document.createElement("div");

        avatar.className = "pa-message-avatar";

        avatar.textContent = "🤖";

        avatar.setAttribute("aria-hidden", "true");

        message.appendChild(avatar);

    }

    const bubble = document.createElement("div");

    bubble.className = "pa-bubble";

    const content = document.createElement("div");

    content.textContent = String(text || "");

    bubble.appendChild(content);

    if (Array.isArray(links) && links.length > 0) {

        bubble.appendChild(
            createResponseLinks(links)
        );

    }

    const timeElement = document.createElement("span");

    timeElement.className = "pa-timestamp";

    timeElement.textContent = getCurrentTime(timestamp);

    bubble.appendChild(timeElement);

    message.appendChild(bubble);

    messages.appendChild(message);

    /* Save Conversation */

    if (shouldSave && storage) {

        storage.add({

            role: role,

            text: String(text || ""),

            links: links,

            timestamp: timestamp,

            topic: topic

        });

    }

    scrollToBottom();

    return message;

}

    /* ===== Welcome Message ===== */

    function showWelcome() {

    const welcome =
        assistant?.knowledge?.assistant?.welcome ||
        defaultWelcome;

    addMessage(

        "assistant",

        welcome,

        [],

        new Date().toISOString(),

        false

    );

}


/* ===== Restore Saved Conversation ===== */

function restoreConversation(history = null) {

    const savedHistory = Array.isArray(history)

        ? history

        : storage?.load() || [];

    messages.replaceChildren();

    if (assistant) {
        assistant.lastTopic = null;
    }

    showWelcome();

    savedHistory.forEach(item => {

        addMessage(

            item.role,

            item.text,

            item.links || [],

            item.timestamp,

            false,

            item.topic

        );

        if (
            assistant &&
            item.role === "assistant" &&
            item.topic
        ) {

            assistant.lastTopic = item.topic;

        }

    });

    scrollToBottom();

}


    /* ===== Open Chat ===== */

    function openChat() {

        isOpen = true;

        panel.hidden = false;

        toggle.setAttribute(
            "aria-expanded",
            "true"
        );

        scrollToBottom();

        if (window.matchMedia("(pointer: fine)").matches) {
            input.focus();
        }

    }

    /* ===== Close Chat ===== */

    function closeChat() {

        isOpen = false;

        panel.hidden = true;

        toggle.setAttribute(
            "aria-expanded",
            "false"
        );

        toggle.focus();

    }

    /* ===== Typing Indicator ===== */

    function showTyping() {

        const message = document.createElement("div");

        message.className = "pa-message assistant";

        message.id = "paTypingIndicator";

        message.setAttribute(
            "aria-label",
            "Assistant is preparing a response"
        );

        const avatar = document.createElement("div");

        avatar.className = "pa-message-avatar";
        avatar.textContent = "🤖";

        const bubble = document.createElement("div");

        bubble.className = "pa-bubble pa-typing";

        for (let i = 0; i < 3; i++) {

            bubble.appendChild(
                document.createElement("span")
            );

        }

        message.appendChild(avatar);
        message.appendChild(bubble);

        messages.appendChild(message);

        scrollToBottom();

        return message;

    }

    /* ===== Input State ===== */

    function updateControls() {

        send.disabled =
            isBusy ||
            !isReady ||
            !input.value.trim();

        quickButtons.forEach(button => {

            button.disabled = isBusy || !isReady;

        });

    }

    /* ===== Send Message ===== */

    async function sendMessage(question) {

        const text = String(question || "")
            .trim()
            .slice(0, 500);

        if (!text || isBusy || !isReady) {
            return;
        }

        const currentVersion = conversationVersion;

        isBusy = true;

        addMessage("user", text);

        input.value = "";

        updateControls();

        status.textContent = "Preparing response...";

        const typing = showTyping();

        try {

            const response = await assistant.ask(text);

            await new Promise(resolve => {

                setTimeout(resolve, 450);

            });

            if (currentVersion !== conversationVersion) {
                return;
            }

            typing.remove();

            addMessage(

                "assistant",

                response.text,

                response.links || [],
                new Date().toISOString(),

                true,

                response.topic || null

            );

        } catch (error) {

            typing.remove();

            if (currentVersion !== conversationVersion) {
                return;
            }

            console.error(
                "[Portfolio Assistant]", error
            );

            addMessage(

                "assistant",

                "Sorry, I couldn't process your question. " +
                "Please try again or continue on WhatsApp."

            );

        } finally {

            if (currentVersion === conversationVersion) {

                isBusy = false;

                status.textContent = "Ready to assist";

                updateControls();

            }

        }

    }

    /* ===== Clear Conversation ===== */

    
function clearConversation() {

    conversationVersion++;

    messages.replaceChildren();

    input.value = "";

    isBusy = false;

    const cleared = storage ? storage.clear() : true;

    if (assistant) {

        assistant.lastTopic = null;

    }

    status.textContent = isReady

        ? "Ready to assist"

        : "Assistant unavailable";

    showWelcome();

    if (!cleared) {

        addMessage(
            "assistant",
            "Saved history could not be cleared. Please check your browser storage settings.",
            [],
            new Date().toISOString(),
            false
        );

    }

    updateControls();

}


    /* ===== Toggle Button ===== */

    toggle.addEventListener("click", () => {

        if (isOpen) {
            closeChat();
        } else {
            openChat();
        }

    });

    /* ===== Close Button ===== */

    close.addEventListener("click", closeChat);

    /* ===== Clear Button ===== */

    clear.addEventListener(
        "click",
        clearConversation
    );

    /* ===== Form Submission ===== */

    form.addEventListener("submit", event => {

        event.preventDefault();

        sendMessage(input.value);

    });

    /* ===== Input Listener ===== */

    input.addEventListener(
        "input",
        updateControls
    );

    /* ===== Quick Question Buttons ===== */

    quickButtons.forEach(button => {

        button.addEventListener("click", () => {

            sendMessage(button.dataset.question);

        });

    });

    /* ===== Escape Key ===== */

    document.addEventListener("keydown", event => {

        if (event.key === "Escape" && isOpen) {

            closeChat();

        }

    });

    /* ===== Synchronize Chat History ===== */

if (storage) {

    storage.subscribe(history => {

        if (!isReady) {
            return;
        }

        conversationVersion++;

        isBusy = false;

        restoreConversation(history);

        status.textContent = "Ready to assist";

        updateControls();

    });

}

    /* ===== Initialize Chat ===== */

    async function initializeChat() {

        status.textContent = "Initializing...";

        updateControls();

        try {

            if (!assistant) {

                throw new Error(
                    "Portfolio Assistant engine not found."
                );

            }

            await window.portfolioAssistantReady;

            if (!assistant.isReady) {

                throw new Error(
                    "Knowledge base unavailable."
                );

            }

            isReady = true;

            status.textContent = "Ready to assist";

            restoreConversation();

            updateControls();

            console.log(
                "[Portfolio Chat] Ready successfully."
            );

        } catch (error) {

            isReady = false;

            status.textContent = "Assistant unavailable";

            messages.replaceChildren();

            addMessage(

                "assistant",

                "The assistant is currently unavailable. " +
                "Please refresh the page or continue on WhatsApp."

            );

            updateControls();

            console.error(
                "[Portfolio Chat]", error
            );

        }

    }

    initializeChat();

})();
