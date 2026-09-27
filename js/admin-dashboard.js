/* =========================================================
   ADMIN DASHBOARD
   FRONTEND ONLY
   HTML + CSS + JAVASCRIPT
========================================================= */

"use strict";

/* =========================================================
   LIVE STATS FROM localStorage (CoLiveDB)
========================================================= */
(function loadLiveStats() {
    if (!window.CoLiveDB) return;

    var props      = CoLiveDB.getProperties ? CoLiveDB.getProperties()   : [];
    var bookings   = CoLiveDB.getBookings   ? CoLiveDB.getBookings()     : [];
    var users      = CoLiveDB.getUsers      ? CoLiveDB.getUsers()        : [];
    var complaints = CoLiveDB.getComplaints ? CoLiveDB.getComplaints()   : [];

    function setEl(id, val) {
        var el = document.getElementById(id);
        if (el) el.textContent = val;
    }

    setEl("totalProperties",  props.length);
    setEl("totalUsers",       users.filter(function(u){ return u.role !== "admin"; }).length);
    setEl("totalBookings",    bookings.length);
    setEl("totalComplaints",  complaints.length);
    setEl("activeListings",   props.filter(function(p){ return p.status === "available"; }).length);
    setEl("pendingBookings",  bookings.filter(function(b){ return b.status === "pending"; }).length);
    setEl("openComplaints",   complaints.filter(function(c){ return c.status === "open"; }).length);
    setEl("verifiedUsers",    users.filter(function(u){ return u.role === "tenant"; }).length);
})();




/* =========================================================
   DOM ELEMENTS
========================================================= */

const navLinks = document.querySelectorAll(".admin-nav-link");
const adminSections = document.querySelectorAll(".admin-section");

const adminMenuBtn = document.getElementById("adminMenuBtn");
const adminSidebar = document.querySelector(".admin-sidebar");

const notificationBtn =
    document.getElementById("notificationBtn");

const addUserBtn =
    document.getElementById("addUserBtn");

const addAmenityBtn =
    document.getElementById("addAmenityBtn");

const amenitiesList =
    document.getElementById("amenitiesList");


/* =========================================================
   SIDEBAR NAVIGATION
========================================================= */

navLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        event.preventDefault();

        const sectionName = link.getAttribute("data-section");

        if (!sectionName) {
            return;
        }

        showSection(sectionName);

    });

});


/* =========================================================
   SHOW SECTION
========================================================= */

function showSection(sectionName) {

    /* Remove active class from navigation links */

    navLinks.forEach(function (link) {

        link.classList.remove("active");

        if (
            link.getAttribute("data-section") === sectionName
        ) {

            link.classList.add("active");

        }

    });


    /* Hide all sections */

    adminSections.forEach(function (section) {

        section.classList.remove("active");

    });


    /* Find requested section */

    const selectedSection =
        document.getElementById(sectionName + "Section");


    if (selectedSection) {

        selectedSection.classList.add("active");

    }


    /* Close mobile sidebar */

    if (adminSidebar) {

        adminSidebar.classList.remove("open");

    }

}


/* =========================================================
   MOBILE MENU
========================================================= */

if (adminMenuBtn && adminSidebar) {

    adminMenuBtn.addEventListener("click", function () {

        adminSidebar.classList.toggle("open");

    });

}


/* =========================================================
   NOTIFICATION BUTTON
========================================================= */

if (notificationBtn) {

    notificationBtn.addEventListener("click", function () {

        alert(
            "NOTIFICATIONS\n\n" +
            "1. 3 property listings are waiting for review.\n\n" +
            "2. 2 user profiles need verification.\n\n" +
            "3. 2 new complaints have been submitted."
        );

    });

}


/* =========================================================
   REVIEW BUTTONS
========================================================= */

const reviewButtons =
    document.querySelectorAll(".review-btn");


reviewButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const type =
            button.getAttribute("data-type");


        if (type === "property") {

            showSection("properties");

        } else if (type === "user") {

            showSection("verification");

        }

    });

});


/* =========================================================
   VIEW USER BUTTONS
========================================================= */

const viewUserButtons =
    document.querySelectorAll(".view-user-btn");


viewUserButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const userName =
            button.getAttribute("data-user") || "User";


        alert(
            "USER DETAILS\n\n" +
            "Name: " + userName + "\n" +
            "Role: Tenant\n" +
            "Status: Active\n" +
            "Profile: Completed\n\n" +
            "Frontend demo only."
        );

    });

});


