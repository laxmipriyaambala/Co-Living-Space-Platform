/* ==========================================
   HOMEPAGE  —  script.js
   Co-Living Space Platform  |  Frontend Only
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* --------------------------------------------------
       AUTH NAVBAR STATE
    -------------------------------------------------- */
    if (window.CoLiveDB && typeof CoLiveDB.updateNavbarAuth === "function") {
        CoLiveDB.updateNavbarAuth();
    }


    /* --------------------------------------------------
       MOBILE NAV TOGGLE
    -------------------------------------------------- */
    var menuToggle = document.getElementById("menuToggle");
    var navLinks   = document.querySelector(".nav-links");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            navLinks.classList.toggle("show");
        });

        navLinks.querySelectorAll("a").forEach(function (a) {
            a.addEventListener("click", function () {
                navLinks.classList.remove("show");
            });
        });
    }


    /* --------------------------------------------------
       HERO SEARCH FORM
       Redirects to properties.html with query params
    -------------------------------------------------- */
    var searchForm     = document.querySelector(".search-form");
    var locationInput  = document.querySelector(".search-form [name='location'], .search-form #searchLocation, .search-form select:nth-child(1), .search-form input[placeholder*='location' i], .search-form input[placeholder*='city' i]");
    var budgetSelect   = document.querySelector(".search-form [name='budget'],   .search-form #searchBudget,   .search-form select:nth-child(2)");
    var roomTypeSelect = document.querySelector(".search-form [name='roomType'], .search-form #searchRoomType, .search-form select:nth-child(3)");

    if (searchForm) {
        searchForm.addEventListener("submit", function (e) {
            e.preventDefault();

            var loc  = (locationInput  ? locationInput.value.trim()  : "") || "";
            var bud  = (budgetSelect   ? budgetSelect.value           : "") || "";
            var type = (roomTypeSelect ? roomTypeSelect.value         : "") || "";

            var params = new URLSearchParams();
            if (loc)  params.set("location", loc);
            if (bud)  params.set("budget",   bud);
            if (type) params.set("roomType", type);

            window.location.href = "properties.html" +
                (params.toString() ? "?" + params.toString() : "");
        });

        /* also handle plain search button clicks (no form submit) */
        var searchBtn = searchForm.querySelector(".search-btn, [type='submit'], button");
        if (searchBtn && searchBtn.type !== "submit") {
            searchBtn.addEventListener("click", function () {
                searchForm.dispatchEvent(new Event("submit"));
            });
        }
    }


    /* --------------------------------------------------
       SMOOTH SCROLL — anchor links
    -------------------------------------------------- */
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener("click", function (e) {
            var target = document.querySelector(this.getAttribute("href"));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: "smooth" });
            }
        });
    });


    /* --------------------------------------------------
       FEATURED PROPERTIES — read from CoLiveDB if present
    -------------------------------------------------- */
    var featuredGrid = document.querySelector(".properties-grid, .featured-properties .grid");
    if (featuredGrid && window.CoLiveDB) {
        var props = CoLiveDB.getProperties().slice(0, 6);
        if (props.length > 0 && featuredGrid.children.length === 0) {
            props.forEach(function (prop) {
                var card = document.createElement("div");
                card.className = "property-card";
                card.innerHTML =
                    '<img src="' + (prop.image || "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600") + '" alt="' + prop.name + '">' +
                    '<div class="property-info">' +
                    '<h3>' + prop.name + '</h3>' +
                    '<p><i class="fa-solid fa-location-dot"></i> ' + prop.location + '</p>' +
                    '<p class="price">₹' + prop.price + '/month</p>' +
                    '<a href="property-details.html?id=' + prop.id + '" class="btn-primary">View Details</a>' +
                    '</div>';
                featuredGrid.appendChild(card);
            });
        }
    }

    console.log("Homepage loaded.");
});
