
"use strict";

/* ==========================================
   PORTFOLIO ASSISTANT WIDGET LOADER
   Shared Multi-Page Integration
========================================== */

(() => {

    async function loadPortfolioChat() {

        try {

            /* Prevent Duplicate Widgets */

            if (
                document.getElementById(
                    "portfolioChatWidget"
                )
            ) {
                return;
            }

            /* Load Shared Chatbot HTML */

            const response = await fetch(
                "./portfolio-chat-widget.html"
            );

            if (!response.ok) {

                throw new Error(
                    "Unable to load chatbot widget."
                );

            }

            const html = await response.text();

            /* Create Widget Container */

            const template =
                document.createElement("template");

            template.innerHTML = html.trim();

            const widget = template.content.querySelector(
                "#portfolioChatWidget"
            );

            if (!widget) {

                throw new Error(
                    "Invalid chatbot widget HTML."
                );

            }

            document.body.appendChild(widget);

            /* Load Conversation Controller */

            await new Promise((resolve, reject) => {

                const script =
                    document.createElement("script");

                script.src = "./portfolio-chat.js";

                script.onload = resolve;

                script.onerror = () => reject(
                    new Error(
                        "Unable to load chat controller."
                    )
                );

                document.body.appendChild(script);

            });

            console.log(
                "[Portfolio Assistant] Shared widget loaded successfully."
            );

        } catch (error) {

            console.error(
                "[Portfolio Chat Loader]",
                error
            );

        }

    }

    /* ===== Initialize Shared Widget ===== */

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            loadPortfolioChat,
            { once: true }
        );

    } else {

        loadPortfolioChat();

    }

})();
