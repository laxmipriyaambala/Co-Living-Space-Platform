/* =========================================================
   ROOMMATE DETAILS JAVASCRIPT
   Dynamic profile population, connection modal, bookmarking
========================================================= */

document.addEventListener("DOMContentLoaded", function () {
    "use strict";

    // 1. Parse URL Parameters
    const urlParams = new URLSearchParams(window.location.search);
    const targetName = urlParams.get("name") || urlParams.get("id");

    // 2. Fetch Roommates from CoLiveDB
    const roommates = window.CoLiveDB ? window.CoLiveDB.getRoommates() : [];
    let currentRoommate = null;

    if (targetName) {
        currentRoommate = roommates.find(r => 
            r.name.toLowerCase().trim() === targetName.toLowerCase().trim() ||
            String(r.id) === String(targetName)
        );
    }

    // Default fallback to first roommate if not found
    if (!currentRoommate && roommates.length > 0) {
        currentRoommate = roommates[0];
    }

    if (currentRoommate) {
        populateRoommateData(currentRoommate);
    }

    function populateRoommateData(r) {
        // Basic Info
        const nameEl = document.getElementById("roommateName");
        const modalTargetEl = document.getElementById("modalTargetName");
        if (nameEl) nameEl.textContent = r.name;
        if (modalTargetEl) modalTargetEl.textContent = r.name;
        document.title = `${r.name} - Roommate Profile | CoLive`;

        const avatarEl = document.getElementById("roommateAvatar");
        if (avatarEl && r.image) avatarEl.src = r.image;

        const matchScoreEl = document.getElementById("matchScoreVal");
        if (matchScoreEl) matchScoreEl.textContent = (r.match || 90) + "%";

        const occEl = document.getElementById("roommateOccupation");
        if (occEl) occEl.innerHTML = `<i class="fa-solid fa-briefcase"></i> ${r.occupation || "Professional"}`;

        const locEl = document.getElementById("roommateLocation");
        if (locEl) locEl.innerHTML = `<i class="fa-solid fa-location-dot"></i> ${r.locationDisplay || r.location || "City"}`;

        const ageGenderEl = document.getElementById("roommateAgeGender");
        if (ageGenderEl) ageGenderEl.textContent = `${r.age || 24} yrs, ${r.gender || "Any"}`;

        const budgetEl = document.getElementById("roommateBudget");
        if (budgetEl) budgetEl.textContent = r.budgetDisplay || `₹${r.budget} / mo`;

        const roomPrefEl = document.getElementById("roommateRoomPref");
        if (roomPrefEl) roomPrefEl.textContent = r.roomDisplay || (r.room === "shared" ? "Shared Room" : "Private Room");

        const bioEl = document.getElementById("roommateBio");
        if (bioEl && r.bio) bioEl.textContent = r.bio;

        const lookingForEl = document.getElementById("lookingForText");
        if (lookingForEl && r.lookingFor) lookingForEl.textContent = r.lookingFor;

        // Habits
        if (r.habits) {
            const sleepEl = document.getElementById("habitSleep");
            if (sleepEl && r.habits.sleep) sleepEl.textContent = r.habits.sleep;

            const cleanEl = document.getElementById("habitCleanliness");
            if (cleanEl && r.habits.cleanliness) cleanEl.textContent = r.habits.cleanliness;

            const dietEl = document.getElementById("habitDiet");
            if (dietEl && r.habits.diet) dietEl.textContent = r.habits.diet;

            const smokeEl = document.getElementById("habitSmoking");
            if (smokeEl && r.habits.smoking) smokeEl.textContent = r.habits.smoking;

            const drinkEl = document.getElementById("habitDrinking");
            if (drinkEl && r.habits.drinking) drinkEl.textContent = r.habits.drinking;

            const petsEl = document.getElementById("habitPets");
            if (petsEl && r.habits.pets) petsEl.textContent = r.habits.pets;
        }

        // Interests
        const interestsContainer = document.getElementById("interestsContainer");
        if (interestsContainer && Array.isArray(r.interests)) {
            interestsContainer.innerHTML = r.interests.map(i => `
                <span class="interest-pill"><i class="fa-solid fa-check"></i> ${i}</span>
            `).join("");
        }

        // Bookmark check
        updateFavoriteButtonState(r);
    }

    // Bookmark / Favorite Toggle
    const favoriteBtn = document.getElementById("favoriteRoommateBtn");
    if (favoriteBtn && currentRoommate) {
        favoriteBtn.addEventListener("click", function () {
            if (!window.CoLiveDB) return;
            const isAdded = window.CoLiveDB.toggleFavorite({
                id: currentRoommate.id,
                name: currentRoommate.name,
                type: "roommate"
            });
            updateFavoriteButtonState(currentRoommate);
            alert(isAdded ? `Saved ${currentRoommate.name} to your favorites!` : `Removed ${currentRoommate.name} from favorites.`);
        });
    }

    function updateFavoriteButtonState(r) {
        if (!favoriteBtn || !window.CoLiveDB) return;
        const isFav = window.CoLiveDB.isFavorite(r.id, "roommate");
        if (isFav) {
            favoriteBtn.classList.add("active");
            favoriteBtn.innerHTML = `<i class="fa-solid fa-bookmark"></i> Saved to Favorites`;
        } else {
            favoriteBtn.classList.remove("active");
            favoriteBtn.innerHTML = `<i class="fa-regular fa-bookmark"></i> Save to Favorites`;
        }
    }

    // Modal Interaction
    const openModalBtn = document.getElementById("openConnectModalBtn");
    const closeModalBtn = document.getElementById("closeConnectModalBtn");
    const connectModal = document.getElementById("connectModal");
    const connectForm = document.getElementById("connectForm");

    if (openModalBtn && connectModal) {
        openModalBtn.addEventListener("click", function () {
            // Auto fill current user info if logged in
            if (window.CoLiveDB) {
                const cur = window.CoLiveDB.getCurrentUser();
                if (cur) {
                    const nameInput = document.getElementById("connSenderName");
                    const contactInput = document.getElementById("connSenderContact");
                    if (nameInput) nameInput.value = cur.name;
                    if (contactInput) contactInput.value = cur.email || cur.phone;
                }
            }
            connectModal.classList.add("show");
        });
    }

    if (closeModalBtn && connectModal) {
        closeModalBtn.addEventListener("click", function () {
            connectModal.classList.remove("show");
        });
    }

    if (connectModal) {
        window.addEventListener("click", function (e) {
            if (e.target === connectModal) {
                connectModal.classList.remove("show");
            }
        });
    }

    if (connectForm) {
        connectForm.addEventListener("submit", function (e) {
            e.preventDefault();
            const senderName = document.getElementById("connSenderName").value.trim();
            const senderContact = document.getElementById("connSenderContact").value.trim();
            const message = document.getElementById("connMessage").value.trim();

            if (!senderName || !senderContact || !message) {
                alert("Please fill in all fields.");
                return;
            }

            if (window.CoLiveDB) {
                window.CoLiveDB.addConnection({
                    roommateId: currentRoommate ? currentRoommate.id : 1,
                    roommateName: currentRoommate ? currentRoommate.name : "Roommate",
                    senderName: senderName,
                    senderContact: senderContact,
                    message: message
                });
            }

            alert(`🎉 Success! Your connection request has been sent to ${currentRoommate ? currentRoommate.name : "the roommate"}.\n\nThey will receive your notification and contact you directly!`);
            connectModal.classList.remove("show");
            connectForm.reset();
        });
    }

});
