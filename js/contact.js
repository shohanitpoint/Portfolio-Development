// ======================================
// Premium Contact Form Validation
// ======================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const subjectInput = document.getElementById("subject");
    const messageInput = document.getElementById("message");

    const formMessage = document.querySelector(".form-message");
    const submitButton = document.querySelector(".contact-btn");

    const emailRegex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // ==========================
    // Create Error Element
    // ==========================

    function createError(input) {

        let error =
            input.parentElement.querySelector(".input-error");

        if (!error) {

            error = document.createElement("small");

            error.className = "input-error";

            input.parentElement.appendChild(error);

        }

        return error;

    }

    // ==========================
    // Show Error
    // ==========================

    function showError(input, message) {

        const error = createError(input);

        error.textContent = message;

        input.classList.add("invalid");

        input.classList.remove("valid");

    }

    // ==========================
    // Show Success
    // ==========================

    function showSuccess(input) {

        const error = createError(input);

        error.textContent = "";

        input.classList.remove("invalid");

        input.classList.add("valid");

    }

    // ==========================
    // Validation
    // ==========================

    function validateName() {

        const value = nameInput.value.trim();

        if (value.length < 3) {

            showError(nameInput,
                "Please enter at least 3 characters.");

            return false;

        }

        showSuccess(nameInput);

        return true;

    }

    function validateEmail() {

        const value = emailInput.value.trim();

        if (!emailRegex.test(value)) {

            showError(emailInput,
                "Please enter a valid email.");

            return false;

        }

        showSuccess(emailInput);

        return true;

    }

    function validateSubject() {

        const value = subjectInput.value.trim();

        if (value.length < 5) {

            showError(subjectInput,
                "Subject must be at least 5 characters.");

            return false;

        }

        showSuccess(subjectInput);

        return true;

    }

    function validateMessage() {

        const value = messageInput.value.trim();

        if (value.length < 20) {

            showError(messageInput,
                "Message must be at least 20 characters.");

            return false;

        }

        showSuccess(messageInput);

        return true;

    }

    // ==========================
    // Live Validation
    // ==========================

    nameInput.addEventListener("input", validateName);

    emailInput.addEventListener("input", validateEmail);

    subjectInput.addEventListener("input", validateSubject);

    messageInput.addEventListener("input", validateMessage);

    // ==========================
    // Submit
    // ==========================

    contactForm.addEventListener("submit", function(e){

        e.preventDefault();

        const honeypot =
            contactForm.website.value;

        if(honeypot){

            return;

        }

        const isValid =

            validateName() &&

            validateEmail() &&

            validateSubject() &&

            validateMessage();

        if(!isValid){

            formMessage.textContent =
                "Please fix the highlighted fields.";

            formMessage.className =
                "form-message error";

            return;

        }

        submitButton.classList.add("loading");

        formMessage.textContent = "";

        // EmailJS যাবে Part 10.4-এ

    });

}

const counter = document.getElementById("messageCount");

if(counter){

    messageInput.addEventListener("input",()=>{

        counter.textContent =
            messageInput.value.length;

    });

}


emailjs.send(
    "service_4cwn1ch",
    "template_ob37ur6",
    {
        from_name: nameInput.value.trim(),
        from_email: emailInput.value.trim(),
        subject: subjectInput.value.trim(),
        message: messageInput.value.trim()
    }
)
.then(() => {

    submitButton.classList.remove("loading");

    formMessage.textContent =
        "✅ Your message has been sent successfully.";

    formMessage.className =
        "form-message success";

    contactForm.reset();

    document
        .querySelectorAll(".valid")
        .forEach(el => el.classList.remove("valid"));

    if(counter){

        counter.textContent = "0";

    }

})
.catch(() => {

    submitButton.classList.remove("loading");

    formMessage.textContent =
        "❌ Failed to send message. Please try again.";

    formMessage.className =
        "form-message error";

});