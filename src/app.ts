// Workshop data
const workshops: Workshop[] = [
    {
        id: 1,
        title: "Java Programming",
        date: "10 January 2027",
        duration: "2 Days",
        mode: "Offline",
        fee: 1500
    },
    {
        id: 2,
        title: "Angular Development",
        date: "17 January 2027",
        duration: "2 Days",
        mode: "Online",
        fee: 1800
    },
    {
        id: 3,
        title: "Python Programming",
        date: "24 January 2027",
        duration: "3 Days",
        mode: "Offline",
        fee: 2000
    },
    {
        id: 4,
        title: "Data Analytics",
        date: "31 January 2027",
        duration: "2 Days",
        mode: "Online",
        fee: 2200
    }
];

// Store successful registrations during the current session
const registrations: Registration[] = [];

let nextRegistrationId = 1;

// Get HTML elements safely
function getElement<T extends HTMLElement>(id: string): T {
    const element = document.getElementById(id);

    if (!element) {
        throw new Error(`Element with id ${id} not found`);
    }

    return element as T;
}

// Get form elements
const workshopCards = getElement<HTMLDivElement>("workshopCards");
const workshopSelect = getElement<HTMLSelectElement>("workshop");
const registrationForm = getElement<HTMLFormElement>("registrationForm");
const registrationCount = getElement<HTMLSpanElement>("registrationCount");
const confirmation = getElement<HTMLDivElement>("confirmation");

const fullNameInput = getElement<HTMLInputElement>("fullName");
const emailInput = getElement<HTMLInputElement>("email");
const phoneInput = getElement<HTMLInputElement>("phone");
const experienceSelect = getElement<HTMLSelectElement>("experience");

// Error elements
const nameError = getElement<HTMLSpanElement>("nameError");
const emailError = getElement<HTMLSpanElement>("emailError");
const phoneError = getElement<HTMLSpanElement>("phoneError");
const workshopError = getElement<HTMLSpanElement>("workshopError");

// Clear all validation errors
function clearErrors(): void {
    nameError.textContent = "";
    emailError.textContent = "";
    phoneError.textContent = "";
    workshopError.textContent = "";
}

// Display workshop cards
function displayWorkshops(): void {
    workshopCards.innerHTML = workshops.map((workshop) => `
        <div class="col-md-6 col-lg-3">
            <div class="card h-100 shadow-sm">
                <div class="card-body">
                    <h5 class="card-title">${workshop.title}</h5>
                    <p class="card-text">
                        <strong>Date:</strong> ${workshop.date}<br>
                        <strong>Duration:</strong> ${workshop.duration}<br>
                        <strong>Mode:</strong> ${workshop.mode}<br>
                        <strong>Fee:</strong> ₹${workshop.fee}
                    </p>
                    <button
                        type="button"
                        class="btn btn-primary select-workshop"
                        data-id="${workshop.id}">
                        Select Workshop
                    </button>
                </div>
            </div>
        </div>
    `).join("");
}

// Populate workshop dropdown
function populateWorkshopDropdown(): void {
    workshops.forEach((workshop) => {
        const option = document.createElement("option");

        option.value = String(workshop.id);
        option.textContent = workshop.title;

        workshopSelect.appendChild(option);
    });
}

// Update successful registration count
function updateRegistrationCount(): void {
    const confirmedRegistrations = registrations.filter(
        (registration) => registration.status === "confirmed"
    );

    registrationCount.textContent = String(confirmedRegistrations.length);
}

// Validate registration form
function validateForm(): boolean {
    clearErrors();

    let isValid = true;

    const fullName = fullNameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();
    const workshopId = Number(workshopSelect.value);

    if (fullName.length < 2) {
        nameError.textContent = "Name must contain at least 2 characters.";
        isValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        emailError.textContent = "Please enter a valid email address.";
        isValid = false;
    }

    if (!/^\d{10}$/.test(phone)) {
        phoneError.textContent = "Phone number must contain exactly 10 digits.";
        isValid = false;
    }

    const selectedWorkshop = workshops.find(
        (workshop) => workshop.id === workshopId
    );

    if (!selectedWorkshop) {
        workshopError.textContent = "Please select a workshop.";
        isValid = false;
    }

    return isValid;
}

// Handle workshop card selection
workshopCards.addEventListener("click", (event: MouseEvent) => {
    const target = event.target as HTMLElement;

    const button = target.closest(".select-workshop") as HTMLButtonElement | null;

    if (!button) {
        return;
    }

    const workshopId = button.dataset.id;

    if (workshopId) {
        workshopSelect.value = workshopId;

        getElement<HTMLElement>("register").scrollIntoView({
            behavior: "smooth"
        });
    }
});

// Handle registration form submission
registrationForm.addEventListener("submit", (event: SubmitEvent) => {
    event.preventDefault();

    // Hide previous confirmation message
    confirmation.hidden = true;
    confirmation.style.display = "none";

    if (!validateForm()) {
        return;
    }

    const fullName = fullNameInput.value.trim();
    const email = emailInput.value.trim().toLowerCase();
    const phone = phoneInput.value.trim();
    const workshopId = Number(workshopSelect.value);
    const experienceLevel = experienceSelect.value;

    // Find selected workshop
    const selectedWorkshop = workshops.find(
        (workshop) => workshop.id === workshopId
    );

    if (!selectedWorkshop) {
        workshopError.textContent = "Please select a valid workshop.";
        return;
    }

    // Check for duplicate registration
    const existingRegistration = registrations.find(
        (registration) =>
            registration.email.toLowerCase() === email &&
            registration.workshopId === workshopId
    );

    if (existingRegistration) {
        emailError.textContent =
            "You have already registered for this workshop using this email.";
        return;
    }

    // Create registration record
    const newRegistration: Registration = {
        id: nextRegistrationId,
        fullName: fullName,
        email: email,
        phone: phone,
        workshopId: workshopId,
        experienceLevel: experienceLevel,
        status: "confirmed"
    };

    nextRegistrationId++;

    // Save registration
    registrations.push(newRegistration);

    // Update registration count
    updateRegistrationCount();

    // Display successful confirmation
    confirmation.hidden = false;
    confirmation.style.display = "block";

    confirmation.textContent =
        `Registration successful! Welcome ${fullName}. ` +
        `You have registered for ${selectedWorkshop.title}.`;

    // Reset form fields
    registrationForm.reset();
});

// Handle form reset
registrationForm.addEventListener("reset", () => {
    clearErrors();

    // Do not hide confirmation here.
    // The form is also reset after successful registration.
});

// Initialize website
displayWorkshops();
populateWorkshopDropdown();
updateRegistrationCount();