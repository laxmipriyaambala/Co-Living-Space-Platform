/* ==========================================
   OWNER DASHBOARD
   FRONTEND ONLY
========================================== */

"use strict";


/* ==========================================
   ELEMENTS
========================================== */

const addPropertyBtn = document.getElementById("addPropertyBtn");
const propertyModal = document.getElementById("propertyModal");
const closePropertyModalBtn = document.getElementById("closePropertyModal");
const cancelPropertyBtn = document.getElementById("cancelPropertyBtn");
const propertyForm = document.getElementById("propertyForm");
const ownerPropertyList = document.getElementById("ownerPropertyList");


/* ==========================================
   OPEN PROPERTY MODAL
========================================== */

if (addPropertyBtn && propertyModal) {

    addPropertyBtn.addEventListener("click", function () {

        propertyModal.classList.add("show");
        document.body.style.overflow = "hidden";

    });

}


/* ==========================================
   CLOSE PROPERTY MODAL
========================================== */

function closePropertyModalWindow() {

    if (propertyModal) {

        propertyModal.classList.remove("show");

    }

    document.body.style.overflow = "";

}


/* ==========================================
   CLOSE BUTTON
========================================== */

if (closePropertyModalBtn) {

    closePropertyModalBtn.addEventListener(
        "click",
        closePropertyModalWindow
    );

}


/* ==========================================
   CANCEL BUTTON
========================================== */

if (cancelPropertyBtn) {

    cancelPropertyBtn.addEventListener(
        "click",
        closePropertyModalWindow
    );

}


/* ==========================================
   CLOSE WHEN CLICKING OUTSIDE MODAL
========================================== */

if (propertyModal) {

    propertyModal.addEventListener("click", function (event) {

        if (event.target === propertyModal) {

            closePropertyModalWindow();

        }

    });

}


/* ==========================================
   ADD PROPERTY
========================================== */

if (propertyForm) {

    propertyForm.addEventListener("submit", function (event) {

        event.preventDefault();


        /* ------------------------------------------
           GET FORM ELEMENTS
        ------------------------------------------ */

        const propertyNameInput =
            document.getElementById("propertyName");

        const propertyLocationInput =
            document.getElementById("propertyLocation");

        const propertyRoomTypeInput =
            document.getElementById("propertyRoomType");

        const propertyRentInput =
            document.getElementById("propertyRent");

        const propertyRoomsInput =
            document.getElementById("propertyRooms");

        const propertyCapacityInput =
            document.getElementById("propertyCapacity");


        /* ------------------------------------------
           CHECK ELEMENTS
        ------------------------------------------ */

        if (
            !propertyNameInput ||
            !propertyLocationInput ||
            !propertyRoomTypeInput ||
            !propertyRentInput ||
            !propertyRoomsInput ||
            !propertyCapacityInput
        ) {

            alert(
                "Property form fields are missing. Please check your HTML IDs."
            );

            return;

        }


        /* ------------------------------------------
           GET VALUES
        ------------------------------------------ */

        const propertyName =
            propertyNameInput.value.trim();

        const propertyLocation =
            propertyLocationInput.value.trim();

        const propertyRoomType =
            propertyRoomTypeInput.value;

        const propertyRent =
            propertyRentInput.value;

        const propertyRooms =
            propertyRoomsInput.value;

        const propertyCapacity =
            propertyCapacityInput.value;


        /* ------------------------------------------
           VALIDATION
        ------------------------------------------ */

        if (
            propertyName === "" ||
            propertyLocation === "" ||
            propertyRoomType === "" ||
            propertyRent === "" ||
            propertyRooms === "" ||
            propertyCapacity === ""
        ) {

            alert(
                "Please fill in all required fields."
            );

            return;

        }


        /* ------------------------------------------
           GET AMENITIES
        ------------------------------------------ */

        const selectedAmenities =
            document.querySelectorAll(
                ".amenity-checkboxes input:checked"
            );

        const amenities = [];


        selectedAmenities.forEach(function (checkbox) {

            amenities.push(checkbox.value);

        });


        /* ------------------------------------------
           CREATE PROPERTY CARD
        ------------------------------------------ */

        const newProperty =
            document.createElement("div");

        newProperty.className =
            "owner-property-card";


        newProperty.innerHTML = `

            <img
                src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=700&q=80"
                alt="${propertyName}"
            >

            <div class="owner-property-info">

                <span class="property-status active">
                    Active
                </span>

                <h3>
                    ${propertyName}
                </h3>

                <p>
                    <i class="fa-solid fa-location-dot"></i>
                    ${propertyLocation}
                </p>

                <div class="property-mini-info">

                    <span>
                        <i class="fa-solid fa-bed"></i>
                        ${propertyRooms} Rooms
                    </span>

                    <span>
                        <i class="fa-solid fa-users"></i>
                        Capacity: ${propertyCapacity}
                    </span>

                </div>

                <p>
                    <strong>Room Type:</strong>
                    ${propertyRoomType}
                </p>

                <p>
                    <strong>Rent:</strong>
                    ₹${Number(propertyRent).toLocaleString("en-IN")}/month
                </p>

                <p>
                    <strong>Amenities:</strong>
                    ${
                        amenities.length > 0
                            ? amenities.join(", ")
                            : "None selected"
                    }
                </p>

                <div class="property-actions">

                    <button
                        class="edit-property-btn"
                        data-property="${propertyName}"
                        type="button"
                    >
                        <i class="fa-solid fa-pen"></i>
                        Edit
                    </button>

                    <button
                        class="manage-property-btn"
                        data-property="${propertyName}"
                        type="button"
                    >
                        Manage
                    </button>

                </div>

            </div>

        `;


        /* ------------------------------------------
           ADD PROPERTY TO LIST
        ------------------------------------------ */

        if (ownerPropertyList) {

            ownerPropertyList.appendChild(newProperty);

        } else {

            alert(
                "ownerPropertyList element is missing in owner.html."
            );

            return;

        }


        /* ------------------------------------------
           UPDATE COUNT
        ------------------------------------------ */

        updatePropertyCount();


        /* ------------------------------------------
           ADD BUTTON EVENTS
        ------------------------------------------ */

        addPropertyButtonEvents(newProperty);


        /* ------------------------------------------
           CLOSE MODAL
        ------------------------------------------ */

        closePropertyModalWindow();


        /* ------------------------------------------
           RESET FORM
        ------------------------------------------ */

        propertyForm.reset();


        /* ------------------------------------------
           SUCCESS MESSAGE
        ------------------------------------------ */

        alert(
            "Property added successfully!"
        );

    });

}


