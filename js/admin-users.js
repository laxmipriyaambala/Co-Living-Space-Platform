/* =========================================================
   ADMIN USERS PAGE
   FRONTEND ONLY
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================================
       ELEMENTS
    ===================================================== */

    const searchInput =
        document.getElementById("adminUsersSearch");

    const roleFilter =
        document.getElementById("adminUsersRoleFilter");

    const statusFilter =
        document.getElementById("adminUsersStatusFilter");

    const clearFilters =
        document.getElementById("adminUsersClearFilters");

    const refreshButton =
        document.getElementById("adminUsersRefreshBtn");

    const tableBody =
        document.getElementById("adminUsersTableBody");

    const noResults =
        document.getElementById("adminUsersNoResults");


    /* =====================================================
       STATISTICS
    ===================================================== */

    const totalUsers =
        document.getElementById("adminUsersTotal");

    const activeUsers =
        document.getElementById("adminUsersActive");

    const ownerUsers =
        document.getElementById("adminUsersOwners");

    const inactiveUsers =
        document.getElementById("adminUsersInactive");


    /* =====================================================
       MODAL
    ===================================================== */

    const modal =
        document.getElementById("adminUserModal");

    const modalTitle =
        document.getElementById("adminUserModalTitle");

    const modalDetails =
        document.getElementById("adminUserModalDetails");

    const modalClose =
        document.getElementById("adminUserModalClose");

    const modalCancel =
        document.getElementById("adminUserModalCancel");


    /* =====================================================
       GET USER ROWS
    ===================================================== */

    function getUserRows() {

        if (!tableBody) {
            return [];
        }

        return Array.from(
            tableBody.querySelectorAll(
                ".admin-user-row"
            )
        );

    }


    /* =====================================================
       UPDATE STATISTICS
    ===================================================== */

    function updateStatistics() {

        const rows = getUserRows();

        let activeCount = 0;
        let ownerCount = 0;
        let inactiveCount = 0;


        rows.forEach(function (row) {

            const status =
                (
                    row.getAttribute(
                        "data-status"
                    ) || ""
                ).toLowerCase();


            const role =
                (
                    row.getAttribute(
                        "data-role"
                    ) || ""
                ).toLowerCase();


            if (status === "active") {
                activeCount++;
            }


            if (status === "inactive") {
                inactiveCount++;
            }


            if (role === "owner") {
                ownerCount++;
            }

        });


        if (totalUsers) {

            totalUsers.textContent =
                rows.length;

        }


        if (activeUsers) {

            activeUsers.textContent =
                activeCount;

        }


        if (ownerUsers) {

            ownerUsers.textContent =
                ownerCount;

        }


        if (inactiveUsers) {

            inactiveUsers.textContent =
                inactiveCount;

        }

    }


    /* =====================================================
       FILTER USERS
    ===================================================== */

    function filterUsers() {

        const searchValue =
            searchInput
                ? searchInput.value
                    .trim()
                    .toLowerCase()
                : "";


        const selectedRole =
            roleFilter
                ? roleFilter.value.toLowerCase()
                : "all";


        const selectedStatus =
            statusFilter
                ? statusFilter.value.toLowerCase()
                : "all";


        const rows = getUserRows();

        let visibleCount = 0;


        rows.forEach(function (row) {

            const rowText =
                row.textContent
                    .trim()
                    .toLowerCase();


            const rowRole =
                (
                    row.getAttribute(
                        "data-role"
                    ) || ""
                ).toLowerCase();


            const rowStatus =
                (
                    row.getAttribute(
                        "data-status"
                    ) || ""
                ).toLowerCase();


            const searchMatch =
                searchValue === "" ||
                rowText.includes(searchValue);


            const roleMatch =
                selectedRole === "all" ||
                rowRole === selectedRole;


            const statusMatch =
                selectedStatus === "all" ||
                rowStatus === selectedStatus;


            if (
                searchMatch &&
                roleMatch &&
                statusMatch
            ) {

                row.style.display = "";

                visibleCount++;

            } else {

                row.style.display = "none";

            }

        });


        if (noResults) {

            if (visibleCount === 0) {

                noResults.style.display = "block";

            } else {

                noResults.style.display = "none";

            }

        }

    }


    /* =====================================================
       SEARCH
    ===================================================== */

    if (searchInput) {

        searchInput.addEventListener(
            "input",
            filterUsers
        );

    }


    /* =====================================================
       ROLE FILTER
    ===================================================== */

    if (roleFilter) {

        roleFilter.addEventListener(
            "change",
            filterUsers
        );

    }


    /* =====================================================
       STATUS FILTER
    ===================================================== */

    if (statusFilter) {

        statusFilter.addEventListener(
            "change",
            filterUsers
        );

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


                if (roleFilter) {
                    roleFilter.value = "all";
                }


                if (statusFilter) {
                    statusFilter.value = "all";
                }


                filterUsers();

            }
        );

    }


    /* =====================================================
       OPEN USER MODAL
    ===================================================== */

    function openUserModal(row) {

        if (!modal || !row) {
            return;
        }


        const nameElement =
            row.querySelector(
                ".admin-user-profile strong"
            );


        const emailElement =
            row.cells[1];


        const roleElement =
            row.querySelector(
                ".admin-user-role"
            );


        const locationElement =
            row.cells[3];


        const statusElement =
            row.querySelector(
                ".admin-user-status"
            );


        const joinedElement =
            row.cells[5];


        const name =
            nameElement
                ? nameElement.textContent.trim()
                : "User";


        const email =
            emailElement
                ? emailElement.textContent.trim()
                : "Not available";


        const role =
            roleElement
                ? roleElement.textContent.trim()
                : "Not available";


        const location =
            locationElement
                ? locationElement.textContent.trim()
                : "Not available";


        const status =
            statusElement
                ? statusElement.textContent.trim()
                : "Not available";


        const joined =
            joinedElement
                ? joinedElement.textContent.trim()
                : "Not available";


        if (modalTitle) {

            modalTitle.textContent =
                name;

        }


        if (modalDetails) {

            modalDetails.innerHTML = `

                <strong>Name:</strong>
                ${escapeHTML(name)}
                <br>

                <strong>Email:</strong>
                ${escapeHTML(email)}
                <br>

                <strong>Role:</strong>
                ${escapeHTML(role)}
                <br>

                <strong>Location:</strong>
                ${escapeHTML(location)}
                <br>

                <strong>Status:</strong>
                ${escapeHTML(status)}
                <br>

                <strong>Joined:</strong>
                ${escapeHTML(joined)}

            `;

        }


        modal.classList.add("show");

        document.body.style.overflow =
            "hidden";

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
       MODAL CLOSE BUTTON
    ===================================================== */

    if (modalClose) {

        modalClose.addEventListener(
            "click",
            closeModal
        );

    }


    /* =====================================================
       MODAL CANCEL BUTTON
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
       VIEW USER
    ===================================================== */

    function addViewEvent(button, row) {

        if (!button || !row) {
            return;
        }


        button.addEventListener(
            "click",
            function () {

                openUserModal(row);

            }
        );

    }


    /* =====================================================
       TOGGLE USER STATUS
    ===================================================== */

    function addToggleEvent(button, row) {

        if (!button || !row) {
            return;
        }


        button.addEventListener(
            "click",
            function () {

                const nameElement =
                    row.querySelector(
                        ".admin-user-profile strong"
                    );


                const statusBadge =
                    row.querySelector(
                        ".admin-user-status"
                    );


                if (!statusBadge) {
                    return;
                }


                const name =
                    nameElement
                        ? nameElement.textContent.trim()
                        : "this user";


                const currentStatus =
                    (
                        row.getAttribute(
                            "data-status"
                        ) || "active"
                    ).toLowerCase();


                const newStatus =
                    currentStatus === "active"
                        ? "inactive"
                        : "active";


                const actionText =
                    newStatus === "active"
                        ? "activate"
                        : "deactivate";


                const confirmed =
                    confirm(
                        "Do you want to " +
                        actionText +
                        " " +
                        name +
                        "?"
                    );


                if (!confirmed) {
                    return;
                }


                row.setAttribute(
                    "data-status",
                    newStatus
                );


                statusBadge.textContent =
                    newStatus === "active"
                        ? "Active"
                        : "Inactive";


                statusBadge.className =
                    "admin-user-status " +
                    newStatus;


                button.innerHTML =
                    newStatus === "active"
                        ? '<i class="fa-solid fa-user-slash"></i>'
                        : '<i class="fa-solid fa-user-check"></i>';


                button.title =
                    newStatus === "active"
                        ? "Deactivate"
                        : "Activate";


                updateStatistics();

                filterUsers();


                alert(
                    name +
                    " is now " +
                    newStatus +
                    "."
                );

            }
        );

    }


    /* =====================================================
       INITIALIZE USER BUTTONS
    ===================================================== */

    function initializeUserButtons() {

        const rows =
            getUserRows();


        rows.forEach(function (row) {

            const viewButton =
                row.querySelector(
                    ".admin-user-view-btn"
                );


            const toggleButton =
                row.querySelector(
                    ".admin-user-toggle-btn"
                );


            addViewEvent(
                viewButton,
                row
            );


            addToggleEvent(
                toggleButton,
                row
            );

        });

    }


    /* =====================================================
       REFRESH
    ===================================================== */

    if (refreshButton) {

        refreshButton.addEventListener(
            "click",
            function () {

                updateStatistics();

                filterUsers();

                alert(
                    "User data refreshed successfully."
                );

            }
        );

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
       INITIALIZE PAGE
    ===================================================== */

    initializeUserButtons();

    updateStatistics();

    filterUsers();


    console.log(
        "CoLive Admin Users page loaded successfully."
    );

});