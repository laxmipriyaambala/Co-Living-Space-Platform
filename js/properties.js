/* ==========================================
   PROPERTIES PAGE  —  properties.js
   Co-Living Space Platform  |  Frontend Only
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* auth navbar */
    if (window.CoLiveDB && typeof CoLiveDB.updateNavbarAuth === "function") {
        CoLiveDB.updateNavbarAuth();
    }

    /* ---- filter elements ---- */
    var locationFilter = document.querySelector(".filter-group:nth-child(1) select");
    var budgetFilter   = document.querySelector(".filter-group:nth-child(2) select");
    var roomTypeFilter = document.querySelector(".filter-group:nth-child(3) select");
    var applyButton    = document.querySelector(".apply-btn");
    var propertiesGrid = document.querySelector(".properties-grid, .property-listing, #propertiesContainer, main .grid");

    /* ---- read URL params ---- */
    var params       = new URLSearchParams(window.location.search);
    var urlLocation  = params.get("location")  || "";
    var urlBudget    = params.get("budget")    || "";
    var urlRoomType  = params.get("roomType")  || "";

    /* pre-fill filters from URL */
    if (locationFilter && urlLocation) {
        Array.from(locationFilter.options).forEach(function (o) {
            if (o.value.toLowerCase() === urlLocation.toLowerCase() ||
                o.text.toLowerCase().includes(urlLocation.toLowerCase())) {
                o.selected = true;
            }
        });
    }
    if (budgetFilter && urlBudget) {
        Array.from(budgetFilter.options).forEach(function (o) {
            if (o.value === urlBudget) o.selected = true;
        });
    }
    if (roomTypeFilter && urlRoomType) {
        Array.from(roomTypeFilter.options).forEach(function (o) {
            if (o.value.toLowerCase() === urlRoomType.toLowerCase() ||
                o.text.toLowerCase().includes(urlRoomType.toLowerCase())) {
                o.selected = true;
            }
        });
    }


    /* ---- render properties ---- */
    function renderProperties(list) {
        if (!propertiesGrid) return;

        propertiesGrid.innerHTML = "";

        if (list.length === 0) {
            propertiesGrid.innerHTML =
                '<p style="text-align:center;padding:40px;color:#888;">No properties found matching your criteria.</p>';
            return;
        }

        list.forEach(function (prop) {
            var budgetNum = parseInt(prop.price, 10) || 0;
            var card = document.createElement("div");
            card.className = "property-card";
            card.setAttribute("data-location", (prop.location || "").toLowerCase());
            card.setAttribute("data-price",    budgetNum);
            card.setAttribute("data-type",     (prop.type || prop.roomType || "").toLowerCase());
            card.setAttribute("data-id",       prop.id || "");

            card.innerHTML =
                '<div class="property-img">' +
                    '<img src="' + (prop.image || "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=600") + '" alt="' + (prop.name || "Property") + '" loading="lazy">' +
                    '<span class="property-badge ' + (prop.status === "available" ? "available" : "occupied") + '">' +
                        (prop.status === "available" ? "Available" : "Occupied") +
                    '</span>' +
                '</div>' +
                '<div class="property-info">' +
                    '<h3>' + (prop.name || "Property") + '</h3>' +
                    '<p class="location"><i class="fa-solid fa-location-dot"></i> ' + (prop.location || "") + '</p>' +
                    '<p class="property-type"><i class="fa-solid fa-bed"></i> ' + (prop.type || prop.roomType || "Room") + '</p>' +
                    '<div class="property-amenities">' +
                        (prop.amenities ? prop.amenities.slice(0, 3).map(function (a) {
                            return '<span class="amenity-tag">' + a + '</span>';
                        }).join("") : "") +
                    '</div>' +
                    '<div class="property-footer">' +
                        '<span class="price">₹' + (prop.price || "N/A") + '<small>/month</small></span>' +
                        '<a href="property-details.html?id=' + (prop.id || "") + '" class="btn-view">View Details</a>' +
                    '</div>' +
                '</div>';

            propertiesGrid.appendChild(card);
        });
    }


    /* ---- filter logic ---- */
    function applyFilters() {
        if (!window.CoLiveDB) return;

        var loc  = locationFilter  ? locationFilter.value.toLowerCase().trim()  : "";
        var bud  = budgetFilter    ? budgetFilter.value                          : "";
        var type = roomTypeFilter  ? roomTypeFilter.value.toLowerCase().trim()  : "";

        var all = CoLiveDB.getProperties();

        var filtered = all.filter(function (prop) {
            var matchLoc  = !loc  || (prop.location || "").toLowerCase().includes(loc);
            var matchType = !type || (prop.type || prop.roomType || "").toLowerCase().includes(type);

            var matchBud = true;
            if (bud) {
                var price = parseInt(prop.price, 10) || 0;
                if      (bud === "under-5000")  matchBud = price < 5000;
                else if (bud === "5000-10000")  matchBud = price >= 5000  && price <= 10000;
                else if (bud === "10000-15000") matchBud = price >= 10000 && price <= 15000;
                else if (bud === "15000-20000") matchBud = price >= 15000 && price <= 20000;
                else if (bud === "above-20000") matchBud = price > 20000;
                else if (bud === "under-10000") matchBud = price < 10000;
                else if (bud === "under-15000") matchBud = price < 15000;
                else if (bud === "under-20000") matchBud = price < 20000;
            }

            return matchLoc && matchBud && matchType;
        });

        renderProperties(filtered);
    }


    /* ---- initial render ---- */
    if (window.CoLiveDB) {
        renderProperties(CoLiveDB.getProperties());
        /* apply URL filters after initial render */
        if (urlLocation || urlBudget || urlRoomType) {
            applyFilters();
        }
    }


    /* ---- apply button ---- */
    if (applyButton) {
        applyButton.addEventListener("click", applyFilters);
    }


    /* ---- mobile nav toggle ---- */
    var menuToggle = document.getElementById("menuToggle");
    var navLinks   = document.querySelector(".nav-links");
    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            navLinks.classList.toggle("show");
        });
    }

    console.log("Properties page loaded.");
});
