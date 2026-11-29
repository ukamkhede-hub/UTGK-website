// =========================================================
// UTGK ELECTRICAL CONTRACTORS
// MAIN JAVASCRIPT
// =========================================================


// =========================================================
// PAGE LOADER
// =========================================================

const pageLoader = document.getElementById("pageLoader");

window.addEventListener("load", () => {
    setTimeout(() => {
        pageLoader.classList.add("hide");
    }, 500);
});


// =========================================================
// MOBILE NAVIGATION
// =========================================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// =========================================================
// ENGLISH / MARATHI LANGUAGE SWITCH
// ENGLISH DEFAULT
// =========================================================

let currentLanguage = "en";

const languageBtn = document.getElementById("languageBtn");

document.querySelectorAll("[data-en]").forEach(element => {
    element.innerHTML = element.dataset.en;
});

if (languageBtn) {

    languageBtn.textContent = "मराठी";

    languageBtn.addEventListener("click", () => {

        currentLanguage = currentLanguage === "en" ? "mr" : "en";
        
        document.body.classList.toggle("lang-mr", currentLanguage === "mr");

        document.querySelectorAll("[data-en]").forEach(element => {

            const translatedText = element.dataset[currentLanguage];

            if (translatedText !== undefined) {
                element.innerHTML = translatedText;
            }

        });

        languageBtn.textContent =
            currentLanguage === "en" ? "मराठी" : "English";

    });

}


// =========================================================
// CURRENT YEAR
// =========================================================

document.getElementById("year").textContent =
    new Date().getFullYear();


// =========================================================
// HEADER SCROLL EFFECT
// =========================================================

const header = document.getElementById("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }

});


// =========================================================
// SCROLL REVEAL ANIMATION
// =========================================================

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});


// =========================================================
// ACTIVE NAVIGATION
// =========================================================

const sections = document.querySelectorAll("main section[id]");

const navItems = document.querySelectorAll(".nav-links a");

const sectionObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const currentId = entry.target.getAttribute("id");

            navItems.forEach(link => {

                link.classList.remove("active");

                if (link.getAttribute("href") === `#${currentId}`) {
                    link.classList.add("active");
                }

            });

        }

    });

}, {
    rootMargin: "-30% 0px -60% 0px"
});

sections.forEach(section => {
    sectionObserver.observe(section);
});


// =========================================================
// STATISTICS COUNTER
// =========================================================

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        const counter = entry.target;

        const target = Number(counter.dataset.target);

        const duration = 1500;

        const startTime = performance.now();

        function updateCounter(currentTime) {

            const elapsed = currentTime - startTime;

            const progress = Math.min(elapsed / duration, 1);

            const easedProgress = 1 - Math.pow(1 - progress, 3);

            const currentValue = Math.floor(target * easedProgress);

            counter.textContent = currentValue;

            if (progress < 1) {

                requestAnimationFrame(updateCounter);

            } else {

                counter.textContent = target;

            }

        }

        requestAnimationFrame(updateCounter);

        counterObserver.unobserve(counter);

    });

}, {
    threshold: 0.5
});

counters.forEach(counter => {
    counterObserver.observe(counter);
});


// =========================================================
// PROJECT LIGHTBOX
// =========================================================

const projectCards = document.querySelectorAll(".project-card");

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightboxImage");

const lightboxTitle = document.getElementById("lightboxTitle");

const lightboxClose = document.getElementById("lightboxClose");

const lightboxPrev = document.getElementById("lightboxPrev");

const lightboxNext = document.getElementById("lightboxNext");

let currentProjectIndex = 0;

const projectData = Array.from(projectCards).map(card => ({
    image: card.dataset.image,
    title: card.dataset.title
}));

function openLightbox(index) {

    currentProjectIndex = index;

    updateLightbox();

    lightbox.classList.add("active");

    document.body.classList.add("no-scroll");

}

function updateLightbox() {

    const project = projectData[currentProjectIndex];

    lightboxImage.src = project.image;

    lightboxImage.alt = project.title;

    lightboxTitle.textContent = project.title;

}

function closeLightbox() {

    lightbox.classList.remove("active");

    document.body.classList.remove("no-scroll");

}

function showNextProject() {

    currentProjectIndex++;

    if (currentProjectIndex >= projectData.length) {
        currentProjectIndex = 0;
    }

    updateLightbox();

}

