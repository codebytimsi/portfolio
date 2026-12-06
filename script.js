"use strict";


/* ================= MOBILE NAVIGATION ================= */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");
const navbar = document.querySelector(".navbar");


if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", () => {

        navLinks.classList.toggle("active");

        const isOpen =
            navLinks.classList.contains("active");

        menuBtn.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuBtn.setAttribute(
            "aria-label",
            isOpen
                ? "Close navigation"
                : "Open navigation"
        );

    });


    document
        .querySelectorAll(".nav-links a")
        .forEach((link) => {

            link.addEventListener("click", () => {

                navLinks.classList.remove("active");

                menuBtn.setAttribute(
                    "aria-expanded",
                    "false"
                );

                menuBtn.setAttribute(
                    "aria-label",
                    "Open navigation"
                );

            });

        });

}


/* ================= NAVBAR SCROLL ================= */

window.addEventListener("scroll", () => {

    if (!navbar) return;

    if (window.scrollY > 25) {

        navbar.style.filter =
            "drop-shadow(0 8px 18px rgba(71, 57, 66, 0.05))";

    } else {

        navbar.style.filter = "none";

    }

});


/* ================= CLOSE MENU OUTSIDE ================= */

document.addEventListener("click", (event) => {

    if (!navbar || !navLinks || !menuBtn) return;

    if (!navbar.contains(event.target)) {

        navLinks.classList.remove("active");

        menuBtn.setAttribute(
            "aria-expanded",
            "false"
        );

        menuBtn.setAttribute(
            "aria-label",
            "Open navigation"
        );

    }

});


/* ================= CURRENT YEAR ================= */

const year = document.getElementById("year");

if (year) {

    year.textContent =
        new Date().getFullYear();

}


/* ================= SCROLL REVEAL ================= */

const revealElements =
    document.querySelectorAll(
        `
        .section-heading,
        .about-intro,
        .about-card,
        .skill-card,
        .project-card,
        .education-card,
        .contact-card
        `
    );


revealElements.forEach((element) => {

    element.classList.add("reveal");

});


const observer =
    new IntersectionObserver(
        (entries, obs) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "visible"
                    );

                    obs.unobserve(
                        entry.target
                    );

                }

            });

        },
        {
            threshold: 0.12,

            rootMargin:
                "0px 0px -40px 0px"
        }
    );


revealElements.forEach((element) => {

    observer.observe(element);

});


/* ================= HERO CODE CARD HOVER ================= */

const codeCard =
    document.querySelector(".code-card");


const heroVisual =
    document.querySelector(".hero-visual");


if (
    codeCard &&
    heroVisual &&
    window.matchMedia("(pointer: fine)").matches
) {

    heroVisual.addEventListener(
        "mousemove",
        (event) => {

            const rect =
                heroVisual.getBoundingClientRect();

            const x =
                (event.clientX - rect.left)
                / rect.width
                - 0.5;

            const y =
                (event.clientY - rect.top)
                / rect.height
                - 0.5;

            codeCard.style.transform =
                `rotate(2deg) translate(${x * 7}px, ${y * 7}px)`;

        }
    );


    heroVisual.addEventListener(
        "mouseleave",
        () => {

            codeCard.style.transform =
                "rotate(2deg) translate(0, 0)";

        }
    );

}