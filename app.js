
/* =================================
   EXPLORE PAKISTAN WEBSITE
   Student: Umman Arshad
   Roll No: 2605279
================================= */

// MOBILE MENU
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
        navLinks.classList.toggle("show");
    });

    // Close menu after clicking a link
    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("show");
        });
    });
}

// DARK AND LIGHT MODE

// DARK AND LIGHT MODE

const themeToggle = document.getElementById("theme-toggle");

// Load saved theme
const savedTheme = localStorage.getItem("websiteTheme");

if (savedTheme === "dark") {
    document.body.classList.add("dark");
}

if (themeToggle) {

    themeToggle.textContent =
        document.body.classList.contains("dark") ? "☀️" : "🌙";

    themeToggle.addEventListener("click", function () {

        document.body.classList.toggle("dark");

        const isDark = document.body.classList.contains("dark");

        localStorage.setItem(
            "websiteTheme",
            isDark ? "dark" : "light"
        );

        themeToggle.textContent = isDark ? "☀️" : "🌙";

    });
}


// AUTOMATIC FOOTER YEAR
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// DESTINATION SEARCH



// DESTINATION FILTERS

const filterButtons = document.querySelectorAll(".filter-btn");
const destinationCards = document.querySelectorAll(".destination-card");

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Remove active class from all buttons
        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        // Activate clicked button
        button.classList.add("active");

        const category = button.dataset.category;

        // Show matching destinations
        destinationCards.forEach(function(card) {

            const cardCategory = card.dataset.category;

            if (category === "all" || cardCategory === category) {
                card.style.display = "";
            } else {
                card.style.display = "none";
            }

        });

    });

});


// FILTER BUTTON EVENTS

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        filterDestinations();

    });

});

// SEARCH EVENT

if (searchInput) {
    searchInput.addEventListener("input", filterDestinations);
}


// CONTACT FORM VALIDATION
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (formMessage) {
            formMessage.className = "";
            formMessage.textContent = "";
        }

        if (!name || !email || !message) {
            showFormMessage("Please fill in all fields.", "error");
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            showFormMessage("Please enter a valid email address.", "error");
            return;
        }

        showFormMessage(
            "Thank you! Your message has been submitted successfully.",
            "success"
        );

        contactForm.reset();
    });
}

// DISPLAY FORM MESSAGES
function showFormMessage(message, type) {

    if (formMessage) {
        formMessage.textContent = message;

        formMessage.className =
            type === "success" ? "form-success" : "form-error";
    }
}

