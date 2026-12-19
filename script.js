
// Mobile Navigation
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("active");

    menuBtn.textContent = isOpen ? "✕" : "☰";
    menuBtn.setAttribute("aria-expanded", isOpen);
    menuBtn.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );
});

// Close navigation after selecting a link
document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuBtn.textContent = "☰";
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.setAttribute("aria-label", "Open navigation menu");
    });
});

// FAQ Accordion
const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(function (question) {
    question.addEventListener("click", function () {
        const faqItem = question.closest(".faq-item");
        const isOpen = faqItem.classList.toggle("active");
        const icon = question.querySelector("span");

        question.setAttribute("aria-expanded", isOpen);
        icon.textContent = isOpen ? "−" : "+";
    });
});

// Contact Form Validation
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    formMessage.className = "";

    if (name.length < 2) {
        showMessage("Please enter a name with at least 2 characters.", false);
        return;
    }

    if (!emailPattern.test(email)) {
        showMessage("Please enter a valid email address.", false);
        return;
    }

    if (message.length < 5) {
        showMessage("Your message must contain at least 5 characters.", false);
        return;
    }

    showMessage(
        "Your details passed validation. Please use the official email above to send your enquiry.",
        true
    );

    contactForm.reset();
});

// Display form messages
function showMessage(message, success) {
    formMessage.textContent = message;
    formMessage.className = success ? "success" : "error";
}
