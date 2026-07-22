// ======================================
// Premium Newsletter
// ======================================

const newsletterForm = document.getElementById("newsletterForm");
const newsletterEmail = document.getElementById("newsletterEmail");
const newsletterMessage = document.querySelector(".newsletter-message");

if (newsletterForm) {

    const emailRegex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    newsletterForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const email =
            newsletterEmail.value.trim();

        if (!emailRegex.test(email)) {

            newsletterMessage.textContent =
                "Please enter a valid email address.";

            newsletterMessage.className =
                "newsletter-message error";

            newsletterEmail.focus();

            return;

        }

        const button =
            newsletterForm.querySelector("button");

        button.disabled = true;

        button.innerHTML =
            '<i class="fas fa-spinner fa-spin"></i> Subscribing...';

        // Fake Request

        setTimeout(() => {

            button.disabled = false;

            button.innerHTML =
                "Subscribe";

            newsletterMessage.textContent =
                "🎉 Thank you for subscribing!";

            newsletterMessage.className =
                "newsletter-message success";

            newsletterForm.reset();

        }, 1500);

    });

}