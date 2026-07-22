// ======================================
// Premium Testimonial Slider
// ======================================

const track = document.querySelector(".testimonial-track");
const slides = document.querySelectorAll(".testimonial-card");
const dots = document.querySelectorAll(".dot");
const prevBtn = document.querySelector(".testimonial-prev");
const nextBtn = document.querySelector(".testimonial-next");

if (track && slides.length) {

    let current = 0;
    let autoSlide;

    function updateSlider() {

        track.style.transform = `translateX(-${current * 100}%)`;

        dots.forEach(dot => dot.classList.remove("active"));

        if (dots[current]) {

            dots[current].classList.add("active");

        }

    }

    function nextSlide() {

        current++;

        if (current >= slides.length) {

            current = 0;

        }

        updateSlider();

    }

    function prevSlide() {

        current--;

        if (current < 0) {

            current = slides.length - 1;

        }

        updateSlider();

    }

    function startAutoSlide() {

        stopAutoSlide();

        autoSlide = setInterval(nextSlide, 5000);

    }

    function stopAutoSlide() {

        clearInterval(autoSlide);

    }

    nextBtn.addEventListener("click", () => {

        nextSlide();

        startAutoSlide();

    });

    prevBtn.addEventListener("click", () => {

        prevSlide();

        startAutoSlide();

    });

    dots.forEach((dot, index) => {

        dot.addEventListener("click", () => {

            current = index;

            updateSlider();

            startAutoSlide();

        });

    });

    track.addEventListener("mouseenter", stopAutoSlide);
    track.addEventListener("mouseleave", startAutoSlide);

    updateSlider();
    startAutoSlide();

}

let startX = 0;
let endX = 0;

track.addEventListener("touchstart", e => {

    startX = e.changedTouches[0].clientX;

}, { passive: true });

track.addEventListener("touchend", e => {

    endX = e.changedTouches[0].clientX;

    const distance = startX - endX;

    if (distance > 50) {

        nextSlide();

        startAutoSlide();

    }

    if (distance < -50) {

        prevSlide();

        startAutoSlide();

    }

}, { passive: true });

document.addEventListener("keydown", e => {

    if (e.key === "ArrowRight") {

        nextSlide();

        startAutoSlide();

    }

    if (e.key === "ArrowLeft") {

        prevSlide();

        startAutoSlide();

    }

});

document.addEventListener("visibilitychange", () => {

    if (document.hidden) {

        stopAutoSlide();

    } else {

        startAutoSlide();

    }

});

let timer;

function startAutoSlide() {

    stopAutoSlide();

    timer = setTimeout(function run() {

        nextSlide();

        timer = setTimeout(run, 5000);

    }, 5000);

}

function stopAutoSlide() {

    clearTimeout(timer);

}