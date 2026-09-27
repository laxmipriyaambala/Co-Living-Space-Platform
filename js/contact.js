/* ==========================================
   CONTACT PAGE JAVASCRIPT
   FRONTEND ONLY
========================================== */


/* ==========================================
   MOBILE NAVIGATION
========================================== */

const menuToggle =
    document.getElementById("menuToggle");

const navLinks =
    document.querySelector(".nav-links");


if (menuToggle && navLinks) {

    menuToggle.addEventListener(
        "click",
        function () {

            navLinks.classList.toggle("show");

        }
    );

}


/* ==========================================
   CLOSE MOBILE MENU
========================================== */

if (navLinks) {

    const navigationItems =
        navLinks.querySelectorAll("a");


    navigationItems.forEach(
        function (link) {

            link.addEventListener(
                "click",
                function () {

                    navLinks.classList.remove("show");

                }
            );

        }
    );

}


/* ==========================================
   CONTACT FORM ELEMENTS
========================================== */

const contactForm =
    document.getElementById("contactForm");

const successMessage =
    document.getElementById("successMessage");

const sendAnotherBtn =
    document.getElementById("sendAnotherBtn");


const contactName =
    document.getElementById("contactName");

const contactEmail =
    document.getElementById("contactEmail");

const contactPhone =
    document.getElementById("contactPhone");

const contactSubject =
    document.getElementById("contactSubject");

const contactMessage =
    document.getElementById("contactMessage");



/* ==========================================
   ERROR ELEMENTS
========================================== */

const nameError =
    document.getElementById("nameError");

const emailError =
    document.getElementById("emailError");

const phoneError =
    document.getElementById("phoneError");

const subjectError =
    document.getElementById("subjectError");

const messageError =
    document.getElementById("messageError");



/* ==========================================
   CLEAR ERROR
========================================== */

function clearError(
    input,
    errorElement
) {

    if (input) {

        input.classList.remove("error");

    }


    if (errorElement) {

        errorElement.textContent = "";

    }

}



/* ==========================================
   SHOW ERROR
========================================== */

function showError(
    input,
    errorElement,
    message
) {

    if (input) {

        input.classList.add("error");

    }


    if (errorElement) {

        errorElement.textContent =
            message;

    }

}



/* ==========================================
   EMAIL VALIDATION
========================================== */

function isValidEmail(email) {

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailPattern.test(email);

}



/* ==========================================
   PHONE VALIDATION
========================================== */

function isValidPhone(phone) {

    const phonePattern =
        /^[0-9]{10}$/;

    return phonePattern.test(phone);

}



/* ==========================================
   FORM SUBMIT
========================================== */

if (contactForm) {

    contactForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            let isValid = true;



            /* ==================================
               CLEAR PREVIOUS ERRORS
            ================================== */

            clearError(
                contactName,
                nameError
            );

            clearError(
                contactEmail,
                emailError
            );

            clearError(
                contactPhone,
                phoneError
            );

            clearError(
                contactSubject,
                subjectError
            );

            clearError(
                contactMessage,
                messageError
            );



            /* ==================================
               NAME VALIDATION
            ================================== */

            const name =
                contactName.value.trim();


            if (name === "") {

                showError(
                    contactName,
                    nameError,
                    "Please enter your name."
                );

                isValid = false;

            }

            else if (name.length < 3) {

                showError(
                    contactName,
                    nameError,
                    "Name must contain at least 3 characters."
                );

                isValid = false;

            }



            /* ==================================
               EMAIL VALIDATION
            ================================== */

            const email =
                contactEmail.value.trim();


            if (email === "") {

                showError(
                    contactEmail,
                    emailError,
                    "Please enter your email address."
                );

                isValid = false;

            }

            else if (!isValidEmail(email)) {

                showError(
                    contactEmail,
                    emailError,
                    "Please enter a valid email address."
                );

                isValid = false;

            }



            /* ==================================
               PHONE VALIDATION
            ================================== */

            const phone =
                contactPhone.value.trim();


            if (phone === "") {

                showError(
                    contactPhone,
                    phoneError,
                    "Please enter your phone number."
                );

                isValid = false;

            }

            else if (!isValidPhone(phone)) {

                showError(
                    contactPhone,
                    phoneError,
                    "Please enter a valid 10-digit phone number."
                );

                isValid = false;

            }



            /* ==================================
               SUBJECT VALIDATION
            ================================== */

            const subject =
                contactSubject.value;


            if (subject === "") {

                showError(
                    contactSubject,
                    subjectError,
                    "Please select a subject."
                );

                isValid = false;

            }



            /* ==================================
               MESSAGE VALIDATION
            ================================== */

            const message =
                contactMessage.value.trim();


            if (message === "") {

                showError(
                    contactMessage,
                    messageError,
                    "Please enter your message."
                );

                isValid = false;

            }

            else if (message.length < 10) {

                showError(
                    contactMessage,
                    messageError,
                    "Message must contain at least 10 characters."
                );

                isValid = false;

            }



            /* ==================================
               STOP IF INVALID
            ================================== */

            if (!isValid) {

                return;

            }



            /* ==================================
               FRONTEND SUCCESS
            ================================== */

            contactForm.style.display =
                "none";


            if (successMessage) {

                successMessage.classList.add(
                    "show"
                );

            }


            /* save to localStorage */
            if (window.CoLiveDB && typeof CoLiveDB.addComplaint === "function") {
                CoLiveDB.addComplaint({
                    name:    name,
                    email:   email,
                    phone:   phone,
                    subject: subject,
                    message: message,
                    date:    new Date().toLocaleDateString("en-IN", { year: "numeric", month: "short", day: "numeric" }),
                    status:  "open"
                });
            }

            console.log("Contact form submitted successfully.");


            console.log({

                name: name,

                email: email,

                phone: phone,

                subject: subject,

                message: message

            });

        }
    );

}



/* ==========================================
   SEND ANOTHER MESSAGE
========================================== */

if (sendAnotherBtn) {

    sendAnotherBtn.addEventListener(
        "click",
        function () {

            if (contactForm) {

                contactForm.reset();

                contactForm.style.display =
                    "block";

            }


            if (successMessage) {

                successMessage.classList.remove(
                    "show"
                );

            }

        }
    );

}



/* ==========================================
   FAQ ACCORDION
========================================== */

const faqItems =
    document.querySelectorAll(
        ".faq-item"
    );


faqItems.forEach(
    function (item) {

        const question =
            item.querySelector(
                ".faq-question"
            );


        const answer =
            item.querySelector(
                ".faq-answer"
            );


        if (question && answer) {

            question.addEventListener(
                "click",
                function () {


                    const isActive =
                        item.classList.contains(
                            "active"
                        );


                    /* Close all FAQ items */

                    faqItems.forEach(
                        function (otherItem) {

                            otherItem.classList.remove(
                                "active"
                            );


                            const otherAnswer =
                                otherItem.querySelector(
                                    ".faq-answer"
                                );


                            if (otherAnswer) {

                                otherAnswer.style.maxHeight =
                                    null;

                            }

                        }
                    );


                    /* Open selected item */

                    if (!isActive) {

                        item.classList.add(
                            "active"
                        );


                        answer.style.maxHeight =
                            answer.scrollHeight +
                            "px";

                    }

                }
            );

        }

    }
);



/* ==========================================
   PAGE LOAD
========================================== */

console.log(
    "CoLive Contact Page Loaded Successfully."
);
