
"use strict";

/* =====================================
   COMMON SEPARATE PAGE CONTROLLER
===================================== */

(() => {

    if (!document.body.classList.contains("subpage-body")) {
        return;
    }


    /* ===== Mobile Navigation ===== */

    const menuButton = document.querySelector(".menu-button");
    const navLinks = document.querySelector(".nav-links");

    function closeMobileMenu() {

        if (!menuButton || !navLinks) return;

        navLinks.classList.remove("show-menu");

        menuButton.textContent = "☰";

        menuButton.setAttribute("aria-expanded", "false");

    }

    if (menuButton && navLinks) {

        menuButton.addEventListener("click", () => {

            const isOpen = navLinks.classList.toggle("show-menu");

            menuButton.textContent = isOpen ? "✕" : "☰";

            menuButton.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

        });

        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", closeMobileMenu);

        });

    }


    /* ===== More Dropdown ===== */

    const dropdown = document.querySelector(".nav-dropdown");

    const dropdownToggle = document.querySelector(
        ".dropdown-toggle"
    );

    const dropdownMenu = document.querySelector(
        ".dropdown-menu"
    );

    function setDropdown(isOpen) {

        if (!dropdown || !dropdownToggle) return;

        dropdown.classList.toggle("open", isOpen);

        dropdownToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

    }

    if (dropdown && dropdownToggle && dropdownMenu) {

        dropdownToggle.addEventListener("click", event => {

            event.stopPropagation();

            setDropdown(
                !dropdown.classList.contains("open")
            );

        });

        document.addEventListener("click", event => {

            if (!dropdown.contains(event.target)) {

                setDropdown(false);

            }

        });

        dropdownMenu.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                setDropdown(false);

            });

        });

    }


    /* ===== Escape Key Support ===== */

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            setDropdown(false);

            closeMobileMenu();

        }

    });


    /* ===== Active Page Highlighting ===== */

    const currentPage = window.location.pathname
        .split("/")
        .pop()
        .toLowerCase();

    if (navLinks) {

        navLinks.querySelectorAll("a").forEach(link => {

            const linkURL = new URL(
                link.href,
                window.location.href
            );

            const linkPage = linkURL.pathname
                .split("/")
                .pop()
                .toLowerCase();

            const isActive =
                linkURL.origin === window.location.origin &&
                linkPage === currentPage;

            link.classList.toggle("active", isActive);

            if (isActive) {

                link.setAttribute("aria-current", "page");

            } else {

                link.removeAttribute("aria-current");

            }

        });

    }

    if (dropdownMenu && dropdownToggle) {

        const activeDropdownLink = dropdownMenu.querySelector(
            "a.active"
        );

        dropdownToggle.classList.toggle(
            "active",
            Boolean(activeDropdownLink)
        );

    }


    /* ===== Dynamic Footer Year ===== */

    const currentYear = new Date().getFullYear();

    const footerYear = document.getElementById("footerYear");

    const subpageYear = document.getElementById("subpageYear");

    if (footerYear) {

        footerYear.textContent = currentYear;

    }

    if (subpageYear) {

        subpageYear.textContent = currentYear;

    }


    /* ===== Section Visibility ===== */

    document.querySelectorAll(
        ".subpage-main .section"
    ).forEach(section => {

        section.classList.add("visible");

    });


    /* ===== Responsive Navigation Reset ===== */

    window.addEventListener("resize", () => {

        if (window.innerWidth > 900) {

            closeMobileMenu();

            setDropdown(false);

        }

    });

})();
