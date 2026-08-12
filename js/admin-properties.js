/* =========================================================
   ADMIN PROPERTIES PAGE
   FRONTEND ONLY
   File: admin-properties.js
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================================
       ELEMENTS
    ===================================================== */

    const searchInput =
        document.getElementById("adminPropertySearch");

    const statusFilter =
        document.getElementById("adminStatusFilter");

    const locationFilter =
        document.getElementById("adminLocationFilter");

    const clearFilters =
        document.getElementById("adminClearFilters");

    const propertyList =
        document.getElementById("adminPropertyList");

    const noResults =
        document.getElementById("adminPropertyNoResults");


    /* =====================================================
       STATISTICS
    ===================================================== */

    const totalProperties =
        document.getElementById("adminTotalProperties");

    const approvedProperties =
        document.getElementById("adminApprovedProperties");

    const pendingProperties =
        document.getElementById("adminPendingProperties");

    const rejectedProperties =
        document.getElementById("adminRejectedProperties");


    /* =====================================================
       MODAL
    ===================================================== */

    const modal =
        document.getElementById("adminPropertyModal");

    const modalClose =
        document.getElementById("adminPropertyModalClose");

    const modalCancel =
        document.getElementById("adminPropertyModalCancel");

    const modalDetails =
        document.getElementById("adminModalPropertyDetails");


    /* =====================================================
       REFRESH BUTTON
    ===================================================== */

    const refreshButton =
        document.getElementById("adminRefreshBtn");


    /* =====================================================
       GET PROPERTY CARDS
    ===================================================== */

    function getPropertyCards() {

        if (!propertyList) {
            return [];
        }

        return Array.from(
            propertyList.querySelectorAll(
                ".admin-property-card"
            )
        );
    }


    /* =====================================================
       UPDATE STATISTICS
    ===================================================== */

    function updateStatistics() {

        const cards = getPropertyCards();

        let approvedCount = 0;
        let pendingCount = 0;
        let rejectedCount = 0;

        cards.forEach(function (card) {

            const status =
                (
                    card.getAttribute("data-status") || ""
                ).toLowerCase();

            if (status === "approved") {
                approvedCount++;
            }

            if (status === "pending") {
                pendingCount++;
            }

            if (status === "rejected") {
                rejectedCount++;
            }

        });


        if (totalProperties) {
            totalProperties.textContent =
                cards.length;
        }


        if (approvedProperties) {
            approvedProperties.textContent =
                approvedCount;
        }


        if (pendingProperties) {
            pendingProperties.textContent =
                pendingCount;
        }


        if (rejectedProperties) {
            rejectedProperties.textContent =
                rejectedCount;
        }

    }


    /* =====================================================
       FILTER PROPERTIES
    ===================================================== */

    function filterProperties() {

        const searchValue =
            searchInput
                ? searchInput.value
                    .trim()
                    .toLowerCase()
                : "";


        const selectedStatus =
            statusFilter
                ? statusFilter.value.toLowerCase()
                : "all";


        const selectedLocation =
            locationFilter
                ? locationFilter.value.toLowerCase()
                : "all";


        const cards = getPropertyCards();

        let visibleCount = 0;


        cards.forEach(function (card) {

            const nameElement =
                card.querySelector("h3");


            const locationElement =
                card.querySelector(
                    ".admin-property-location"
                );


            const propertyName =
                nameElement
                    ? nameElement.textContent
                        .trim()
                        .toLowerCase()
                    : "";


            const propertyLocation =
                locationElement
                    ? locationElement.textContent
                        .trim()
                        .toLowerCase()
                    : "";


            const cardStatus =
                (
                    card.getAttribute(
                        "data-status"
                    ) || ""
                ).toLowerCase();


            const cardLocation =
                (
                    card.getAttribute(
                        "data-location"
                    ) || ""
                ).toLowerCase();


            /* SEARCH MATCH */

            const searchMatch =
                searchValue === "" ||
                propertyName.includes(searchValue) ||
                propertyLocation.includes(searchValue);


            /* STATUS MATCH */

            const statusMatch =
                selectedStatus === "all" ||
                cardStatus === selectedStatus;


            /* LOCATION MATCH */

            const locationMatch =
                selectedLocation === "all" ||
                cardLocation === selectedLocation;


            /* FINAL RESULT */

            if (
                searchMatch &&
                statusMatch &&
                locationMatch
            ) {

                card.style.display = "";

                visibleCount++;

            } else {

                card.style.display = "none";

            }

        });


        /* SHOW / HIDE NO RESULTS */

        if (noResults) {

            if (visibleCount === 0) {

                noResults.style.display = "block";

            } else {

                noResults.style.display = "none";

            }

        }

    }


    /* =====================================================
       CLEAR FILTERS
    ===================================================== */

    if (clearFilters) {

        clearFilters.addEventListener(
            "click",
            function () {

                if (searchInput) {
                    searchInput.value = "";
                }

                if (statusFilter) {
                    statusFilter.value = "all";
                }

                if (locationFilter) {
                    locationFilter.value = "all";
                }

                filterProperties();

            }
        );

    }


    /* =====================================================
       SEARCH EVENT
    ===================================================== */

    if (searchInput) {

        searchInput.addEventListener(
            "input",
            filterProperties
        );

    }


    /* =====================================================
       STATUS FILTER
    ===================================================== */

    if (statusFilter) {

        statusFilter.addEventListener(
            "change",
            filterProperties
        );

    }


    /* =====================================================
       LOCATION FILTER
    ===================================================== */

    if (locationFilter) {

        locationFilter.addEventListener(
            "change",
            filterProperties
        );

    }


    /* =====================================================
       OPEN MODAL
    ===================================================== */

    function openModal(card) {

        if (!modal || !card) {
            return;
        }


        const nameElement =
            card.querySelector("h3");


        const locationElement =
            card.querySelector(
                ".admin-property-location"
            );


        const priceElement =
            card.querySelector(
                ".admin-property-price"
            );


        const status =
            card.getAttribute(
                "data-status"
            ) || "Unknown";


        const owner =
            card.getAttribute(
                "data-owner"
            ) || "Not available";


        const name =
            nameElement
                ? nameElement.textContent.trim()
                : "Property";


        const location =
            locationElement
                ? locationElement.textContent.trim()
                : "Not available";


        const price =
            priceElement
                ? priceElement.textContent.trim()
                : "Not available";


        if (modalDetails) {

            modalDetails.innerHTML = `

                <strong>Property Name:</strong>
                ${escapeHTML(name)}
                <br>

                <strong>Location:</strong>
                ${escapeHTML(location)}
                <br>

                <strong>Owner:</strong>
                ${escapeHTML(owner)}
                <br>

                <strong>Status:</strong>
                ${escapeHTML(
                    capitalizeFirstLetter(status)
                )}
                <br>

                <strong>Rent:</strong>
                ${escapeHTML(price)}

            `;

        }


        modal.classList.add("show");

        document.body.style.overflow = "hidden";

    }


    /* =====================================================
       CLOSE MODAL
    ===================================================== */

    function closeModal() {

        if (modal) {

            modal.classList.remove("show");

        }

        document.body.style.overflow = "";

    }


    /* =====================================================
       CLOSE MODAL BUTTON
    ===================================================== */

    if (modalClose) {

        modalClose.addEventListener(
            "click",
            closeModal
        );

    }


    /* =====================================================
       CANCEL MODAL
    ===================================================== */

    if (modalCancel) {

        modalCancel.addEventListener(
            "click",
            closeModal
        );

    }


    /* =====================================================
       CLICK OUTSIDE MODAL
    ===================================================== */

    if (modal) {

        modal.addEventListener(
            "click",
            function (event) {

                if (
                    event.target === modal
                ) {

                    closeModal();

                }

            }
        );

    }


    /* =====================================================
       ESCAPE KEY
    ===================================================== */

    document.addEventListener(
        "keydown",
        function (event) {

            if (
                event.key === "Escape" &&
                modal &&
                modal.classList.contains("show")
            ) {

                closeModal();

            }

        }
    );


    /* =====================================================
       PROPERTY BUTTONS
    ===================================================== */

    function addPropertyEvents(card) {

        if (!card) {
            return;
        }


        const viewButton =
            card.querySelector(
                ".admin-view-btn"
            );


        const approveButton =
            card.querySelector(
                ".admin-approve-btn"
            );


        const rejectButton =
            card.querySelector(
                ".admin-reject-btn"
            );


        /* =================================================
           VIEW PROPERTY
        ================================================= */

        if (viewButton) {

            viewButton.addEventListener(
                "click",
                function () {

                    openModal(card);

                }
            );

        }


        /* =================================================
           APPROVE PROPERTY
        ================================================= */

        if (approveButton) {

            approveButton.addEventListener(
                "click",
                function () {

                    const propertyName =
                        getPropertyName(card);


                    const confirmApproval =
                        confirm(
                            "Approve this property?\n\n" +
                            propertyName
                        );


                    if (!confirmApproval) {
                        return;
                    }


                    card.setAttribute(
                        "data-status",
                        "approved"
                    );


                    const badge =
                        card.querySelector(
                            ".admin-property-status"
                        );


                    if (badge) {

                        badge.textContent =
                            "Approved";

                        badge.className =
                            "admin-property-status approved";

                    }


                    updateStatistics();

                    filterProperties();


                    alert(
                        "Property approved successfully."
                    );

                }
            );

        }


        /* =================================================
           REJECT PROPERTY
        ================================================= */

        if (rejectButton) {

            rejectButton.addEventListener(
                "click",
                function () {

                    const propertyName =
                        getPropertyName(card);


                    const confirmRejection =
                        confirm(
                            "Reject this property?\n\n" +
                            propertyName
                        );


                    if (!confirmRejection) {
                        return;
                    }


                    card.setAttribute(
                        "data-status",
                        "rejected"
                    );


                    const badge =
                        card.querySelector(
                            ".admin-property-status"
                        );


                    if (badge) {

                        badge.textContent =
                            "Rejected";

                        badge.className =
                            "admin-property-status rejected";

                    }


                    updateStatistics();

                    filterProperties();


                    alert(
                        "Property rejected."
                    );

                }
            );

        }

    }


    /* =====================================================
       GET PROPERTY NAME
    ===================================================== */

    function getPropertyName(card) {

        if (!card) {
            return "Property";
        }


        const nameElement =
            card.querySelector("h3");


        if (!nameElement) {
            return "Property";
        }


        return nameElement.textContent.trim();

    }


    /* =====================================================
       ESCAPE HTML
    ===================================================== */

    function escapeHTML(value) {

        return String(value)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");

    }


    /* =====================================================
       CAPITALIZE FIRST LETTER
    ===================================================== */

    function capitalizeFirstLetter(value) {

        if (!value) {
            return "";
        }

        return (
            value.charAt(0).toUpperCase() +
            value.slice(1)
        );

    }


    /* =====================================================
       REFRESH PAGE
    ===================================================== */

    if (refreshButton) {

        refreshButton.addEventListener(
            "click",
            function () {

                updateStatistics();

                filterProperties();

                alert(
                    "Property data refreshed successfully."
                );

            }
        );

    }


    /* =====================================================
       ADD EVENTS TO EXISTING CARDS
    ===================================================== */

    getPropertyCards().forEach(
        function (card) {

            addPropertyEvents(card);

        }
    );


    /* =====================================================
       INITIALIZE
    ===================================================== */

    updateStatistics();

    filterProperties();


    console.log(
        "CoLive Admin Properties page loaded successfully."
    );

});