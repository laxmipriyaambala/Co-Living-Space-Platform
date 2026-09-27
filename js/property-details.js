/* ==========================================
   PROPERTY DETAILS  —  property-details.js
   Co-Living Space Platform  |  Frontend Only
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* auth navbar */
    if (window.CoLiveDB && typeof CoLiveDB.updateNavbarAuth === "function") {
        CoLiveDB.updateNavbarAuth();
    }

    /* ---- load property from URL param ---- */
    var params = new URLSearchParams(window.location.search);
    var propId = params.get("id")   || "";
    var propName = params.get("name") || "";

    var property = null;

    if (window.CoLiveDB) {
        if (propId)   property = CoLiveDB.getPropertyById(propId);
        if (!property && propName) {
            property = CoLiveDB.getProperties().filter(function (p) {
                return p.name.toLowerCase() === propName.toLowerCase();
            })[0] || null;
        }
        if (!property) property = CoLiveDB.getProperties()[0] || null;
    }

    /* ---- populate page with property data ---- */
    if (property) {
        /* title */
        var titleEl = document.querySelector(".property-title h1, .property-details h1, h1.property-name");
        if (titleEl) titleEl.textContent = property.name;
        document.title = property.name + " | CoLiving Space Platform";

        /* location */
        var locEl = document.querySelector(".property-location, .location-text");
        if (locEl) locEl.innerHTML = '<i class="fa-solid fa-location-dot"></i> ' + property.location;

        /* price */
        var priceEl = document.querySelector(".property-price, .price-value");
        if (priceEl) priceEl.textContent = "₹" + property.price + "/month";

        /* type */
        var typeEl = document.querySelector(".property-type-badge, .room-type");
        if (typeEl) typeEl.textContent = property.type || property.roomType || "Room";

        /* image */
        var imgEl = document.querySelector(".property-main-img img, .property-hero img, .property-gallery img");
        if (imgEl && property.image) imgEl.src = property.image;

        /* description */
        var descEl = document.querySelector(".property-description p, .desc-text");
        if (descEl && property.description) descEl.textContent = property.description;

        /* amenities */
        var amenEl = document.querySelector(".amenities-list, .property-amenities");
        if (amenEl && property.amenities) {
            amenEl.innerHTML = property.amenities.map(function (a) {
                return '<span class="amenity-item"><i class="fa-solid fa-check"></i> ' + a + '</span>';
            }).join("");
        }

        /* owner */
        var ownerEl = document.querySelector(".owner-name");
        if (ownerEl && property.owner) ownerEl.textContent = property.owner;
    }


    /* ---- FAVORITE BUTTON ---- */
    var favoriteBtn = document.getElementById("favoriteBtn");

    if (favoriteBtn) {
        /* reflect current state */
        if (window.CoLiveDB && property) {
            var favs = CoLiveDB.getFavorites ? CoLiveDB.getFavorites() : [];
            var isFav = favs.includes(property.id);
            var icon = favoriteBtn.querySelector("i");
            if (isFav && icon) {
                icon.classList.replace("fa-regular", "fa-solid");
                favoriteBtn.classList.add("favorite-active");
            }
        }

        favoriteBtn.addEventListener("click", function () {
            var icon = favoriteBtn.querySelector("i");

            if (window.CoLiveDB && property && typeof CoLiveDB.toggleFavorite === "function") {
                var nowFav = CoLiveDB.toggleFavorite(property.id);
                if (nowFav) {
                    if (icon) { icon.classList.replace("fa-regular", "fa-solid"); }
                    favoriteBtn.classList.add("favorite-active");
                    alert("Property added to your favorites!");
                } else {
                    if (icon) { icon.classList.replace("fa-solid", "fa-regular"); }
                    favoriteBtn.classList.remove("favorite-active");
                    alert("Property removed from your favorites!");
                }
            } else {
                /* fallback */
                if (icon && icon.classList.contains("fa-regular")) {
                    icon.classList.replace("fa-regular", "fa-solid");
                    favoriteBtn.classList.add("favorite-active");
                    alert("Property added to your favorites!");
                } else {
                    if (icon) icon.classList.replace("fa-solid", "fa-regular");
                    favoriteBtn.classList.remove("favorite-active");
                    alert("Property removed from your favorites!");
                }
            }
        });
    }


    /* ---- BOOKING BUTTON ---- */
    var bookingBtn = document.getElementById("bookingBtn");

    if (bookingBtn) {
        bookingBtn.addEventListener("click", function () {
            var propTitle = (property && property.name) ? property.name : "this property";
            var userChoice = confirm("Would you like to send a booking request for " + propTitle + "?");

            if (!userChoice) return;

            if (window.CoLiveDB && typeof CoLiveDB.addBooking === "function") {
                var currentUser = CoLiveDB.getCurrentUser();
                CoLiveDB.addBooking({
                    propertyId:   property ? property.id   : "unknown",
                    propertyName: property ? property.name : propTitle,
                    userId:       currentUser ? currentUser.id    : "guest",
                    userName:     currentUser ? currentUser.name  : "Guest",
                    status:       "pending",
                    date:         new Date().toLocaleDateString("en-IN", { year: "numeric", month: "short", day: "numeric" })
                });
                alert("Booking request submitted successfully!\nWe will contact you shortly.");
            } else {
                alert("Booking request submitted successfully!\n(Demo mode — no backend connected)");
            }
        });
    }


    /* ---- CONTACT OWNER BUTTON ---- */
    var contactOwnerBtn = document.getElementById("contactOwnerBtn");

    if (contactOwnerBtn) {
        contactOwnerBtn.addEventListener("click", function () {
            var owner = (property && property.owner) ? property.owner : "the property owner";
            alert("Contact request sent to " + owner + ".\nThey will reach out to you via the registered email.");
        });
    }


    /* ---- MOBILE NAV ---- */
    var menuToggle = document.getElementById("menuToggle");
    var navLinks   = document.querySelector(".nav-links");
    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            navLinks.classList.toggle("show");
        });
    }

    console.log("Property Details page loaded.", property ? property.name : "(no property)");
});
