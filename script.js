// ============================================
// HTML5 LEARNING HUB
// Interactive JavaScript
// ============================================

document.addEventListener("DOMContentLoaded", () => {

    // 1. DYNAMIC COPYRIGHT YEAR

    const footerText = document.querySelector(".footer-bottom p");

    if (footerText) {
        footerText.innerHTML =
            `&copy; ${new Date().getFullYear()} HTML5 Learning Hub. All Rights Reserved.`;
    }


    // 2. BACK TO TOP BUTTON

    const topButton = document.createElement("button");

    topButton.innerHTML = "↑";

    topButton.setAttribute("aria-label", "Back to top");

    topButton.className = "back-to-top";

    document.body.appendChild(topButton);


    // 3. BUTTON VISIBILITY ON SCROLL

    window.addEventListener("scroll", () => {

        if (window.scrollY > 400) {
            topButton.classList.add("show");
        } else {
            topButton.classList.remove("show");
        }

    });


    // 4. BACK TO TOP FUNCTION

    topButton.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    // 5. ACTIVE NAVIGATION HIGHLIGHT

    const navLinks = document.querySelectorAll(
        ".main-navigation a"
    );

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            navLinks.forEach(item => {
                item.removeAttribute("aria-current");
            });

            link.setAttribute("aria-current", "location");

        });

    });


    // 6. SCROLL REVEAL ANIMATION

    const revealElements = document.querySelectorAll(
        ".about-card, .semantic-card, .feature-card, .roadmap-card, .seo-card"
    );

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if ("IntersectionObserver" in window && !reducedMotion) {

        const observer = new IntersectionObserver((entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.15
        });

        revealElements.forEach(element => {
            element.classList.add("reveal");
            observer.observe(element);
        });

    }


    // 7. WELCOME MESSAGE

    console.log(
        "Welcome to HTML5 Learning Hub! Happy Learning!"
    );

});