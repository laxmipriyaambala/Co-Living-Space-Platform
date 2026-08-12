/* ==========================================
   COLIVE OWNER PROPERTIES
   FRONTEND ONLY
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* ==========================================
       GET ELEMENTS
    ========================================== */

    const propertySearch = document.getElementById("propertySearch");
    const statusFilter = document.getElementById("statusFilter");
    const locationFilter = document.getElementById("locationFilter");
    const clearFilters = document.getElementById("clearFilters");

    const propertyList = document.getElementById("ownerPropertyList");
    const noResults = document.getElementById("noResults");

    const totalProperties = document.getElementById("totalProperties");
    const activeProperties = document.getElementById("activeProperties");
    const inactiveProperties = document.getElementById("inactiveProperties");

    const addPropertyBtn = document.getElementById("addPropertyBtn");
    const propertyModal = document.getElementById("propertyModal");
    const closePropertyModal = document.getElementById("closePropertyModal");
    const cancelPropertyBtn = document.getElementById("cancelPropertyBtn");
    const propertyForm = document.getElementById("propertyForm");


    /* ==========================================
       GET PROPERTY CARDS
    ========================================== */

    function getPropertyCards() {

        if (!propertyList) {
            return [];
        }

        return Array.from(
            propertyList.querySelectorAll(".owner-property-card")
        );
    }


    /* ==========================================
       UPDATE STATISTICS
    ========================================== */

    function updateStatistics() {

        const cards = getPropertyCards();

        let activeCount = 0;
        let inactiveCount = 0;

        cards.forEach(function (card) {

            const status = (
                card.getAttribute("data-status") || ""
            ).toLowerCase();

            if (status === "active") {
                activeCount++;
            }

            if (status === "inactive") {
                inactiveCount++;
            }

        });

        if (totalProperties) {
            totalProperties.textContent = cards.length;
        }

        if (activeProperties) {
            activeProperties.textContent = activeCount;
        }

        if (inactiveProperties) {
            inactiveProperties.textContent = inactiveCount;
        }

    }


    /* ==========================================
       FILTER PROPERTIES
    ========================================== */

    function filterProperties() {

        const searchValue = propertySearch
            ? propertySearch.value.trim().toLowerCase()
            : "";

        const selectedStatus = statusFilter
            ? statusFilter.value.toLowerCase()
            : "all";

        const selectedLocation = locationFilter
            ? locationFilter.value.toLowerCase()
            : "all";

        const cards = getPropertyCards();

        let visibleCount = 0;


        cards.forEach(function (card) {

            const nameElement = card.querySelector("h3");

            const locationElement = card.querySelector(
                ".property-location"
            );


            const propertyName = nameElement
                ? nameElement.textContent.trim().toLowerCase()
                : "";


            const propertyLocation = locationElement
                ? locationElement.textContent.trim().toLowerCase()
                : "";


            const cardStatus = (
                card.getAttribute("data-status") || ""
            ).toLowerCase();


            const cardLocation = (
                card.getAttribute("data-location") || ""
            ).toLowerCase();


            const searchMatch =
                searchValue === "" ||
                propertyName.includes(searchValue) ||
                propertyLocation.includes(searchValue);


            const statusMatch =
                selectedStatus === "all" ||
                cardStatus === selectedStatus;


            const locationMatch =
                selectedLocation === "all" ||
                cardLocation === selectedLocation;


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


        if (noResults) {

            if (visibleCount === 0) {
                noResults.style.display = "block";
            } else {
                noResults.style.display = "none";
            }

        }

    }


    /* ==========================================
       SEARCH
    ========================================== */

    if (propertySearch) {

        propertySearch.addEventListener(
            "input",
            filterProperties
        );

    }


    /* ==========================================
       STATUS FILTER
    ========================================== */

    if (statusFilter) {

        statusFilter.addEventListener(
            "change",
            filterProperties
        );

    }


    /* ==========================================
       LOCATION FILTER
    ========================================== */

    if (locationFilter) {

        locationFilter.addEventListener(
            "change",
            filterProperties
        );

    }


    /* ==========================================
       CLEAR FILTERS
    ========================================== */

    if (clearFilters) {

        clearFilters.addEventListener(
            "click",
            function () {

                if (propertySearch) {
                    propertySearch.value = "";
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


    /* ==========================================
       OPEN MODAL
    ========================================== */

    if (addPropertyBtn && propertyModal) {

        addPropertyBtn.addEventListener(
            "click",
            function () {

                propertyModal.classList.add("show");

                document.body.style.overflow = "hidden";

            }
        );

    }


    /* ==========================================
       CLOSE MODAL
    ========================================== */

    function closeModal() {

        if (propertyModal) {
            propertyModal.classList.remove("show");
        }

        document.body.style.overflow = "";

    }


    if (closePropertyModal) {

        closePropertyModal.addEventListener(
            "click",
            closeModal
        );

    }


    if (cancelPropertyBtn) {

        cancelPropertyBtn.addEventListener(
            "click",
            closeModal
        );

    }


    /* ==========================================
       CLICK OUTSIDE MODAL
    ========================================== */

    if (propertyModal) {

        propertyModal.addEventListener(
            "click",
            function (event) {

                if (event.target === propertyModal) {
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
                propertyModal &&
                propertyModal.classList.contains("show")
            ) {

                closeModal();

            }

        }
    );


    /* ==========================================
       ADD NEW PROPERTY
    ========================================== */

    if (propertyForm) {

        propertyForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();


                /* GET FORM ELEMENTS */

                const nameInput =
                    document.getElementById("propertyName");

                const locationInput =
                    document.getElementById("propertyLocation");

                const roomTypeInput =
                    document.getElementById("propertyRoomType");

                const rentInput =
                    document.getElementById("propertyRent");

                const roomsInput =
                    document.getElementById("propertyRooms");

                const capacityInput =
                    document.getElementById("propertyCapacity");


                /* CHECK FORM ELEMENTS */

                if (
                    !nameInput ||
                    !locationInput ||
                    !roomTypeInput ||
                    !rentInput ||
                    !roomsInput ||
                    !capacityInput
                ) {

                    alert("Form fields are missing.");

                    return;

                }


                /* GET VALUES */

                const propertyName =
                    nameInput.value.trim();

                const propertyLocation =
                    locationInput.value.trim();

                const propertyRoomType =
                    roomTypeInput.value;

                const propertyRent =
                    Number(rentInput.value);

                const propertyRooms =
                    Number(roomsInput.value);

                const propertyCapacity =
                    Number(capacityInput.value);


                /* VALIDATION */

                if (
                    propertyName === "" ||
                    propertyLocation === "" ||
                    propertyRoomType === "" ||
                    propertyRent <= 0 ||
                    propertyRooms <= 0 ||
                    propertyCapacity <= 0
                ) {

                    alert(
                        "Please enter valid details in all required fields."
                    );

                    return;

                }


                /* CREATE CARD */

                const newCard =
                    document.createElement("article");

                newCard.className =
                    "owner-property-card";

                newCard.setAttribute(
                    "data-status",
                    "active"
                );

                newCard.setAttribute(
                    "data-location",
                    propertyLocation
                );


                /* IMAGE */

                const imageWrapper =
                    document.createElement("div");

                imageWrapper.className =
                    "property-image";


                const image =
                    document.createElement("img");

                image.src =
                    "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80";

                image.alt =
                    propertyName;


                const status =
                    document.createElement("span");

                status.className =
                    "property-status active";

                status.textContent =
                    "Active";


                imageWrapper.appendChild(image);

                imageWrapper.appendChild(status);


                /* INFORMATION */

                const info =
                    document.createElement("div");

                info.className =
                    "owner-property-info";


                const title =
                    document.createElement("h3");

                title.textContent =
                    propertyName;


                const location =
                    document.createElement("p");

                location.className =
                    "property-location";

                location.innerHTML =
                    '<i class="fa-solid fa-location-dot"></i> ' +
                    propertyLocation;


                const details =
                    document.createElement("div");

                details.className =
                    "property-details";


                const rooms =
                    document.createElement("span");

                rooms.innerHTML =
                    '<i class="fa-solid fa-bed"></i> ' +
                    propertyRooms +
                    " Rooms";


                const capacity =
                    document.createElement("span");

                capacity.innerHTML =
                    '<i class="fa-solid fa-users"></i> ' +
                    propertyCapacity +
                    " Capacity";


                details.appendChild(rooms);

                details.appendChild(capacity);


                /* PRICE */

                const price =
                    document.createElement("div");

                price.className =
                    "property-price";

                price.textContent =
                    "₹" +
                    propertyRent.toLocaleString("en-IN");


                const priceSmall =
                    document.createElement("small");

                priceSmall.textContent =
                    "/month";

                price.appendChild(priceSmall);


                /* FOOTER */

                const footer =
                    document.createElement("div");

                footer.className =
                    "property-footer";


                const occupancy =
                    document.createElement("span");

                occupancy.className =
                    "occupancy";

                occupancy.innerHTML =
                    '<i class="fa-solid fa-user-check"></i> 0 / ' +
                    propertyCapacity +
                    " Occupied";


                footer.appendChild(occupancy);


                /* ACTIONS */

                const actions =
                    document.createElement("div");

                actions.className =
                    "property-actions";


                const viewButton =
                    document.createElement("button");

                viewButton.type =
                    "button";

                viewButton.className =
                    "view-btn";

                viewButton.setAttribute(
                    "data-property",
                    propertyName
                );

                viewButton.innerHTML =
                    '<i class="fa-solid fa-eye"></i> View';


                const editButton =
                    document.createElement("button");

                editButton.type =
                    "button";

                editButton.className =
                    "edit-btn";

                editButton.setAttribute(
                    "data-property",
                    propertyName
                );

                editButton.innerHTML =
                    '<i class="fa-solid fa-pen"></i> Edit';


                const manageButton =
                    document.createElement("button");

                manageButton.type =
                    "button";

                manageButton.className =
                    "manage-btn";

                manageButton.setAttribute(
                    "data-property",
                    propertyName
                );

                manageButton.textContent =
                    "Manage";


                actions.appendChild(viewButton);

                actions.appendChild(editButton);

                actions.appendChild(manageButton);


                /* BUILD CARD */

                info.appendChild(title);

                info.appendChild(location);

                info.appendChild(details);

                info.appendChild(price);

                info.appendChild(footer);

                info.appendChild(actions);

                newCard.appendChild(imageWrapper);

                newCard.appendChild(info);


                /* ADD CARD */

                if (propertyList) {

                    propertyList.appendChild(newCard);

                }


                /* ADD BUTTON EVENTS */

                addPropertyButtonEvents(newCard);


                /* UPDATE */

                updateStatistics();

                propertyForm.reset();

                closeModal();

                filterProperties();


                alert(
                    "Property added successfully!"
                );

            }
        );

    }


    /* ==========================================
       PROPERTY BUTTON EVENTS
    ========================================== */

    function addPropertyButtonEvents(card) {

        if (!card) {
            return;
        }


        const viewButton =
            card.querySelector(".view-btn");

        const editButton =
            card.querySelector(".edit-btn");

        const manageButton =
            card.querySelector(".manage-btn");


        /* VIEW */

        if (viewButton) {

            viewButton.addEventListener(
                "click",
                function () {

                    const name =
                        viewButton.getAttribute(
                            "data-property"
                        ) || "Property";


                    alert(
                        "PROPERTY DETAILS\n\n" +
                        "Property: " +
                        name +
                        "\n\n" +
                        "Frontend-only demo."
                    );

                }
            );

        }


        /* EDIT */

        if (editButton) {

            editButton.addEventListener(
                "click",
                function () {

                    const name =
                        editButton.getAttribute(
                            "data-property"
                        ) || "Property";


                    alert(
                        "EDIT PROPERTY\n\n" +
                        "Property: " +
                        name +
                        "\n\n" +
                        "Frontend-only demo."
                    );

                }
            );

        }


        /* MANAGE */

        if (manageButton) {

            manageButton.addEventListener(
                "click",
                function () {

                    const name =
                        manageButton.getAttribute(
                            "data-property"
                        ) || "Property";


                    alert(
                        "MANAGE PROPERTY\n\n" +
                        "Property: " +
                        name +
                        "\n\n" +
                        "Frontend-only demo."
                    );

                }
            );

        }

    }


    /* ==========================================
       INITIALIZE BUTTONS
    ========================================== */

    getPropertyCards().forEach(
        function (card) {

            addPropertyButtonEvents(card);

        }
    );


    /* ==========================================
       INITIALIZE PAGE
    ========================================== */

    updateStatistics();

    filterProperties();


    console.log(
        "CoLive Owner Properties page loaded successfully."
    );

});