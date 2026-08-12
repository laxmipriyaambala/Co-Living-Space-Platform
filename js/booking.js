/* ==========================================
   BOOKING PAGE - FRONTEND ONLY
========================================== */


/* ==========================================
   ELEMENTS
========================================== */

const filterButtons =
    document.querySelectorAll(".booking-filter-btn");

const bookingCards =
    document.querySelectorAll(".booking-card");

const noBookings =
    document.getElementById("noBookings");


/* ==========================================
   BOOKING FILTER
========================================== */

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        /* Remove active class */

        filterButtons.forEach(function (btn) {

            btn.classList.remove("active");

        });


        /* Add active class */

        button.classList.add("active");


        const selectedFilter =
            button.dataset.filter;


        let visibleBookings = 0;


        bookingCards.forEach(function (card) {

            const bookingStatus =
                card.dataset.status;


            if (
                selectedFilter === "all" ||
                bookingStatus === selectedFilter
            ) {

                card.style.display = "grid";

                visibleBookings++;

            } else {

                card.style.display = "none";

            }

        });


        /* Show no bookings message */

        if (visibleBookings === 0) {

            noBookings.style.display = "block";

        } else {

            noBookings.style.display = "none";

        }

    });

});


/* ==========================================
   VIEW BOOKING DETAILS
========================================== */

const viewButtons =
    document.querySelectorAll(".view-booking-btn");


viewButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const propertyName =
            button.dataset.booking;


        const bookingCard =
            button.closest(".booking-card");


        const bookingId =
            bookingCard.querySelector(
                ".booking-id"
            ).textContent.trim();


        const roomType =
            bookingCard.querySelector(
                ".booking-info-grid div:nth-child(1) strong"
            ).textContent.trim();


        const rent =
            bookingCard.querySelector(
                ".booking-info-grid div:nth-child(2) strong"
            ).textContent.trim();


        const moveInDate =
            bookingCard.querySelector(
                ".booking-info-grid div:nth-child(3) strong"
            ).textContent.trim();


        const deposit =
            bookingCard.querySelector(
                ".booking-info-grid div:nth-child(4) strong"
            ).textContent.trim();


        alert(

            "BOOKING DETAILS\n\n" +

            "Property: " + propertyName + "\n" +

            "Booking ID: " + bookingId + "\n" +

            "Room Type: " + roomType + "\n" +

            "Monthly Rent: " + rent + "\n" +

            "Move-in Date: " + moveInDate + "\n" +

            "Deposit: " + deposit

        );

    });

});


/* ==========================================
   CANCEL BOOKING
========================================== */

const cancelButtons =
    document.querySelectorAll(
        ".cancel-booking-btn"
    );


cancelButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const bookingCard =
            button.closest(".booking-card");


        const propertyName =
            button.dataset.booking;


        const currentStatus =
            bookingCard.dataset.status;


        /* Don't cancel already cancelled booking */

        if (currentStatus === "cancelled") {

            alert(
                "This booking has already been cancelled."
            );

            return;

        }


        const confirmation =
            confirm(

                "Are you sure you want to cancel your booking request for " +

                propertyName +

                "?"

            );


        if (!confirmation) {

            return;

        }


        /* Change status */

        bookingCard.dataset.status =
            "cancelled";


        /* Update status badge */

        const statusBadge =
            bookingCard.querySelector(
                ".status-badge"
            );


        statusBadge.className =
            "status-badge cancelled";


        statusBadge.innerHTML =

            '<i class="fa-solid fa-xmark"></i> Cancelled';


        /* Update cancel button */

        button.textContent =
            "Cancelled";


        button.disabled = true;


        button.style.opacity = "0.6";


        /* Update summary */

        updateBookingSummary();


        alert(

            "Your booking request has been cancelled."

        );

    });

});


/* ==========================================
   UPDATE BOOKING SUMMARY
========================================== */

function updateBookingSummary() {

    let pending = 0;

    let confirmed = 0;

    let cancelled = 0;


    bookingCards.forEach(function (card) {

        const status =
            card.dataset.status;


        if (status === "pending") {

            pending++;

        }


        if (status === "confirmed") {

            confirmed++;

        }


        if (status === "cancelled") {

            cancelled++;

        }

    });


    const total =
        bookingCards.length;


    document.getElementById(
        "totalBookings"
    ).textContent = total;


    document.getElementById(
        "pendingBookings"
    ).textContent = pending;


    document.getElementById(
        "confirmedBookings"
    ).textContent = confirmed;


    document.getElementById(
        "cancelledBookings"
    ).textContent = cancelled;

}


/* ==========================================
   MOVE-IN CHECKLIST
========================================== */

const checklistItems =
    document.querySelectorAll(
        ".movein-checkbox"
    );


checklistItems.forEach(function (checkbox) {

    checkbox.addEventListener(
        "change",
        function () {

            updateChecklistProgress();

        }
    );

});


/* ==========================================
   CHECKLIST PROGRESS
========================================== */

function updateChecklistProgress() {

    const totalItems =
        checklistItems.length;


    const completedItems =
        document.querySelectorAll(
            ".movein-checkbox:checked"
        ).length;


    if (totalItems === 0) {

        return;

    }


    const percentage =
        Math.round(
            (completedItems / totalItems) * 100
        );


    console.log(
        "Move-in checklist:",
        percentage + "% completed"
    );


    if (
        completedItems === totalItems
    ) {

        alert(
            "🎉 Great! Your move-in checklist is complete."
        );

    }

}


/* ==========================================
   INITIALIZE
========================================== */

updateBookingSummary();


console.log(
    "Booking page loaded successfully."
);