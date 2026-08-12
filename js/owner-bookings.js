/* ==========================================
   OWNER BOOKINGS PAGE
   FRONTEND ONLY
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* ==========================================
       ELEMENTS
    ========================================== */

    const bookingSearch =
        document.getElementById("bookingSearch");

    const bookingStatusFilter =
        document.getElementById("bookingStatusFilter");

    const clearBookingFilters =
        document.getElementById("clearBookingFilters");

    const bookingList =
        document.getElementById("bookingList");

    const noBookings =
        document.getElementById("noBookings");

    const pendingCount =
        document.getElementById("pendingCount");

    const approvedCount =
        document.getElementById("approvedCount");

    const rejectedCount =
        document.getElementById("rejectedCount");

    const totalBookingCount =
        document.getElementById("totalBookingCount");


    /* ==========================================
       GET BOOKING CARDS
    ========================================== */

    function getBookingCards() {

        if (!bookingList) {
            return [];
        }

        return Array.from(
            bookingList.querySelectorAll(".booking-card")
        );

    }


    /* ==========================================
       UPDATE STATISTICS
    ========================================== */

    function updateStatistics() {

        const cards = getBookingCards();

        let pending = 0;
        let approved = 0;
        let rejected = 0;


        cards.forEach(function (card) {

            const status =
                card.getAttribute("data-status");


            if (status === "pending") {
                pending++;
            }

            else if (status === "approved") {
                approved++;
            }

            else if (status === "rejected") {
                rejected++;
            }

        });


        if (pendingCount) {
            pendingCount.textContent = pending;
        }


        if (approvedCount) {
            approvedCount.textContent = approved;
        }


        if (rejectedCount) {
            rejectedCount.textContent = rejected;
        }


        if (totalBookingCount) {

            totalBookingCount.textContent =
                cards.length;

        }

    }


    /* ==========================================
       FILTER BOOKINGS
    ========================================== */

    function filterBookings() {

        const searchValue =
            bookingSearch
                ? bookingSearch.value
                    .trim()
                    .toLowerCase()
                : "";


        const selectedStatus =
            bookingStatusFilter
                ? bookingStatusFilter.value
                : "all";


        const cards = getBookingCards();

        let visibleCount = 0;


        cards.forEach(function (card) {

            const tenant =
                (
                    card.getAttribute("data-tenant") || ""
                ).toLowerCase();


            const property =
                (
                    card.getAttribute("data-property") || ""
                ).toLowerCase();


            const status =
                (
                    card.getAttribute("data-status") || ""
                ).toLowerCase();


            const searchMatch =
                searchValue === "" ||
                tenant.includes(searchValue) ||
                property.includes(searchValue);


            const statusMatch =
                selectedStatus === "all" ||
                status === selectedStatus;


            if (searchMatch && statusMatch) {

                card.style.display = "";

                visibleCount++;

            }

            else {

                card.style.display = "none";

            }

        });


        if (noBookings) {

            if (visibleCount === 0) {

                noBookings.style.display = "block";

            }

            else {

                noBookings.style.display = "none";

            }

        }

    }


    /* ==========================================
       SEARCH
    ========================================== */

    if (bookingSearch) {

        bookingSearch.addEventListener(
            "input",
            filterBookings
        );

    }


    /* ==========================================
       STATUS FILTER
    ========================================== */

    if (bookingStatusFilter) {

        bookingStatusFilter.addEventListener(
            "change",
            filterBookings
        );

    }


    /* ==========================================
       CLEAR FILTERS
    ========================================== */

    if (clearBookingFilters) {

        clearBookingFilters.addEventListener(
            "click",
            function () {

                if (bookingSearch) {
                    bookingSearch.value = "";
                }


                if (bookingStatusFilter) {
                    bookingStatusFilter.value = "all";
                }


                filterBookings();

            }
        );

    }


    /* ==========================================
       APPROVE BOOKING
    ========================================== */

    function approveBooking(button) {

        const card =
            button.closest(".booking-card");


        if (!card) {
            return;
        }


        const tenant =
            card.getAttribute("data-tenant") ||
            "Tenant";


        const confirmation =
            confirm(
                "Approve booking request from " +
                tenant +
                "?"
            );


        if (!confirmation) {
            return;
        }


        card.setAttribute(
            "data-status",
            "approved"
        );


        const statusElement =
            card.querySelector(".booking-status");


        if (statusElement) {

            statusElement.textContent =
                "Approved";

            statusElement.className =
                "booking-status approved";

        }


        const actions =
            card.querySelector(".booking-actions");


        if (actions) {

            const approveButton =
                actions.querySelector(".approve-btn");

            const rejectButton =
                actions.querySelector(".reject-btn");


            if (approveButton) {
                approveButton.remove();
            }


            if (rejectButton) {
                rejectButton.remove();
            }

        }


        updateStatistics();

        filterBookings();


        alert(
            "Booking request approved successfully."
        );

    }


    /* ==========================================
       REJECT BOOKING
    ========================================== */

    function rejectBooking(button) {

        const card =
            button.closest(".booking-card");


        if (!card) {
            return;
        }


        const tenant =
            card.getAttribute("data-tenant") ||
            "Tenant";


        const confirmation =
            confirm(
                "Reject booking request from " +
                tenant +
                "?"
            );


        if (!confirmation) {
            return;
        }


        card.setAttribute(
            "data-status",
            "rejected"
        );


        const statusElement =
            card.querySelector(".booking-status");


        if (statusElement) {

            statusElement.textContent =
                "Rejected";

            statusElement.className =
                "booking-status rejected";

        }


        const actions =
            card.querySelector(".booking-actions");


        if (actions) {

            const approveButton =
                actions.querySelector(".approve-btn");

            const rejectButton =
                actions.querySelector(".reject-btn");


            if (approveButton) {
                approveButton.remove();
            }


            if (rejectButton) {
                rejectButton.remove();
            }

        }


        updateStatistics();

        filterBookings();


        alert(
            "Booking request rejected."
        );

    }


    /* ==========================================
       VIEW BOOKING DETAILS
    ========================================== */

    function viewBookingDetails(button) {

        const card =
            button.closest(".booking-card");


        if (!card) {
            return;
        }


        const tenant =
            card.getAttribute("data-tenant") ||
            "Unknown";


        const property =
            card.getAttribute("data-property") ||
            "Unknown";


        const status =
            card.getAttribute("data-status") ||
            "Unknown";


        const details =
            card.querySelector(".booking-details");


        let detailsText = "";


        if (details) {

            detailsText =
                details.innerText;

        }


        alert(
            "BOOKING DETAILS\n\n" +
            "Tenant: " +
            tenant +
            "\n\n" +
            "Property: " +
            property +
            "\n\n" +
            "Status: " +
            status.toUpperCase() +
            "\n\n" +
            detailsText +
            "\n\n" +
            "Frontend-only demo."
        );

    }


    /* ==========================================
       BUTTON EVENTS
    ========================================== */

    function addButtonEvents(card) {

        if (!card) {
            return;
        }


        const approveButton =
            card.querySelector(".approve-btn");


        const rejectButton =
            card.querySelector(".reject-btn");


        const detailsButton =
            card.querySelector(".details-btn");


        if (approveButton) {

            approveButton.addEventListener(
                "click",
                function () {

                    approveBooking(
                        approveButton
                    );

                }
            );

        }


        if (rejectButton) {

            rejectButton.addEventListener(
                "click",
                function () {

                    rejectBooking(
                        rejectButton
                    );

                }
            );

        }


        if (detailsButton) {

            detailsButton.addEventListener(
                "click",
                function () {

                    viewBookingDetails(
                        detailsButton
                    );

                }
            );

        }

    }


    /* ==========================================
       INITIALIZE BUTTONS
    ========================================== */

    getBookingCards().forEach(
        function (card) {

            addButtonEvents(card);

        }
    );


    /* ==========================================
       INITIALIZE PAGE
    ========================================== */

    updateStatistics();

    filterBookings();


    console.log(
        "CoLive Owner Bookings page loaded successfully."
    );

});