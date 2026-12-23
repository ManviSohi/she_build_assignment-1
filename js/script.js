
// MOBILE NAVBAR

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("show");
    });
}


// COUNTDOWN TIMER

const daysElement = document.getElementById("days");

if (daysElement) {

    // Change this date according to the actual fest date.
    const festDate = new Date("February 15, 2027 09:00:00").getTime();

    function updateCountdown() {

        const now = new Date().getTime();
        const difference = festDate - now;

        if (difference <= 0) {
            daysElement.textContent = "00";
            document.getElementById("hours").textContent = "00";
            document.getElementById("minutes").textContent = "00";
            document.getElementById("seconds").textContent = "00";
            return;
        }

        const days = Math.floor(difference / (1000 * 60 * 60 * 24));

        const hours = Math.floor(
            (difference / (1000 * 60 * 60)) % 24
        );

        const minutes = Math.floor(
            (difference / (1000 * 60)) % 60
        );

        const seconds = Math.floor(
            (difference / 1000) % 60
        );

        daysElement.textContent = days;
        document.getElementById("hours").textContent = hours;
        document.getElementById("minutes").textContent = minutes;
        document.getElementById("seconds").textContent = seconds;
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
}


// EVENT CATEGORY FILTER

const filterButtons = document.querySelectorAll(".filter-btn");
const eventCards = document.querySelectorAll(".event-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const category = button.dataset.category;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        eventCards.forEach(card => {

            if (
                category === "all" ||
                card.dataset.category === category
            ) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }

        });

    });

});


// REGISTRATION FORM

const registrationForm = document.getElementById("registrationForm");

if (registrationForm) {

    registrationForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const college = document.getElementById("college").value.trim();
        const selectedEvent = document.getElementById("event").value;

        if (!name || !email || !phone || !college || !selectedEvent) {
            alert("Please fill all the fields.");
            return;
        }

        if (!/^[6-9]\d{9}$/.test(phone)) {
            alert("Enter a valid 10-digit phone number.");
            return;
        }

        const registration = {
            name: name,
            email: email,
            phone: phone,
            college: college,
            event: selectedEvent
        };

        let registrations = JSON.parse(
            localStorage.getItem("registrations") || "[]"
        );

        registrations.push(registration);

        localStorage.setItem(
            "registrations",
            JSON.stringify(registrations)
        );

        document.getElementById("registrationMessage").textContent =
            "Registration successful!";

        registrationForm.reset();

    });

}


// CONTACT FORM

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const message = document.getElementById("contactMessage").value.trim();

        if (!name || !email || !message) {
            alert("Please fill all fields.");
            return;
        }

        document.getElementById("contactResponse").textContent =
            "Thank you! Your message has been received.";

        contactForm.reset();

    });

}
