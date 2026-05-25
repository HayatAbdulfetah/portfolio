// MENU TOGGLE
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

// SMOOTH SCROLL
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e){
        e.preventDefault();
        document.querySelector(this.getAttribute("href"))
        .scrollIntoView({ behavior: "smooth" });
    });
});

// PROJECT CARD CLICK EFFECT
document.querySelectorAll(".project-card").forEach(card => {
    card.addEventListener("click", () => {
        card.style.transform = "scale(0.95)";
        setTimeout(() => card.style.transform = "", 150);
    });
});

// ABOUT SECTION TOGGLE
const toggleBioBtn = document.getElementById("toggleBioBtn");
const bioText = document.getElementById("bioText");

if (toggleBioBtn && bioText) {
    toggleBioBtn.addEventListener("click", () => {
        bioText.classList.toggle("collapsed");
        toggleBioBtn.textContent = bioText.classList.contains("collapsed") ? "Read More" : "Show Less";
    });
}

// CONTACT FORM HANDLER
const form = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

form.addEventListener("submit", async function(e){
    e.preventDefault();

    if (window.location.protocol === 'file:') {
        formMessage.textContent = "Contact form requires the server to be running. Start with `npm start` and open http://localhost:3000.";
        return;
    }

    const messageData = {
        name: form.name.value.trim(),
        email: form.email.value.trim(),
        message: form.message.value.trim()
    };

    if (!messageData.name || !messageData.email || !messageData.message) {
        formMessage.textContent = "Please fill in all fields.";
        return;
    }

    formMessage.textContent = "Sending message...";

    try {
        const response = await fetch('/api/contact', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(messageData)
        });

        const result = await response.json();

        if (!response.ok) {
            const errorText = result.error || `Server error (${response.status})`;
            throw new Error(errorText);
        }

        formMessage.textContent = "Thanks! Your message has been sent.";
        form.reset();
    } catch (error) {
        console.error(error);
        formMessage.textContent = error.message.includes('Failed to fetch')
            ? "Oops! Unable to reach the server. Start the app with `npm start`."
            : `Oops! ${error.message}`;
    }
});
