```javascript
/* ==========================================
   PROPERTIES PAGE JAVASCRIPT
   FRONTEND ONLY
========================================== */


/* ==========================================
   SELECT FILTER ELEMENTS
========================================== */

// Location filter
const locationFilter = document.querySelector(
    ".filter-group:nth-child(1) select"
);


// Budget filter
const budgetFilter = document.querySelector(
    ".filter-group:nth-child(2) select"
);


// Room type filter
const roomTypeFilter = document.querySelector(
    ".filter-group:nth-child(3) select"
);


// Apply button
const applyButton = document.querySelector(
    ".apply-btn"
);


// Property cards
const propertyCards = document.querySelectorAll(
    ".property-card"
);



/* ==========================================
   APPLY FILTERS
========================================== */

if (
    applyButton &&
    locationFilter &&
    budgetFilter &&
    roomTypeFilter
) {

    applyButton.addEventListener(
        "click",
        function () {


            // Get selected filter values

            const selectedLocation =
                locationFilter.value;

            const selectedBudget =
                budgetFilter.value;

            const selectedRoomType =
                roomTypeFilter.value;



            // Track visible properties

            let visibleProperties = 0;



            /* ==========================================
               CHECK EVERY PROPERTY CARD
            ========================================== */

            propertyCards.forEach(
                function (card) {


                    // Get complete card text

                    const propertyText =
                        card.innerText.toLowerCase();



                    // Default matches

                    let locationMatch = true;

                    let budgetMatch = true;

                    let roomTypeMatch = true;



                    /* ==========================================
                       LOCATION FILTER
                    ========================================== */

                    if (
                        selectedLocation !== "All Cities"
                    ) {

                        locationMatch =
                            propertyText.includes(
                                selectedLocation.toLowerCase()
                            );

                    }



                    /* ==========================================
                       ROOM TYPE FILTER
                    ========================================== */

                    if (
                        selectedRoomType !== "All"
                    ) {

                        roomTypeMatch =
                            propertyText.includes(
                                selectedRoomType.toLowerCase()
                            );

                    }



                    /* ==========================================
                       BUDGET FILTER
                    ========================================== */

                    if (
                        selectedBudget !== "Any Budget"
                    ) {


                        const priceElement =
                            card.querySelector(".price");



                        if (priceElement) {


                            const priceText =
                                priceElement.innerText;



                            // Remove ₹, commas and other characters

                            const price =
                                parseInt(
                                    priceText.replace(
                                        /[^\d]/g,
                                        ""
                                    )
                                );



                            /* ==================================
                               ₹5,000 - ₹8,000
                            ================================== */

                            if (
                                selectedBudget ===
                                "₹5,000 - ₹8,000"
                            ) {

                                budgetMatch =
                                    price >= 5000 &&
                                    price <= 8000;

                            }



                            /* ==================================
                               ₹8,000 - ₹12,000
                            ================================== */

                            else if (
                                selectedBudget ===
                                "₹8,000 - ₹12,000"
                            ) {

                                budgetMatch =
                                    price > 8000 &&
                                    price <= 12000;

                            }



                            /* ==================================
                               ₹12,000+
                            ================================== */

                            else if (
                                selectedBudget ===
                                "₹12,000+"
                            ) {

                                budgetMatch =
                                    price > 12000;

                            }

                        }

                    }



                    /* ==========================================
                       SHOW / HIDE PROPERTY
                    ========================================== */

                    if (
                        locationMatch &&
                        budgetMatch &&
                        roomTypeMatch
                    ) {

                        card.style.display = "";

                        visibleProperties++;

                    }

                    else {

                        card.style.display = "none";

                    }

                }
            );



            /* ==========================================
               CHECK FOR NO RESULTS
            ========================================== */

            if (
                visibleProperties === 0
            ) {

                alert(
                    "No properties found matching your selected filters."
                );

            }

        }
    );

}



/* ==========================================
   PROPERTY CARD HOVER
========================================== */

propertyCards.forEach(
    function (card) {

        card.addEventListener(
            "mouseenter",
            function () {

                card.style.cursor =
                    "pointer";

            }
        );

    }
);



/* ==========================================
   VIEW DETAILS BUTTONS
========================================== */

const viewButtons =
    document.querySelectorAll(
        ".view-btn"
    );


viewButtons.forEach(
    function (button) {

        button.addEventListener(
            "click",
            function (event) {

                /*
                    If the button is an <a> element,
                    allow normal navigation.
                */

                const propertyCard =
                    button.closest(
                        ".property-card"
                    );


                if (propertyCard) {

                    const propertyNameElement =
                        propertyCard.querySelector(
                            "h3"
                        );


                    if (
                        propertyNameElement
                    ) {

                        const propertyName =
                            propertyNameElement.innerText;

                        console.log(
                            "Viewing property:",
                            propertyName
                        );

                    }

                }

            }
        );

    }
);



/* ==========================================
   RESET FILTERS
========================================== */

function resetPropertyFilters() {


    if (locationFilter) {

        locationFilter.value =
            "All Cities";

    }


    if (budgetFilter) {

        budgetFilter.value =
            "Any Budget";

    }


    if (roomTypeFilter) {

        roomTypeFilter.value =
            "All";

    }



    // Show all properties

    propertyCards.forEach(
        function (card) {

            card.style.display = "";

        }
    );


    console.log(
        "Property filters reset."
    );

}



/* ==========================================
   OPTIONAL RESET BUTTON
========================================== */

const resetButton =
    document.querySelector(
        ".reset-btn"
    );


if (resetButton) {

    resetButton.addEventListener(
        "click",
        function () {

            resetPropertyFilters();

        }
    );

}



/* ==========================================
   PAGE LOAD
========================================== */

console.log(
    "CoLive Properties Page Loaded Successfully."
);
```
