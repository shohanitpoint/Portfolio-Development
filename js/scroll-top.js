/*==================================================
        SCROLL TO TOP + READING PROGRESS
==================================================*/

const scrollTopBtn = document.getElementById("scrollTop");

if (scrollTopBtn) {

    let ticking = false;

    function updateScrollProgress() {

        const scrollTop =
            window.pageYOffset || document.documentElement.scrollTop;

        const documentHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const progress =
            documentHeight > 0
                ? (scrollTop / documentHeight) * 100
                : 0;

        // Progress Ring
        scrollTopBtn.style.setProperty(
            "--progress",
            `${progress}%`
        );

        // Show / Hide Button
        if (scrollTop > 400) {

            scrollTopBtn.classList.add("show");

        } else {

            scrollTopBtn.classList.remove("show");

        }

        ticking = false;

    }

    function onScroll() {

        if (!ticking) {

            requestAnimationFrame(updateScrollProgress);

            ticking = true;

        }

    }

    window.addEventListener("scroll", onScroll, {
        passive: true
    });

    updateScrollProgress();

    // Smooth Scroll

    scrollTopBtn.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}