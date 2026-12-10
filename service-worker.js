/* ===== Portfolio Service Worker ===== */

const CACHE_PREFIX = "neeraj-portfolio-";
const CACHE_NAME = CACHE_PREFIX + "v1.0.0";

/* ===== Essential Portfolio Files ===== */

const CORE_FILES = [
    "./",
    "./index.html",
    "./education.html",
    "./tools.html",
    "./strengths.html",
    "./playground.html",
    "./terminal.html",
    "./certificates.html",
    "./workshops.html",
    "./highlights.html",
    "./faq.html",

    "./style.css",
    "./script.js",
    "./subpage.js",

    "./playground.js",
    "./playground-worker.js",
    "./playground-sandbox.html",
    "./terminal.js",

    "./portfolio-assistant.css",
    "./portfolio-knowledge.json",
    "./portfolio-assistant.js",
    "./portfolio-recruiter.js",
    "./portfolio-chat-storage.js",
    "./portfolio-chat-widget.html",
    "./portfolio-chat-loader.js",
    "./portfolio-chat.js",

    "./manifest.json",

    "./assests/icons/icon-192.png",
    "./assests/icons/icon-512.png",
    "./assests/icons/icon-maskable-512.png",
    "./assests/icons/apple-touch-icon.png"
];

/* ===== Install Service Worker ===== */

self.addEventListener("install", event => {

    event.waitUntil(
        caches.open(CACHE_NAME).then(async cache => {

            await cache.addAll([
                "./index.html",
                "./style.css",
                "./manifest.json"
            ]);

            await Promise.allSettled(
                CORE_FILES.map(file => cache.add(file))
            );

            await self.skipWaiting();

        })
    );

});

/* ===== Activate Service Worker ===== */

self.addEventListener("activate", event => {

    event.waitUntil(
        caches.keys().then(cacheNames => {

            return Promise.all(
                cacheNames
                    .filter(name =>
                        name.startsWith(CACHE_PREFIX) &&
                        name !== CACHE_NAME
                    )
                    .map(name => caches.delete(name))
            );

        }).then(() => self.clients.claim())
    );

});

/* ===== Network and Offline Support ===== */

self.addEventListener("fetch", event => {

    const request = event.request;
    const url = new URL(request.url);

    // Only cache GET requests from this website

    if (
        request.method !== "GET" ||
        url.origin !== self.location.origin ||
        url.pathname.startsWith("/api/") ||
        request.headers.has("range")
    ) {
        return;
    }

    // Network first, cache as offline fallback

    event.respondWith(

        fetch(request)
            .then(async response => {

                if (response.ok) {

                    const cache = await caches.open(CACHE_NAME);

                    await cache.put(
                        request,
                        response.clone()
                    ).catch(() => {});

                }

                return response;

            })
            .catch(async () => {

                const cachedResponse =
                    await caches.match(request);

                if (cachedResponse) {
                    return cachedResponse;
                }

                // Offline fallback for HTML pages

                if (request.mode === "navigate") {

                    const fallback =
                        await caches.match("./index.html");

                    if (fallback) {
                        return fallback;
                    }

                }

                return new Response(
                    "This resource is unavailable offline.",
                    {
                        status: 503,
                        headers: {
                            "Content-Type": "text/plain"
                        }
                    }
                );

            })

    );

});