/* ==========================================
   UPDATE PROPERTY COUNT
========================================== */

function updatePropertyCount() {

    const cards =
        document.querySelectorAll(
            ".owner-property-card"
        );

    const totalProperties =
        document.getElementById(
            "totalProperties"
        );


    if (totalProperties) {

        totalProperties.textContent =
            cards.length;

    }

}


/* ==========================================
   PROPERTY BUTTON EVENTS
========================================== */

function addPropertyButtonEvents(propertyCard) {

    if (!propertyCard) {
        return;
    }


    const editButton =
        propertyCard.querySelector(
            ".edit-property-btn"
        );

    const manageButton =
        propertyCard.querySelector(
            ".manage-property-btn"
        );


    /* ------------------------------------------
       EDIT PROPERTY
    ------------------------------------------ */

    if (editButton) {

        editButton.addEventListener(
            "click",
            function () {

                const propertyName =
                    editButton.dataset.property || "Property";


                alert(
                    "EDIT PROPERTY\n\n" +
                    "Property: " +
                    propertyName +
                    "\n\n" +
                    "Frontend-only demo."
                );

            }
        );

    }


    /* ------------------------------------------
       MANAGE PROPERTY
    ------------------------------------------ */

    if (manageButton) {

        manageButton.addEventListener(
            "click",
            function () {

                const propertyName =
                    manageButton.dataset.property || "Property";


                alert(
                    "MANAGE PROPERTY\n\n" +
                    "Property: " +
                    propertyName +
                    "\n\n" +
                    "Frontend-only demo."
                );

            }
        );

    }

}


/* ==========================================
   EXISTING PROPERTY BUTTONS
========================================== */

const existingPropertyCards =
    document.querySelectorAll(
        ".owner-property-card"
    );


existingPropertyCards.forEach(function (card) {

    addPropertyButtonEvents(card);

});


/* ==========================================
   APPROVE BOOKING REQUEST
========================================== */

