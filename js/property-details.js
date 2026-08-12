/* ==========================================
   PROPERTY DETAILS JAVASCRIPT
   Frontend Only
========================================== */


/* ==========================================
   FAVORITE BUTTON
========================================== */

const favoriteBtn = document.getElementById("favoriteBtn");

if (favoriteBtn) {

    favoriteBtn.addEventListener("click", function () {

        const icon = favoriteBtn.querySelector("i");

        if (icon.classList.contains("fa-regular")) {

            icon.classList.remove("fa-regular");

            icon.classList.add("fa-solid");

            favoriteBtn.classList.add("favorite-active");

            alert("Property added to your favorites!");

        } else {

            icon.classList.remove("fa-solid");

            icon.classList.add("fa-regular");

            favoriteBtn.classList.remove("favorite-active");

            alert("Property removed from your favorites!");

        }

    });

}


/* ==========================================
   BOOKING REQUEST BUTTON
========================================== */

const bookingBtn = document.getElementById("bookingBtn");

if (bookingBtn) {

    bookingBtn.addEventListener("click", function () {

        const userChoice = confirm(
            "Would you like to send a booking request for Sunrise Co-Living?"
        );

        if (userChoice) {

            alert(
                "Booking request submitted successfully!\n\n" +
                "This is a frontend demo. In a real application, " +
                "the request would be sent to the property manager."
            );

        }

    });

}


/* ==========================================
   CONTACT OWNER BUTTON
========================================== */

const contactOwnerBtn =
    document.getElementById("contactOwnerBtn");

if (contactOwnerBtn) {

    contactOwnerBtn.addEventListener("click", function () {

        alert(
            "Contact Owner feature is available in this frontend demo.\n\n" +
            "In a complete application, this would open a chat or " +
            "communication interface."
        );

    });

}


/* ==========================================
   PAGE LOAD MESSAGE
========================================== */

console.log(
    "Property Details Page Loaded Successfully."
);