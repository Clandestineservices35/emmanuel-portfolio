/* =========================================
   WEBSITE COMPONENT LOADER
========================================= */

document.addEventListener("DOMContentLoaded", async function () {

    console.log("Emmanuel Portfolio Website Loaded Successfully!");

    // COMPONENTS TO LOAD
    const components = [
        {
            file: "components/navbar.html",
            container: "navbar-container"
        },
        {
            file: "components/hero.html",
            container: "hero-container"
        },
        {
            file: "components/about.html",
            container: "about-container"
        },
        {
            file: "components/services.html",
            container: "services-container"
        },
        {
            file: "components/skills.html",
            container: "skills-container"
        },
        {
            file: "components/projects.html",
            container: "projects-container"
        },
        {
            file: "components/experience.html",
            container: "experience-container"
        },
        {
          file: "components/education.html",
              container: "education-container"
        },
        {
            file: "components/testimonials.html",
            container: "testimonials-container"
        },
        {
            file: "components/contact.html",
            container: "contact-container"
        },
        {
            file: "components/footer.html",
            container: "footer-container"
        },
    ];

    // LOAD WEBSITE COMPONENTS CONCURRENTLY
async function loadComponents() {

    await Promise.all(

        components.map(async (component) => {

            try {

                const response = await fetch(component.file);

                if (!response.ok) {
                    throw new Error(`Unable to load ${component.file}`);
                }

                const html = await response.text();

                document.getElementById(component.container).innerHTML = html;

                console.log(`${component.file} loaded successfully!`);

            } catch (error) {

                console.error(error);

            }

        })

    );

}

    // WAIT UNTIL COMPONENTS ARE LOADED
    await loadComponents();

    /* =========================================
   PROJECT IMAGE CAROUSELS
========================================= */

document.querySelectorAll("[data-carousel]").forEach(carousel => {

    const slides = carousel.querySelectorAll(".carousel-slide");
    const dots = carousel.querySelectorAll(".carousel-dot");
    const prevButton = carousel.querySelector(".carousel-arrow.prev");
    const nextButton = carousel.querySelector(".carousel-arrow.next");

    let currentIndex = 0;

    function showSlide(index) {

        currentIndex = (index + slides.length) % slides.length;

        slides.forEach((slide, i) => {
            slide.classList.toggle("active", i === currentIndex);
        });

        dots.forEach((dot, i) => {
            dot.classList.toggle("active", i === currentIndex);
        });

    }

    prevButton.addEventListener("click", () => {
        showSlide(currentIndex - 1);
    });

    nextButton.addEventListener("click", () => {
        showSlide(currentIndex + 1);
    });

    dots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
            showSlide(index);
        });
    });

    showSlide(0);

});

    /* =========================================
   CONTACT FORM SUBMISSION
========================================= */

const contactForm = document.getElementById("contact-form");

console.log("Contact form detected:", contactForm);

if (contactForm) {

    contactForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const formStatus = document.getElementById("form-status");
        const submitButton = contactForm.querySelector('[type="submit"]');

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        formStatus.textContent = "Sending your message...";
        formStatus.style.color = "#FCCB47";

        try {

            const response = await fetch(
                "https://api.web3forms.com/submit",
                {
                    method: "POST",
                    body: new FormData(contactForm)
                }
            );

            const result = await response.json();

            if (result.success) {

                formStatus.textContent =
                    "Thank you! Your message has been sent successfully.";

                formStatus.style.color = "#FCCB47";

                contactForm.reset();

            } else {

                throw new Error(result.message || "Message could not be sent.");

            }

        } catch (error) {

            formStatus.textContent =
                "Sorry, something went wrong. Please try again.";

            formStatus.style.color = "#ff6b6b";

            console.error("Contact form error:", error);

        } finally {

            submitButton.disabled = false;
            submitButton.textContent = "Send Message";

        }

    });

}

    // MOBILE NAVIGATION
    const menuToggle = document.getElementById("menu-toggle");
    const navigation = document.getElementById("main-navigation");

    if (menuToggle && navigation) {

        menuToggle.addEventListener("click", function () {

            const isOpen = navigation.classList.toggle("active");

            menuToggle.setAttribute("aria-expanded", isOpen);

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );

        });

        // CLOSE MENU WHEN A NAVIGATION LINK IS CLICKED
        navigation.querySelectorAll(".nav-link").forEach(link => {

            link.addEventListener("click", function () {

                navigation.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open navigation menu");

            });

        });

        // CLOSE MENU WHEN ESCAPE IS PRESSED
        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {

                navigation.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open navigation menu");

            }

        });

    }

    // AUTOMATIC COPYRIGHT YEAR
const currentYear = document.getElementById("current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}
});