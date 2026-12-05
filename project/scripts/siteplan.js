
// CURRENT YEAR IN FOOTER

const yearElements = document.querySelectorAll(".current-year");

yearElements.forEach((element) => {
    element.textContent = new Date().getFullYear();
});


// MOBILE NAVIGATION

const menuButton = document.querySelector("#menu-button");
const navigation = document.querySelector("#navigation");

if (menuButton && navigation) {

    menuButton.addEventListener("click", () => {

        navigation.classList.toggle("open");

        const isOpen = navigation.classList.contains("open");

        menuButton.setAttribute("aria-expanded", isOpen);
        menuButton.textContent = isOpen ? "✕" : "☰";

    });

    const navigationLinks = navigation.querySelectorAll("a");

    navigationLinks.forEach((link) => {

        link.addEventListener("click", () => {

            navigation.classList.remove("open");

            menuButton.setAttribute("aria-expanded", "false");
            menuButton.textContent = "☰";

        });

    });

}


// APPOINTMENT DATE VALIDATION

const dateInput = document.querySelector("#date");

if (dateInput) {

    const today = new Date();

    const localToday = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    dateInput.min = localToday;

}


// APPOINTMENT FORM

const appointmentForm = document.querySelector("#appointment-form");

if (appointmentForm) {

    const formMessage = document.querySelector("#form-message");

    appointmentForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const name = document.querySelector("#name").value.trim();
        const service = document.querySelector("#service").value;
        const date = document.querySelector("#date").value;

        if (!name || !service || !date) {

            formMessage.textContent =
                "Please complete all required fields.";

            return;

        }

        formMessage.textContent =
            `Thank you, ${name}! Your request for ${service} on ${date} has been received.`;

        appointmentForm.reset();

        if (dateInput) {
            dateInput.min = new Date(
                new Date().getTime() -
                new Date().getTimezoneOffset() * 60000
            ).toISOString().split("T")[0];
        }

    });

}