/* =========================================================
   VIEW OWNER BUTTONS
========================================================= */

const viewOwnerButtons =
    document.querySelectorAll(".view-owner-btn");


viewOwnerButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const ownerName =
            button.getAttribute("data-owner") || "Owner";


        alert(
            "PROPERTY OWNER DETAILS\n\n" +
            "Owner: " + ownerName + "\n" +
            "Status: Verified\n" +
            "Properties: Available\n\n" +
            "Frontend demo only."
        );

    });

});


/* =========================================================
   APPROVE PROPERTY
========================================================= */

const approvePropertyButtons =
    document.querySelectorAll(".approve-property-btn");


approvePropertyButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const propertyCard =
            button.closest(".admin-property-card");


        if (!propertyCard) {
            return;
        }


        const propertyNameElement =
            propertyCard.querySelector("h3");


        const propertyName =
            propertyNameElement
                ? propertyNameElement.textContent.trim()
                : "Property";


        const confirmation =
            confirm(
                "Approve property listing for " +
                propertyName +
                "?"
            );


        if (!confirmation) {
            return;
        }


        const status =
            propertyCard.querySelector(".status");


        if (status) {

            status.textContent = "Approved";

            status.classList.remove("pending");

            status.classList.remove("rejected");

            status.classList.add("active");

        }


        button.disabled = true;

        button.textContent = "Approved";


        const rejectButton =
            propertyCard.querySelector(
                ".reject-property-btn"
            );


        if (rejectButton) {

            rejectButton.disabled = true;

        }


        alert(
            propertyName +
            " has been approved successfully."
        );

    });

});


/* =========================================================
   REJECT PROPERTY
========================================================= */

const rejectPropertyButtons =
    document.querySelectorAll(".reject-property-btn");


rejectPropertyButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const propertyCard =
            button.closest(".admin-property-card");


        if (!propertyCard) {
            return;
        }


        const propertyNameElement =
            propertyCard.querySelector("h3");


        const propertyName =
            propertyNameElement
                ? propertyNameElement.textContent.trim()
                : "Property";


        const confirmation =
            confirm(
                "Reject property listing for " +
                propertyName +
                "?"
            );


        if (!confirmation) {
            return;
        }


        const status =
            propertyCard.querySelector(".status");


        if (status) {

            status.textContent = "Rejected";

            status.classList.remove("pending");

            status.classList.remove("active");

            status.classList.add("rejected");

        }


        button.disabled = true;

        button.textContent = "Rejected";


        const approveButton =
            propertyCard.querySelector(
                ".approve-property-btn"
            );


        if (approveButton) {

            approveButton.disabled = true;

        }


        alert(
            propertyName +
            " has been rejected."
        );

    });

});


/* =========================================================
   VERIFY USER
========================================================= */

const verifyButtons =
    document.querySelectorAll(".verify-btn");


verifyButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const verificationCard =
            button.closest(".verification-card");


        if (!verificationCard) {
            return;
        }


        const userNameElement =
            verificationCard.querySelector("h3");


        const userName =
            userNameElement
                ? userNameElement.textContent.trim()
                : "User";


        const confirmation =
            confirm(
                "Verify profile of " +
                userName +
                "?"
            );


        if (!confirmation) {
            return;
        }


        const message =
            verificationCard.querySelector("span");


        if (message) {

            message.textContent =
                "Profile verified successfully.";

        }


        button.disabled = true;

        button.textContent = "Verified";


        const rejectButton =
            verificationCard.querySelector(
                ".reject-verify-btn"
            );


        if (rejectButton) {

            rejectButton.disabled = true;

        }

    });

});


/* =========================================================
   REJECT USER VERIFICATION
========================================================= */

const rejectVerifyButtons =
    document.querySelectorAll(".reject-verify-btn");


rejectVerifyButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const verificationCard =
            button.closest(".verification-card");


        if (!verificationCard) {
            return;
        }


        const userNameElement =
            verificationCard.querySelector("h3");


        const userName =
            userNameElement
                ? userNameElement.textContent.trim()
                : "User";


        const confirmation =
            confirm(
                "Reject verification for " +
                userName +
                "?"
            );


        if (!confirmation) {
            return;
        }


        const message =
            verificationCard.querySelector("span");


        if (message) {

            message.textContent =
                "Profile verification rejected.";

        }


        button.disabled = true;

        button.textContent = "Rejected";


        const verifyButton =
            verificationCard.querySelector(
                ".verify-btn"
            );


        if (verifyButton) {

            verifyButton.disabled = true;

        }

    });

});


