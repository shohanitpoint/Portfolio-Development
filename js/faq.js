// ======================================
// Premium FAQ
// ======================================

const faqItems = document.querySelectorAll(".faq-item");
const faqQuestions = document.querySelectorAll(".faq-question");
const faqSearch = document.getElementById("faqSearch");

// ======================================
// Accordion
// ======================================

faqQuestions.forEach((button) => {

    button.addEventListener("click", () => {

        const currentItem = button.parentElement;
        const answer = currentItem.querySelector(".faq-answer");

        const isOpen = currentItem.classList.contains("active");

        // Close all items
        faqItems.forEach((item) => {

            item.classList.remove("active");

            item.querySelector(".faq-question")
                .setAttribute("aria-expanded", "false");

            item.querySelector(".faq-answer").style.maxHeight = null;

        });

        // Open selected
        if (!isOpen) {

            currentItem.classList.add("active");

            button.setAttribute("aria-expanded", "true");

            answer.style.maxHeight =
                answer.scrollHeight + "px";

        }

    });

});

// ======================================
// FAQ Search
// ======================================

if (faqSearch) {

    faqSearch.addEventListener("input", function () {

        const keyword = this.value.toLowerCase().trim();

        faqItems.forEach(item => {

            const text =
                item.innerText.toLowerCase();

            if (text.includes(keyword)) {

                item.style.display = "";

            } else {

                item.style.display = "none";

            }

        });

    });

}

// ======================================
// Keyboard Navigation
// ======================================

faqQuestions.forEach((button, index) => {

    button.addEventListener("keydown", (e) => {

        if (e.key === "ArrowDown") {

            e.preventDefault();

            const next = faqQuestions[index + 1];

            if (next) next.focus();

        }

        if (e.key === "ArrowUp") {

            e.preventDefault();

            const prev = faqQuestions[index - 1];

            if (prev) prev.focus();

        }

        if (e.key === "Home") {

            e.preventDefault();

            faqQuestions[0].focus();

        }

        if (e.key === "End") {

            e.preventDefault();

            faqQuestions[faqQuestions.length - 1].focus();

        }

    });

});

faqItems.forEach(item => {

    const question =
        item.querySelector(".faq-question span");

    const original =
        question.dataset.original || question.textContent;

    question.dataset.original = original;

    if (!faqSearch.value) {

        question.innerHTML = original;

        return;

    }

    const regex = new RegExp(
        `(${faqSearch.value})`,
        "gi"
    );

    question.innerHTML =
        original.replace(
            regex,
            "<mark>$1</mark>"
        );

});

function debounce(fn, delay = 300){

    let timer;

    return (...args)=>{

        clearTimeout(timer);

        timer = setTimeout(()=>{

            fn(...args);

        }, delay);

    };

}

faqSearch.addEventListener(
    "input",
    debounce(function(){

        // search code

    },200)
);

const visibleItems = [...faqItems].filter(
    item => item.style.display !== "none"
);

let emptyState = document.querySelector(".faq-empty");

if(!emptyState){

    emptyState = document.createElement("p");

    emptyState.className = "faq-empty";

    emptyState.textContent = "No matching questions found.";

    document.querySelector(".faq-list")
        .after(emptyState);

}

emptyState.style.display =
    visibleItems.length ? "none" : "block";