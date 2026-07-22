// ======================================
// Premium Portfolio Filter
// ======================================

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove Active Button

        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        const filter = button.dataset.filter;

        projectCards.forEach(card => {

            const category = card.dataset.category;

            if (filter === "all" || category === filter) {

                card.classList.remove("hide");

                requestAnimationFrame(() => {

                    card.classList.add("show");

                });

            } else {

                card.classList.remove("show");

                card.classList.add("hide");

            }

        });

    });

});

// ================================
// Initial Animation
// ================================

window.addEventListener("load", () => {

    projectCards.forEach(card => {

        card.classList.add("show");

    });

});

// ================================
// Reveal Animation
// ================================

const portfolioObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            projectCards.forEach((card, index) => {

                setTimeout(() => {

                    card.classList.add("show");

                }, index * 120);

            });

        }

    });

}, {

    threshold: .2

});

const portfolioSection = document.querySelector(".portfolio");

if (portfolioSection) {

    portfolioObserver.observe(portfolioSection);

}
filterButtons.forEach(button => {

    button.addEventListener("keydown", e => {

        if (e.key === "Enter" || e.key === " ") {

            e.preventDefault();

            filterProjects(filter);

        }

    });

});

function filterProjects(filter) {

    projectCards.forEach(card => {

        const match =
            filter === "all" ||
            card.dataset.category === filter;

        if (match) {

            card.style.display = "block";

            requestAnimationFrame(() => {

                card.classList.remove("hide");
                card.classList.add("show");

            });

        } else {

            card.classList.remove("show");
            card.classList.add("hide");

            setTimeout(() => {

                card.style.display = "none";

            }, 450);

        }

    });

}