const approveButtons =
    document.querySelectorAll(
        ".approve-btn"
    );


approveButtons.forEach(function (button) {

    button.addEventListener(
        "click",
        function () {

            const user =
                button.dataset.user || "User";

            const requestCard =
                button.closest(".request-card");


            if (!requestCard) {

                return;

            }


            const confirmation =
                confirm(
                    "Approve booking request from " +
                    user +
                    "?"
                );


            if (!confirmation) {

                return;

            }


            requestCard.innerHTML = `

                <div class="request-avatar">

                    <i class="fa-solid fa-circle-check"></i>

                </div>

                <div class="request-info">

                    <h3>
                        ${user}
                    </h3>

                    <p class="approved-status">
                        Booking Approved
                    </p>

                    <span>
                        Tenant approved successfully.
                    </span>

                </div>

            `;


            updatePendingRequests();

        }
    );

});


/* ==========================================
   REJECT BOOKING REQUEST
========================================== */

const rejectButtons =
    document.querySelectorAll(
        ".reject-btn"
    );


rejectButtons.forEach(function (button) {

    button.addEventListener(
        "click",
        function () {

            const user =
                button.dataset.user || "User";

            const requestCard =
                button.closest(".request-card");


            if (!requestCard) {

                return;

            }


            const confirmation =
                confirm(
                    "Reject booking request from " +
                    user +
                    "?"
                );


            if (!confirmation) {

                return;

            }


            requestCard.innerHTML = `

                <div class="request-avatar">

                    <i class="fa-solid fa-circle-xmark"></i>

                </div>

                <div class="request-info">

                    <h3>
                        ${user}
                    </h3>

                    <p class="rejected-status">
                        Request Rejected
                    </p>

                    <span>
                        Booking request rejected.
                    </span>

                </div>

            `;


            updatePendingRequests();

        }
    );

});


/* ==========================================
   UPDATE PENDING REQUEST COUNT
========================================== */

function updatePendingRequests() {

    const requestCards =
        document.querySelectorAll(
            ".request-card"
        );


    let pendingCount = 0;


    requestCards.forEach(function (card) {

        const text =
            card.innerText || "";


        const approved =
            text.includes("Booking Approved");

        const rejected =
            text.includes("Request Rejected");


        if (!approved && !rejected) {

            pendingCount++;

        }

    });


    const pendingElement =
        document.getElementById(
            "pendingRequests"
        );


    if (pendingElement) {

        pendingElement.textContent =
            pendingCount;

    }


    const requestCount =
        document.querySelector(
            ".request-count"
        );


    if (requestCount) {

        requestCount.textContent =
            pendingCount + " Pending";

    }

}


/* ==========================================
   TENANT DETAILS
========================================== */

const tenantButtons =
    document.querySelectorAll(
        ".tenant-action-btn"
    );


tenantButtons.forEach(function (button) {

    button.addEventListener(
        "click",
        function () {

            const tenant =
                button.dataset.tenant || "Tenant";


            alert(
                "TENANT DETAILS\n\n" +
                "Tenant: " +
                tenant +
                "\n\n" +
                "Frontend-only demo."
            );

        }
    );

});


/* ==========================================
   VIEW ALL PROPERTIES
========================================== */

const viewAllProperties =
    document.getElementById(
        "viewAllProperties"
    );


if (viewAllProperties) {

    viewAllProperties.addEventListener(
        "click",
        function () {

            const count =
                document.querySelectorAll(
                    ".owner-property-card"
                ).length;


            alert(
                "MY PROPERTIES\n\n" +
                "Total Properties: " +
                count
            );

        }
    );

}


/* ==========================================
   VIEW ALL TENANTS
========================================== */

const viewAllTenants =
    document.getElementById(
        "viewAllTenants"
    );


if (viewAllTenants) {

    viewAllTenants.addEventListener(
        "click",
        function () {

            const tenants =
                document.querySelectorAll(
                    ".tenant-table tbody tr"
                );


            alert(
                "CURRENT TENANTS\n\n" +
                "Total tenants displayed: " +
                tenants.length
            );

        }
    );

}


/* ==========================================
   INITIALIZE OWNER DASHBOARD
========================================== */

updatePropertyCount();

updatePendingRequests();


console.log(
    "CoLive Owner Dashboard loaded successfully."
);