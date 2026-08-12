/* ==========================================
   OWNER TENANTS PAGE
   FRONTEND ONLY
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* ==========================================
       ELEMENTS
    ========================================== */

    const tenantSearch =
        document.getElementById("tenantSearch");

    const tenantStatusFilter =
        document.getElementById("tenantStatusFilter");

    const tenantPropertyFilter =
        document.getElementById("tenantPropertyFilter");

    const clearTenantFilters =
        document.getElementById("clearTenantFilters");

    const tenantTableBody =
        document.getElementById("tenantTableBody");

    const noTenantResults =
        document.getElementById("noTenantResults");


    /* ==========================================
       STATISTICS
    ========================================== */

    const tenantCount =
        document.getElementById("tenantCount");

    const totalTenants =
        document.getElementById("totalTenants");

    const activeTenants =
        document.getElementById("activeTenants");

    const pendingTenants =
        document.getElementById("pendingTenants");

    const inactiveTenants =
        document.getElementById("inactiveTenants");


    /* ==========================================
       MODAL ELEMENTS
    ========================================== */

    const tenantModal =
        document.getElementById("tenantModal");

    const closeTenantModal =
        document.getElementById("closeTenantModal");

    const closeDetailBtn =
        document.getElementById("closeDetailBtn");


    const modalTenantName =
        document.getElementById("modalTenantName");

    const modalTenantEmail =
        document.getElementById("modalTenantEmail");

    const modalTenantProperty =
        document.getElementById("modalTenantProperty");

    const modalTenantRoom =
        document.getElementById("modalTenantRoom");

    const modalTenantRent =
        document.getElementById("modalTenantRent");

    const modalTenantJoined =
        document.getElementById("modalTenantJoined");

    const modalTenantStatus =
        document.getElementById("modalTenantStatus");


    /* ==========================================
       GET TENANT ROWS
    ========================================== */

    function getTenantRows() {

        if (!tenantTableBody) {
            return [];
        }

        return Array.from(
            tenantTableBody.querySelectorAll(
                ".tenant-row"
            )
        );

    }


    /* ==========================================
       UPDATE STATISTICS
    ========================================== */

    function updateStatistics() {

        const rows = getTenantRows();

        let activeCount = 0;
        let pendingCount = 0;
        let inactiveCount = 0;


        rows.forEach(function (row) {

            const status =
                (
                    row.getAttribute("data-status") || ""
                ).toLowerCase();


            if (status === "active") {
                activeCount++;
            }

            else if (status === "pending") {
                pendingCount++;
            }

            else if (status === "inactive") {
                inactiveCount++;
            }

        });


        const totalCount =
            rows.length;


        if (totalTenants) {

            totalTenants.textContent =
                totalCount;

        }


        if (activeTenants) {

            activeTenants.textContent =
                activeCount;

        }


        if (pendingTenants) {

            pendingTenants.textContent =
                pendingCount;

        }


        if (inactiveTenants) {

            inactiveTenants.textContent =
                inactiveCount;

        }


        if (tenantCount) {

            tenantCount.textContent =
                totalCount +
                (totalCount === 1
                    ? " Tenant"
                    : " Tenants");

        }

    }


    /* ==========================================
       FILTER TENANTS
    ========================================== */

    function filterTenants() {

        const searchValue =
            tenantSearch
                ? tenantSearch.value
                    .trim()
                    .toLowerCase()
                : "";


        const selectedStatus =
            tenantStatusFilter
                ? tenantStatusFilter.value
                    .toLowerCase()
                : "all";


        const selectedProperty =
            tenantPropertyFilter
                ? tenantPropertyFilter.value
                    .toLowerCase()
                : "all";


        const rows =
            getTenantRows();


        let visibleCount = 0;


        rows.forEach(function (row) {

            const rowText =
                row.textContent
                    .trim()
                    .toLowerCase();


            const rowStatus =
                (
                    row.getAttribute(
                        "data-status"
                    ) || ""
                ).toLowerCase();


            const rowProperty =
                (
                    row.getAttribute(
                        "data-property"
                    ) || ""
                ).toLowerCase();


            const searchMatch =
                searchValue === "" ||
                rowText.includes(searchValue);


            const statusMatch =
                selectedStatus === "all" ||
                rowStatus === selectedStatus;


            const propertyMatch =
                selectedProperty === "all" ||
                rowProperty === selectedProperty;


            if (
                searchMatch &&
                statusMatch &&
                propertyMatch
            ) {

                row.style.display = "";

                visibleCount++;

            }

            else {

                row.style.display = "none";

            }

        });


        if (noTenantResults) {

            if (visibleCount === 0) {

                noTenantResults.style.display =
                    "block";

            }

            else {

                noTenantResults.style.display =
                    "none";

            }

        }

    }


    /* ==========================================
       SEARCH EVENT
    ========================================== */

    if (tenantSearch) {

        tenantSearch.addEventListener(
            "input",
            filterTenants
        );

    }


    /* ==========================================
       STATUS FILTER
    ========================================== */

    if (tenantStatusFilter) {

        tenantStatusFilter.addEventListener(
            "change",
            filterTenants
        );

    }


    /* ==========================================
       PROPERTY FILTER
    ========================================== */

    if (tenantPropertyFilter) {

        tenantPropertyFilter.addEventListener(
            "change",
            filterTenants
        );

    }


    /* ==========================================
       CLEAR FILTERS
    ========================================== */

    if (clearTenantFilters) {

        clearTenantFilters.addEventListener(
            "click",
            function () {

                if (tenantSearch) {
                    tenantSearch.value = "";
                }


                if (tenantStatusFilter) {
                    tenantStatusFilter.value = "all";
                }


                if (tenantPropertyFilter) {
                    tenantPropertyFilter.value = "all";
                }


                filterTenants();

            }
        );

    }


    /* ==========================================
       OPEN TENANT MODAL
    ========================================== */

    function openTenantModal(row) {

        if (!row || !tenantModal) {
            return;
        }


        const nameElement =
            row.querySelector(
                ".tenant-profile strong"
            );


        const emailElement =
            row.querySelector(
                ".tenant-profile span"
            );


        const cells =
            row.querySelectorAll("td");


        const statusElement =
            row.querySelector(
                ".status-badge"
            );


        const name =
            nameElement
                ? nameElement.textContent.trim()
                : "Unknown Tenant";


        const email =
            emailElement
                ? emailElement.textContent.trim()
                : "No email available";


        const property =
            cells.length > 1
                ? cells[1].textContent.trim()
                : "-";


        const room =
            cells.length > 2
                ? cells[2].textContent.trim()
                : "-";


        const rent =
            cells.length > 3
                ? cells[3].textContent.trim()
                : "-";


        const joined =
            cells.length > 4
                ? cells[4].textContent.trim()
                : "-";


        const status =
            statusElement
                ? statusElement.textContent.trim()
                : "Unknown";


        if (modalTenantName) {
            modalTenantName.textContent = name;
        }


        if (modalTenantEmail) {
            modalTenantEmail.textContent = email;
        }


        if (modalTenantProperty) {
            modalTenantProperty.textContent = property;
        }


        if (modalTenantRoom) {
            modalTenantRoom.textContent = room;
        }


        if (modalTenantRent) {
            modalTenantRent.textContent = rent;
        }


        if (modalTenantJoined) {
            modalTenantJoined.textContent = joined;
        }


        if (modalTenantStatus) {

            modalTenantStatus.textContent =
                status;

            if (status.toLowerCase() === "active") {

                modalTenantStatus.style.color =
                    "#16a34a";

            }

            else if (
                status.toLowerCase() === "pending"
            ) {

                modalTenantStatus.style.color =
                    "#d97706";

            }

            else {

                modalTenantStatus.style.color =
                    "#dc2626";

            }

        }


        tenantModal.classList.add("show");

        document.body.style.overflow =
            "hidden";

    }


    /* ==========================================
       CLOSE TENANT MODAL
    ========================================== */

    function closeTenantModalWindow() {

        if (tenantModal) {

            tenantModal.classList.remove(
                "show"
            );

        }

        document.body.style.overflow = "";

    }


    /* ==========================================
       TENANT VIEW BUTTONS
    ========================================== */

    function addTenantButtonEvents() {

        const buttons =
            document.querySelectorAll(
                ".tenant-action-btn"
            );


        buttons.forEach(function (button) {

            button.addEventListener(
                "click",
                function () {

                    const row =
                        button.closest(
                            ".tenant-row"
                        );


                    if (row) {

                        openTenantModal(row);

                    }

                }
            );

        });

    }


    /* ==========================================
       CLOSE BUTTON
    ========================================== */

    if (closeTenantModal) {

        closeTenantModal.addEventListener(
            "click",
            closeTenantModalWindow
        );

    }


    /* ==========================================
       CLOSE DETAIL BUTTON
    ========================================== */

    if (closeDetailBtn) {

        closeDetailBtn.addEventListener(
            "click",
            closeTenantModalWindow
        );

    }


    /* ==========================================
       CLICK OUTSIDE MODAL
    ========================================== */

    if (tenantModal) {

        tenantModal.addEventListener(
            "click",
            function (event) {

                if (
                    event.target === tenantModal
                ) {

                    closeTenantModalWindow();

                }

            }
        );

    }


    /* ==========================================
       ESCAPE KEY
    ========================================== */

    document.addEventListener(
        "keydown",
        function (event) {

            if (
                event.key === "Escape" &&
                tenantModal &&
                tenantModal.classList.contains(
                    "show"
                )
            ) {

                closeTenantModalWindow();

            }

        }
    );


    /* ==========================================
       INITIALIZE
    ========================================== */

    addTenantButtonEvents();

    updateStatistics();

    filterTenants();


    console.log(
        "CoLive Owner Tenants page loaded successfully."
    );

});