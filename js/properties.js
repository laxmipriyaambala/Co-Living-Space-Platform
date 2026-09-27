/* ==========================================
   PROPERTIES PAGE  —  properties.js
   Co-Living Space Platform  |  Frontend Only
   Targets:
     #filterLocation   — city select
     #filterBudget     — budget select
     #filterRoomType   — room type select
     #applyFiltersBtn  — apply button
     #resetFiltersBtn  — reset button
     #propertyGrid     — cards container
     #resultsCount     — count label
   Data schema (from CoLiveDB / data.js):
     prop.title, prop.city, prop.type,
     prop.price (number), prop.image,
     prop.rating, prop.id
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* --------------------------------------------------
       AUTH NAVBAR
    -------------------------------------------------- */
    if (window.CoLiveDB && typeof CoLiveDB.updateNavbarAuth === "function") {
        CoLiveDB.updateNavbarAuth();
    }


    /* --------------------------------------------------
       DOM REFERENCES  (match exact IDs in properties.html)
    -------------------------------------------------- */
    var filterLocation  = document.getElementById("filterLocation");
    var filterBudget    = document.getElementById("filterBudget");
    var filterRoomType  = document.getElementById("filterRoomType");
    var applyBtn        = document.getElementById("applyFiltersBtn");
    var resetBtn        = document.getElementById("resetFiltersBtn");
    var propertyGrid    = document.getElementById("propertyGrid");
    var resultsCount    = document.getElementById("resultsCount");


    /* --------------------------------------------------
       READ URL PARAMS  (?location=Hyderabad&budget=under-8000&roomType=Shared+Room)
    -------------------------------------------------- */
    var urlParams   = new URLSearchParams(window.location.search);
    var paramLoc    = (urlParams.get("location")  || "").trim();
    var paramBudget = (urlParams.get("budget")    || "").trim();
    var paramType   = (urlParams.get("roomType")  || "").trim();

    /* Pre-fill dropdowns from URL */
    if (filterLocation && paramLoc) {
        /* Try exact match first, then partial */
        var matched = false;
        Array.from(filterLocation.options).forEach(function (opt) {
            if (opt.value.toLowerCase() === paramLoc.toLowerCase()) {
                opt.selected = true;
                matched = true;
            }
        });
        /* partial match fallback */
        if (!matched) {
            Array.from(filterLocation.options).forEach(function (opt) {
                if (
                    opt.value &&
                    paramLoc.toLowerCase().includes(opt.value.toLowerCase())
                ) {
                    opt.selected = true;
                }
            });
        }
    }

    if (filterBudget && paramBudget) {
        Array.from(filterBudget.options).forEach(function (opt) {
            if (opt.value === paramBudget) opt.selected = true;
        });
    }

    if (filterRoomType && paramType) {
        Array.from(filterRoomType.options).forEach(function (opt) {
            if (opt.value.toLowerCase() === paramType.toLowerCase()) {
                opt.selected = true;
            }
        });
    }


    /* --------------------------------------------------
       RENDER CARDS
    -------------------------------------------------- */
    function renderCards(list) {
        if (!propertyGrid) return;

        propertyGrid.innerHTML = "";

        if (resultsCount) {
            resultsCount.textContent = list.length + " propert" +
                (list.length === 1 ? "y" : "ies") + " found";
        }

        if (list.length === 0) {
            propertyGrid.innerHTML =
                '<div style="grid-column:1/-1;text-align:center;padding:60px 20px;color:#888;">' +
                '<i class="fa-solid fa-house-circle-exclamation" style="font-size:48px;margin-bottom:16px;display:block;"></i>' +
                '<p style="font-size:16px;">No properties match your filters.</p>' +
                '<p style="font-size:13px;margin-top:8px;">Try adjusting the Location, Budget or Room Type.</p>' +
                '</div>';
            return;
        }

        list.forEach(function (prop) {
            var card = document.createElement("div");
            card.className = "property-card";

            /* Rating stars */
            var stars = "";
            var r = Math.round(prop.rating || 0);
            for (var s = 1; s <= 5; s++) {
                stars += s <= r
                    ? '<i class="fa-solid fa-star" style="color:#f5a623;"></i>'
                    : '<i class="fa-regular fa-star" style="color:#ddd;"></i>';
            }

            card.innerHTML =
                '<img src="' + (prop.image || "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600") +
                '" alt="' + (prop.title || "Property") + '" loading="lazy" ' +
                'onerror="this.src=\'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600\'">' +

                '<div class="property-info">' +

                    '<h3>' + (prop.title || "Property") + '</h3>' +

                    '<p>' +
                        '<i class="fa-solid fa-location-dot"></i> ' +
                        (prop.location || prop.city || "") +
                    '</p>' +

                    '<p>' +
                        '<i class="fa-solid fa-bed"></i> ' +
                        (prop.type || prop.roomType || "Room") +
                    '</p>' +

                    '<p class="price">₹' +
                        Number(prop.price).toLocaleString("en-IN") +
                        ' / Month' +
                    '</p>' +

                    '<div class="property-footer">' +

                        '<span>' + stars + ' ' + (prop.rating || "") + '</span>' +

                        '<a href="property-details.html?id=' + prop.id + '" class="view-btn">' +
                            'View Details' +
                        '</a>' +

                    '</div>' +

                '</div>';

            propertyGrid.appendChild(card);
        });
    }


    /* --------------------------------------------------
       FILTER LOGIC
    -------------------------------------------------- */
    function getFilteredList() {
        if (!window.CoLiveDB) return [];

        var all = CoLiveDB.getProperties();

        /* Read current dropdown values */
        var selLoc  = filterLocation  ? filterLocation.value.trim()  : "";
        var selBud  = filterBudget    ? filterBudget.value.trim()    : "";
        var selType = filterRoomType  ? filterRoomType.value.trim()  : "";

        return all.filter(function (prop) {

            /* --- Location match (check city AND location string) --- */
            var matchLoc = true;
            if (selLoc) {
                var city = (prop.city     || "").toLowerCase();
                var loc  = (prop.location || "").toLowerCase();
                var sel  = selLoc.toLowerCase();
                matchLoc = city.includes(sel) || loc.includes(sel);
            }

            /* --- Budget match --- */
            var matchBud = true;
            if (selBud) {
                var price = Number(prop.price) || 0;
                if      (selBud === "under-8000")   matchBud = price < 8000;
                else if (selBud === "8000-12000")   matchBud = price >= 8000  && price <= 12000;
                else if (selBud === "above-12000")  matchBud = price > 12000;
            }

            /* --- Room Type match --- */
            var matchType = true;
            if (selType) {
                var propType = (prop.type || prop.roomType || "").toLowerCase();
                matchType = propType === selType.toLowerCase();
            }

            return matchLoc && matchBud && matchType;
        });
    }


    /* --------------------------------------------------
       APPLY BUTTON
    -------------------------------------------------- */
    if (applyBtn) {
        applyBtn.addEventListener("click", function () {
            renderCards(getFilteredList());
        });
    }


    /* --------------------------------------------------
       RESET BUTTON
    -------------------------------------------------- */
    if (resetBtn) {
        resetBtn.addEventListener("click", function () {
            if (filterLocation)  filterLocation.value  = "";
            if (filterBudget)    filterBudget.value    = "";
            if (filterRoomType)  filterRoomType.value  = "";
            /* Clear URL params */
            history.replaceState(null, "", window.location.pathname);
            renderCards(window.CoLiveDB ? CoLiveDB.getProperties() : []);
        });
    }

    /* --------------------------------------------------
       LIVE FILTER on dropdown change (instant feedback)
    -------------------------------------------------- */
    [filterLocation, filterBudget, filterRoomType].forEach(function (sel) {
        if (sel) {
            sel.addEventListener("change", function () {
                renderCards(getFilteredList());
            });
        }
    });


    /* --------------------------------------------------
       INITIAL RENDER
    -------------------------------------------------- */
    if (window.CoLiveDB) {
        /* If URL has params, apply filters immediately; otherwise show all */
        if (paramLoc || paramBudget || paramType) {
            renderCards(getFilteredList());
        } else {
            renderCards(CoLiveDB.getProperties());
        }
    } else {
        if (propertyGrid) {
            propertyGrid.innerHTML =
                '<p style="text-align:center;padding:40px;color:#c00;">' +
                'Error: data.js failed to load. Please refresh the page.' +
                '</p>';
        }
    }


    /* --------------------------------------------------
       MOBILE NAV TOGGLE
    -------------------------------------------------- */
    var menuToggle = document.getElementById("menuToggle");
    var navLinks   = document.querySelector(".nav-links, .nav-menu");
    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            navLinks.classList.toggle("show");
        });
    }

    console.log("Properties page loaded. CoLiveDB available:", !!window.CoLiveDB);
});
