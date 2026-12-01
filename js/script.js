// ===================================
// BHAVANI PORTFOLIO - JAVASCRIPT
// ===================================

document.addEventListener("DOMContentLoaded", function () {

    // 1. Active Navigation Link
    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll(".navbar a, .nav-links a").forEach(link => {
        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {
            link.style.color = "#ffd6ed";
            link.style.fontWeight = "bold";
        }
    });

    // 2. Contact Form
    const contactForm = document.getElementById("contactForm");
    const formMessage = document.getElementById("formMessage");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const subject = document.getElementById("subject").value.trim();
            const message = document.getElementById("message").value.trim();

            if (!name || !email || !subject || !message) {
                formMessage.textContent = "Please fill in all fields.";
                return;
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {
                formMessage.textContent = "Please enter a valid email address.";
                return;
            }

            formMessage.textContent =
                "Thank you, " + name +
                "! Your form was validated successfully. This demo does not send messages yet.";

            formMessage.style.color = "#8b35d1";

            contactForm.reset();
        });
    }

    // 3. Current Year in Footer
    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

});