/* =========================================================
   RESOLVE COMPLAINT
========================================================= */

const resolveButtons =
    document.querySelectorAll(".resolve-btn");


resolveButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const complaintCard =
            button.closest(".complaint-card");


        if (!complaintCard) {
            return;
        }


        const complaintTitleElement =
            complaintCard.querySelector("h3");


        const complaintTitle =
            complaintTitleElement
                ? complaintTitleElement.textContent.trim()
                : "Complaint";


        const confirmation =
            confirm(
                "Mark this complaint as resolved?\n\n" +
                complaintTitle
            );


        if (!confirmation) {
            return;
        }


        button.textContent = "Resolved";

        button.disabled = true;


        const complaintIcon =
            complaintCard.querySelector(".complaint-icon");


        if (complaintIcon) {

            complaintIcon.innerHTML =
                '<i class="fa-solid fa-circle-check"></i>';

        }


        alert(
            "Complaint resolved successfully."
        );

    });

});


/* =========================================================
   ADD AMENITY
========================================================= */

if (addAmenityBtn && amenitiesList) {

    addAmenityBtn.addEventListener("click", function () {

        const amenityName =
            prompt(
                "Enter the name of the new amenity:"
            );


        if (amenityName === null) {
            return;
        }


        const cleanName =
            amenityName.trim();


        if (cleanName === "") {

            alert(
                "Please enter a valid amenity name."
            );

            return;

        }


        const amenityItem =
            document.createElement("div");


        amenityItem.className =
            "amenity-item";


        /* Create icon */

        const icon =
            document.createElement("i");

        icon.className =
            "fa-solid fa-star";


        /* Create name */

        const name =
            document.createElement("span");

        name.textContent =
            cleanName;


        /* Create delete button */

        const deleteButton =
            document.createElement("button");

        deleteButton.className =
            "delete-amenity-btn";

        deleteButton.type =
            "button";

        deleteButton.innerHTML =
            '<i class="fa-solid fa-trash"></i>';


        /* Add elements */

        amenityItem.appendChild(icon);

        amenityItem.appendChild(name);

        amenityItem.appendChild(deleteButton);


        /* Add card */

        amenitiesList.appendChild(
            amenityItem
        );


        /* Add delete event */

        addDeleteAmenityEvent(
            amenityItem
        );


        alert(
            cleanName +
            " has been added successfully."
        );

    });

}


/* =========================================================
   DELETE AMENITY FUNCTION
========================================================= */

function addDeleteAmenityEvent(amenityItem) {

    const deleteButton =
        amenityItem.querySelector(
            ".delete-amenity-btn"
        );


    if (!deleteButton) {
        return;
    }


    deleteButton.addEventListener(
        "click",
        function () {

            const nameElement =
                amenityItem.querySelector("span");


            const amenityName =
                nameElement
                    ? nameElement.textContent.trim()
                    : "Amenity";


            const confirmation =
                confirm(
                    "Delete " +
                    amenityName +
                    "?"
                );


            if (!confirmation) {
                return;
            }


            amenityItem.remove();

        }
    );

}


/* =========================================================
   EXISTING AMENITY DELETE EVENTS
========================================================= */

const existingAmenityItems =
    document.querySelectorAll(".amenity-item");


existingAmenityItems.forEach(function (item) {

    addDeleteAmenityEvent(item);

});


/* =========================================================
   ADD USER
========================================================= */

if (addUserBtn) {

    addUserBtn.addEventListener("click", function () {

        const userName =
            prompt(
                "Enter the new user's name:"
            );


        if (userName === null) {
            return;
        }


        const cleanName =
            userName.trim();


        if (cleanName === "") {

            alert(
                "Please enter a valid name."
            );

            return;

        }


        alert(
            "User \"" +
            cleanName +
            "\" added successfully.\n\n" +
            "Frontend demo only."
        );

    });

}


/* =========================================================
   INITIAL DASHBOARD SETUP
========================================================= */

function initializeDashboard() {

    /*
       Show Dashboard section when page loads.
    */

    showSection("dashboard");

    console.log(
        "Admin Dashboard loaded successfully."
    );

}


/* =========================================================
   START APPLICATION
========================================================= */

initializeDashboard();
