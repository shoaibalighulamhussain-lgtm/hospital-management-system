
/* =====================================
   AURELIA MEDICAL CENTRE
   MAIN JAVASCRIPT FILE
===================================== */

// NAVIGATION LINKS

const navItems = [
    ["Home", "index.html"],
    ["About", "about.html"],
    ["Departments", "departments.html"],
    ["Doctors", "doctors.html"],
    ["Appointments", "appointments.html"],
    ["Registration", "registration.html"],
    ["Services", "services.html"],
    ["Feedback", "feedback.html"],
    ["Future Improvements", "future-improvements.html"]
];


// CURRENT PAGE

const currentPage =
    location.pathname.split("/").pop() || "index.html";


// HEADER

const header = document.getElementById("site-header");

if (header) {

    header.innerHTML = `
        <header class="site-header">

            <div class="nav-wrap">

                <a class="brand" href="index.html">
                    AURELIA<span>.</span>

                    <small>MEDICAL CENTRE</small>
                </a>

                <button class="menu-toggle"
                    id="menu-toggle"
                    aria-label="Toggle navigation">

                    Menu

                </button>

                <nav class="nav-links" id="nav-links">

                    ${navItems.map(([label, url]) => `
                        <a href="${url}"
                        class="${currentPage === url ? "active" : ""}">

                            ${label}

                        </a>
                    `).join("")}

                </nav>

            </div>

        </header>
    `;

    // MOBILE MENU

    document.getElementById("menu-toggle")
        .addEventListener("click", () => {

            document.getElementById("nav-links")
                .classList.toggle("open");

        });

}


// FOOTER

const footer = document.getElementById("site-footer");

if (footer) {

    footer.innerHTML = `

        <footer class="site-footer">

            <div class="footer-inner">

                <div>

                    <a class="brand"
                    href="index.html"
                    style="color:white">

                        AURELIA<span>.</span>

                    </a>

                    <p>
                        Thoughtful care. Clear information.
                        A better patient experience.
                    </p>

                </div>

                <div class="footer-links">

                    <a href="about.html">About</a>

                    <a href="departments.html">Departments</a>

                    <a href="appointments.html">Appointments</a>

                    <a href="feedback.html">Contact & Feedback</a>

                </div>

            </div>

            <div class="footer-bottom">

                © 2026 Aurelia Medical Centre.

                Academic Demonstration Project.

                Not a real hospital service.

            </div>

        </footer>

    `;

}


// LOCAL STORAGE FUNCTION

function saveRecord(key, record) {

    const records = JSON.parse(
        localStorage.getItem(key) || "[]"
    );

    records.push({

        ...record,

        createdAt: new Date().toISOString()

    });

    localStorage.setItem(
        key,
        JSON.stringify(records)
    );

}


// APPOINTMENT FORM

const appointmentForm =
    document.getElementById("appointment-form");

if (appointmentForm) {

    appointmentForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const record = Object.fromEntries(
            new FormData(appointmentForm).entries()
        );

        saveRecord("aureliaAppointments", record);

        document.getElementById("appointment-message")
            .textContent =
            "Appointment request saved successfully. Thank you, "
            + record.name + "!";

        appointmentForm.reset();

    });

}


// PATIENT REGISTRATION FORM

const registrationForm =
    document.getElementById("registration-form");

if (registrationForm) {

    registrationForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const record = Object.fromEntries(
            new FormData(registrationForm).entries()
        );

        saveRecord("aureliaPatients", record);

        document.getElementById("registration-message")
            .textContent =
            "Sample patient profile created successfully!";

        registrationForm.reset();

    });

}


// FEEDBACK FORM

const feedbackForm =
    document.getElementById("feedback-form");

if (feedbackForm) {

    feedbackForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const record = Object.fromEntries(
            new FormData(feedbackForm).entries()
        );

        saveRecord("aureliaFeedback", record);

        document.getElementById("feedback-message")
            .textContent =
            "Thank you! Your feedback has been saved.";

        feedbackForm.reset();

    });

}


// COST ESTIMATOR

const estimateForm =
    document.getElementById("estimate-form");

if (estimateForm) {

    estimateForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const base = Number(
            document.getElementById("estimate-department").value
        );

        const extra = Number(
            document.getElementById("estimate-service").value
        );

        const total = base + extra;

        document.getElementById("estimate-result")
            .textContent =
            "Estimated Total: Rs. " +
            total.toLocaleString("en-PK");

    });

}
