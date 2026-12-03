const themeBtn = document.querySelector("#theme-btn");

if (themeBtn !== null) {

    themeBtn.addEventListener("click", function() {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode") === true) {
            themeBtn.textContent = "☀️";
        } else {
            themeBtn.textContent = "🌙";
        }

    });

}
// Contact Form with EmailJS

if (typeof emailjs !== "undefined") {

    emailjs.init({
        publicKey: "kWmW0l44NCR84DIQ8"
    });

    const contactForm = document.querySelector("#contact-form");
    const formStatus = document.querySelector("#form-status");

    if (contactForm !== null) {

        contactForm.addEventListener("submit", function(event) {

            event.preventDefault();

            const submitButton = contactForm.querySelector(
                'button[type="submit"]'
            );

            submitButton.disabled = true;
            submitButton.textContent = "Sending...";

            emailjs.sendForm(
                "service_qd6n2nm",
                "template_v0gi3kw",
                contactForm
            )
            .then(function() {

                formStatus.textContent =
                    "Your message has been sent successfully!";

                formStatus.style.color = "green";

                contactForm.reset();

            })
            .catch(function(error) {

                console.error("EmailJS error:", error);

                formStatus.textContent =
                    "Failed to send message. Please try again.";

                formStatus.style.color = "red";

            })
            .finally(function() {

                submitButton.disabled = false;
                submitButton.textContent = "Send Message";

            });

        });

    }
}