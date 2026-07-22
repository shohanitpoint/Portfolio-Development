/*==================================================
            FOOTER JAVASCRIPT
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    // ===============================
    // Dynamic Copyright Year
    // ===============================

    const currentYear =
        document.getElementById("currentYear");

    if (currentYear) {

        currentYear.textContent =
            new Date().getFullYear();

    }

    // ===============================
    // Footer Active Links
    // ===============================

    const footerLinks =
        document.querySelectorAll(".footer a[href^='#']");

    const sections =
        document.querySelectorAll("section[id]");

    function updateActiveFooterLink() {

        const scrollY = window.pageYOffset;

        sections.forEach(section => {

            const top =
                section.offsetTop - 120;

            const height =
                section.offsetHeight;

            const id =
                section.getAttribute("id");

            const link =
                document.querySelector(
                    `.footer a[href="#${id}"]`
                );

            if (!link) return;

            if (
                scrollY >= top &&
                scrollY < top + height
            ) {

                footerLinks.forEach(item =>
                    item.classList.remove("active")
                );

                link.classList.add("active");

            }

        });

    }

    window.addEventListener(
        "scroll",
        updateActiveFooterLink,
        { passive: true }
    );

    updateActiveFooterLink();

    // ===============================
    // Smooth Footer Navigation
    // ===============================

    footerLinks.forEach(link => {

        link.addEventListener("click", e => {

            const target =
                document.querySelector(
                    link.getAttribute("href")
                );

            if (!target) return;

            e.preventDefault();

            target.scrollIntoView({

                behavior: "smooth",

                block: "start"

            });

        });

    });

    // ===============================
    // Footer Reveal
    // ===============================

    const footer =
        document.querySelector(".footer");

    if ("IntersectionObserver" in window && footer) {

        const observer =
            new IntersectionObserver(entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        footer.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            }, {

                threshold: 0.15

            });

        observer.observe(footer);

    }

});