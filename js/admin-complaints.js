/* ==========================================
   ADMIN COMPLAINTS PAGE
   FRONTEND ONLY
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* ==========================================
       ELEMENTS
    ========================================== */

    const complaintSearch =
        document.getElementById("complaintSearch");

    const statusFilter =
        document.getElementById("statusFilter");

    const categoryFilter =
        document.getElementById("categoryFilter");

    const clearFilters =
        document.getElementById("clearFilters");

    const refreshComplaints =
        document.getElementById("refreshComplaints");

    const complaintsTableBody =
        document.getElementById("complaintsTableBody");

    const noResults =
        document.getElementById("noResults");


    /* ==========================================
       STATISTICS
    ========================================== */

    const totalComplaints =
        document.getElementById("totalComplaints");

    const pendingComplaints =
        document.getElementById("pendingComplaints");

    const progressComplaints =
        document.getElementById("progressComplaints");

    const resolvedComplaints =
        document.getElementById("resolvedComplaints");


    /* ==========================================
       MODAL ELEMENTS
    ========================================== */

    const complaintModal =
        document.getElementById("complaintModal");

    const closeComplaintModal =
        document.getElementById("closeComplaintModal");

    const cancelComplaintBtn =
        document.getElementById("cancelComplaintBtn");

    const saveComplaintBtn =
        document.getElementById("saveComplaintBtn");

    const modalComplaintTitle =
        document.getElementById("modalComplaintTitle");

    const complaintDetails =
        document.getElementById("complaintDetails");

    const complaintStatus =
        document.getElementById("complaintStatus");


    /* ==========================================
       CURRENT COMPLAINT
    ========================================== */

    let currentComplaintRow = null;


    /* ==========================================
       GET COMPLAINT ROWS
    ========================================== */

    function getComplaintRows() {

        if (!complaintsTableBody) {
            return [];
        }

        return Array.from(
            complaintsTableBody.querySelectorAll(
                ".complaint-row"
            )
        );

    }


    /* ==========================================
       UPDATE STATISTICS
    ========================================== */

    function updateStatistics() {

        const rows = getComplaintRows();

        let pending = 0;
        let progress = 0;
        let resolved = 0;

        rows.forEach(function (row) {

            const status =
                (
                    row.getAttribute("data-status") || ""
                ).toLowerCase();

            if (status === "pending") {
                pending++;
            }

            if (status === "progress") {
                progress++;
            }

            if (status === "resolved") {
                resolved++;
            }

        });


        if (totalComplaints) {
            totalComplaints.textContent =
                rows.length;
        }


        if (pendingComplaints) {
            pendingComplaints.textContent =
                pending;
        }


        if (progressComplaints) {
            progressComplaints.textContent =
                progress;
        }


        if (resolvedComplaints) {
            resolvedComplaints.textContent =
                resolved;
        }

    }


    /* ==========================================
       FILTER COMPLAINTS
    ========================================== */

    function filterComplaints() {

        const searchValue =
            complaintSearch
                ? complaintSearch.value
                    .trim()
                    .toLowerCase()
                : "";


        const selectedStatus =
            statusFilter
                ? statusFilter.value
                : "all";


        const selectedCategory =
            categoryFilter
                ? categoryFilter.value
                : "all";


        const rows =
            getComplaintRows();


        let visibleCount = 0;


        rows.forEach(function (row) {

            const searchText =
                (
                    row.getAttribute("data-search") || ""
                ).toLowerCase();


            const rowStatus =
                (
                    row.getAttribute("data-status") || ""
                ).toLowerCase();


            const rowCategory =
                (
                    row.getAttribute("data-category") || ""
                ).toLowerCase();


            const searchMatch =
                searchValue === "" ||
                searchText.includes(searchValue);


            const statusMatch =
                selectedStatus === "all" ||
                rowStatus === selectedStatus;


            const categoryMatch =
                selectedCategory === "all" ||
                rowCategory === selectedCategory;


            if (
                searchMatch &&
                statusMatch &&
                categoryMatch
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


    /* ==========================================
       SEARCH EVENT
    ========================================== */

    if (complaintSearch) {

        complaintSearch.addEventListener(
            "input",
            filterComplaints
        );

    }


    /* ==========================================
       STATUS FILTER
    ========================================== */

    if (statusFilter) {

        statusFilter.addEventListener(
            "change",
            filterComplaints
        );

    }


    /* ==========================================
       CATEGORY FILTER
    ========================================== */

    if (categoryFilter) {

        categoryFilter.addEventListener(
            "change",
            filterComplaints
        );

    }


    /* ==========================================
       CLEAR FILTERS
    ========================================== */

    if (clearFilters) {

        clearFilters.addEventListener(
            "click",
            function () {

                if (complaintSearch) {
                    complaintSearch.value = "";
                }

                if (statusFilter) {
                    statusFilter.value = "all";
                }

                if (categoryFilter) {
                    categoryFilter.value = "all";
                }

                filterComplaints();

            }
        );

    }


    /* ==========================================
       GET TEXT FROM TABLE CELL
    ========================================== */

    function getCellText(row, selector) {

        const element =
            row.querySelector(selector);

        if (!element) {
            return "";
        }

        return element.textContent
            .trim()
            .replace(/\s+/g, " ");

    }


    /* ==========================================
       OPEN COMPLAINT MODAL
    ========================================== */

    function openComplaintModal(row) {

        if (!row || !complaintModal) {
            return;
        }


        currentComplaintRow = row;


        const complaintId =
            getCellText(row, "td:nth-child(1)");


        const userName =
            getCellText(row, ".user-info strong");


        const category =
            getCellText(row, ".category-badge");


        const subject =
            getCellText(row, "td:nth-child(4)");


        const date =
            getCellText(row, "td:nth-child(5)");


        const status =
            row.getAttribute("data-status") || "pending";


        if (modalComplaintTitle) {

            modalComplaintTitle.textContent =
                complaintId + " Complaint";

        }


        if (complaintDetails) {

            complaintDetails.innerHTML = `

                <div class="detail-row">

                    <span class="detail-label">
                        Complaint ID
                    </span>

                    <span class="detail-value">
                        ${escapeHTML(complaintId)}
                    </span>

                </div>


                <div class="detail-row">

                    <span class="detail-label">
                        User
                    </span>

                    <span class="detail-value">
                        ${escapeHTML(userName)}
                    </span>

                </div>


                <div class="detail-row">

                    <span class="detail-label">
                        Category
                    </span>

                    <span class="detail-value">
                        ${escapeHTML(category)}
                    </span>

                </div>


                <div class="detail-row">

                    <span class="detail-label">
                        Subject
                    </span>

                    <span class="detail-value">
                        ${escapeHTML(subject)}
                    </span>

                </div>


                <div class="detail-row">

                    <span class="detail-label">
                        Date
                    </span>

                    <span class="detail-value">
                        ${escapeHTML(date)}
                    </span>

                </div>

            `;

        }


        if (complaintStatus) {
            complaintStatus.value = status;
        }


        complaintModal.classList.add("show");

        document.body.style.overflow = "hidden";

    }


    /* ==========================================
       CLOSE MODAL
    ========================================== */

    function closeModal() {

        if (complaintModal) {

            complaintModal.classList.remove("show");

        }

        document.body.style.overflow = "";

        currentComplaintRow = null;

    }


    /* ==========================================
       VIEW BUTTONS
    ========================================== */

    function initializeViewButtons() {

        const viewButtons =
            document.querySelectorAll(
                ".view-complaint"
            );


        viewButtons.forEach(function (button) {

            button.addEventListener(
                "click",
                function () {

                    const complaintId =
                        button.getAttribute(
                            "data-id"
                        );


                    const rows =
                        getComplaintRows();


                    let selectedRow = null;


                    rows.forEach(function (row) {

                        const rowId =
                            getCellText(
                                row,
                                "td:nth-child(1)"
                            );


                        if (
                            rowId.includes(
                                complaintId
                            )
                        ) {

                            selectedRow = row;

                        }

                    });


                    if (selectedRow) {

                        openComplaintModal(
                            selectedRow
                        );

                    }

                }
            );

        });

    }


    /* ==========================================
       CLOSE MODAL BUTTON
    ========================================== */

    if (closeComplaintModal) {

        closeComplaintModal.addEventListener(
            "click",
            closeModal
        );

    }


    /* ==========================================
       CANCEL BUTTON
    ========================================== */

    if (cancelComplaintBtn) {

        cancelComplaintBtn.addEventListener(
            "click",
            closeModal
        );

    }


    /* ==========================================
       CLICK OUTSIDE MODAL
    ========================================== */

    if (complaintModal) {

        complaintModal.addEventListener(
            "click",
            function (event) {

                if (
                    event.target ===
                    complaintModal
                ) {

                    closeModal();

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
                complaintModal &&
                complaintModal.classList.contains(
                    "show"
                )
            ) {

                closeModal();

            }

        }
    );


    /* ==========================================
       UPDATE COMPLAINT STATUS
    ========================================== */

    if (saveComplaintBtn) {

        saveComplaintBtn.addEventListener(
            "click",
            function () {

                if (
                    !currentComplaintRow ||
                    !complaintStatus
                ) {

                    return;

                }


                const newStatus =
                    complaintStatus.value;


                currentComplaintRow.setAttribute(
                    "data-status",
                    newStatus
                );


                const statusBadge =
                    currentComplaintRow.querySelector(
                        ".status-badge"
                    );


                if (statusBadge) {

                    statusBadge.className =
                        "status-badge " +
                        newStatus;


                    if (
                        newStatus ===
                        "pending"
                    ) {

                        statusBadge.textContent =
                            "Pending";

                    } else if (
                        newStatus ===
                        "progress"
                    ) {

                        statusBadge.textContent =
                            "In Progress";

                    } else if (
                        newStatus ===
                        "resolved"
                    ) {

                        statusBadge.textContent =
                            "Resolved";

                    }

                }


                updateStatistics();

                filterComplaints();

                closeModal();


                alert(
                    "Complaint status updated successfully!"
                );

            }
        );

    }


    /* ==========================================
       REFRESH BUTTON
    ========================================== */

    if (refreshComplaints) {

        refreshComplaints.addEventListener(
            "click",
            function () {

                updateStatistics();

                filterComplaints();

                alert(
                    "Complaints refreshed successfully!"
                );

            }
        );

    }


    /* ==========================================
       SAFE HTML FUNCTION
    ========================================== */

    function escapeHTML(value) {

        return String(value)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");

    }


    /* ==========================================
       INITIALIZE
    ========================================== */

    initializeViewButtons();

    updateStatistics();

    filterComplaints();


    console.log(
        "CoLive Admin Complaints page loaded successfully."
    );

});