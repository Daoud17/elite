const hamburger = document.getElementById("hamburger");
const navbar = document.getElementById("navbar");

hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navbar.classList.toggle("active");
});

/* ==========================
CHANGING HERO WORD
========================== */

const words = [
    "Excellence",
    "Innovation",
    "Sustainability",
    "Professionalism",
    "Trust",
    "Reliability"
];

const changingWord = document.getElementById("changing-word");

let index = 0;

setInterval(() => {

    index++;

    if (index >= words.length) {
        index = 0;
    }

    changingWord.style.opacity = 0;

    setTimeout(() => {
        changingWord.textContent = words[index];
        changingWord.style.opacity = 1;
    }, 300);

}, 2500);


/* ==========================
CONTACT FORM
========================== */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    const phoneError = document.getElementById("phoneError");
    const emailError = document.getElementById("emailError");
    const successMessage = document.getElementById("successMessage");

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        phoneError.style.display = "none";
        emailError.style.display = "none";
        successMessage.style.display = "none";

        const firstName = document.getElementById("firstName").value.trim();
        const lastName = document.getElementById("lastName").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        let valid = true;

        // Lebanese phone numbers
        const phonePattern = /^\+961\s?(3|70|71|76|78|79|81)\s?\d{3}\s?\d{3}$/;

        // Email
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (
            firstName === "" ||
            lastName === "" ||
            phone === "" ||
            email === "" ||
            message === ""
        ) {
            return;
        }

        if (!phonePattern.test(phone)) {

            phoneError.textContent =
                "Please enter a valid Lebanese phone number (e.g. +961 81 661 148).";

            phoneError.style.display = "block";

            valid = false;
        }

        if (!emailPattern.test(email)) {

            emailError.textContent =
                "Please enter a valid email address.";

            emailError.style.display = "block";

            valid = false;
        }

        if (!valid) return;

        successMessage.style.display = "block";

        contactForm.reset();

        setTimeout(function () {

            successMessage.style.display = "none";

        }, 5000);

    });

}

/* ==========================
COUNTER
========================== */

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const counter = entry.target;
            const target = +counter.dataset.target;

            let count = 0;

            const increment = target / 80;

            const updateCounter = () => {

                count += increment;

                if (count < target) {

                    counter.innerText = Math.ceil(count);

                    requestAnimationFrame(updateCounter);

                } else {

                    counter.innerText = target;

                }

            };

            updateCounter();

            counterObserver.unobserve(counter);

        }

    });

}, { threshold: .5 });

counters.forEach(counter => {

    counterObserver.observe(counter);

});