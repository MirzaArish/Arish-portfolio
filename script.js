
// Welcome Message

console.log("Welcome to Arish's Portfolio!");


// Current Year

const year = new Date().getFullYear();

console.log("Current Year:", year);


// Button Click Event

const contactButton = document.querySelector(".btn");

contactButton.addEventListener("click", function() {

    console.log("Contact button clicked!");

});

// Mobile Navigation Menu

const menuToggle = document.querySelector("#menu-toggle");

const navbar = document.querySelector("#navbar");

menuToggle.addEventListener("click", function() {

    navbar.classList.toggle("active");

    const isOpen = navbar.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


// Close menu after clicking a navigation link

const navLinks = document.querySelectorAll("#navbar a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navbar.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute("aria-label", "Open navigation menu");

    });

});

// Select Form Elements

const form = document.querySelector("#contact-form");

const nameInput = document.querySelector("#name");

const emailInput = document.querySelector("#email");

const subjectInput = document.querySelector("#subject");

const messageInput = document.querySelector("#message");

const formMessage = document.querySelector("#form-message");


// Form Submit Event

form.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get User Values

    const name = nameInput.value.trim();

    const email = emailInput.value.trim();

    const subject = subjectInput.value.trim();

    const message = messageInput.value.trim();


    // Empty Field Validation

    if (
        name === "" ||
        email === "" ||
        subject === "" ||
        message === ""
    ) {

        formMessage.textContent = "Please fill all fields.";

        formMessage.style.color = "red";

        return;
    }


    // Email Validation

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        formMessage.textContent = "Please enter a valid email.";

        formMessage.style.color = "red";

        return;
    }


    // Success Message

    formMessage.textContent = "Form submitted successfully!";

    formMessage.style.color = "lightgreen";


    // Clear Form

    form.reset();

});
