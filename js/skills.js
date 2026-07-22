// ================================
// Premium Skills Animation
// ================================

const progressBars = document.querySelectorAll(".skill-progress");
const percentages = document.querySelectorAll(".skill-percent");

const skillsObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        // Animate Progress Bars
        progressBars.forEach(bar => {

            const target = bar.dataset.progress;

            bar.style.width = target + "%";

        });

        // Animate Percentages
        percentages.forEach(percent => {

            const target = Number(percent.dataset.percent);

            let current = 0;

            const speed = Math.max(1, Math.ceil(target / 60));

            function update() {

                current += speed;

                if (current >= target) {

                    percent.textContent = target + "%";

                    return;

                }

                percent.textContent = current + "%";

                requestAnimationFrame(update);

            }

            update();

        });

        observer.unobserve(entry.target);

    });

}, {
    threshold: 0.35
});

const skillsSection = document.querySelector(".skills");

if (skillsSection) {

    skillsObserver.observe(skillsSection);

}