function showPreviousProject() {

    currentProjectIndex--;

    if (currentProjectIndex < 0) {
        currentProjectIndex = projectData.length - 1;
    }

    updateLightbox();

}

projectCards.forEach((card, index) => {

    card.addEventListener("click", () => {
        openLightbox(index);
    });

});

lightboxClose.addEventListener("click", closeLightbox);

lightboxNext.addEventListener("click", showNextProject);

lightboxPrev.addEventListener("click", showPreviousProject);

lightbox.addEventListener("click", event => {

    if (event.target === lightbox) {
        closeLightbox();
    }

});


// Keyboard Controls

document.addEventListener("keydown", event => {

    if (!lightbox.classList.contains("active")) return;

    if (event.key === "Escape") {
        closeLightbox();
    }

    if (event.key === "ArrowRight") {
        showNextProject();
    }

    if (event.key === "ArrowLeft") {
        showPreviousProject();
    }

});


// =========================================================
// FAQ ACCORDION
// =========================================================

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const question = item.querySelector(".faq-question");

    const answer = item.querySelector(".faq-answer");

    question.addEventListener("click", () => {

        const isActive = item.classList.contains("active");

        // Close other questions

        faqItems.forEach(faq => {

            faq.classList.remove("active");

            faq.querySelector(".faq-answer").style.maxHeight = null;

        });

        // Open clicked question

        if (!isActive) {

            item.classList.add("active");

            answer.style.maxHeight = answer.scrollHeight + "px";

        }

    });

});


// =========================================================
// BACK TO TOP
// =========================================================

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});

backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// =========================================================
// TOAST MESSAGE
// =========================================================

const toast = document.getElementById("toast");

const toastMessage = document.getElementById("toastMessage");

let toastTimer;

function showToast(message) {

    toastMessage.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {

        toast.classList.remove("show");

    }, 3500);

}


// =========================================================
// CONTACT FORM - WHATSAPP ENQUIRY
// =========================================================

// WhatsApp number with country code, without + or spaces.

const WHATSAPP_NUMBER = "917020034584";

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", event => {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const service = document.getElementById("service").value;

    const message = document.getElementById("message").value.trim();


    // Validation

    if (!name || !email || !phone || !service || !message) {

        showToast("Please fill in all fields.");

        return;

    }


    if (!contactForm.checkValidity()) {

        contactForm.reportValidity();

        return;

    }


    // Create enquiry

    const enquiry =

`NEW CUSTOMER ENQUIRY - UTGK ELECTRICAL CONTRACTORS

Name: ${name}

Email: ${email}

Phone: ${phone}

Service Required: ${service}

Project Details:
${message}

Main Office: Hingoli, Maharashtra

Sub-Branch: Nagpur, Maharashtra`;


    const whatsappURL =
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(enquiry)}`;


    // Open WhatsApp

    const whatsappWindow = window.open(whatsappURL, "_blank");

    if (whatsappWindow) {
        whatsappWindow.opener = null;
    }


    showToast("Enquiry prepared. Send it through WhatsApp.");


    // Reset form

    contactForm.reset();

});


// =========================================================
// WHATSAPP FLOAT BUTTON
// =========================================================

const whatsappFloat = document.getElementById("whatsappFloat");

whatsappFloat.addEventListener("click", () => {

    const message = encodeURIComponent(
        "Hello UTGK Electrical Contractors! I would like to know more about your electrical services."
    );

    whatsappFloat.href =
        `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

});


// =========================================================
// SMOOTH SCROLL FOR INTERNAL LINKS
// =========================================================

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", event => {

        const targetId = link.getAttribute("href");

        if (!targetId || targetId === "#") return;

        const targetElement = document.querySelector(targetId);

        if (!targetElement) return;

        event.preventDefault();

        targetElement.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});


// =========================================================
// MOBILE NAV CLOSE WHEN CLICKING OUTSIDE
// =========================================================

document.addEventListener("click", event => {

    const clickedInsideNav = navLinks.contains(event.target);

    const clickedMenuButton = menuToggle.contains(event.target);

    if (
        navLinks.classList.contains("active") &&
        !clickedInsideNav &&
        !clickedMenuButton
    ) {

        navLinks.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    }

});


// =========================================================
// END OF UTGK JAVASCRIPT
// =========================================================