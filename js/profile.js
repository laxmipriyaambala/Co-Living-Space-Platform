/* ==========================================
   PROFILE PAGE  —  profile.js
   Co-Living Space Platform  |  Frontend Only

   Fixes applied:
   1. Loads logged-in user data from CoLiveDB into every form field
   2. Save Personal persists changes to localStorage via CoLiveDB.updateUser()
   3. Save Preferences persists to localStorage
   4. Save Interests persists to localStorage
   5. Avatar supports FileReader to show a preview (no server needed)
   6. Change Password shows an inline form with validation
   7. Logout button wired up properly (navbar already handles global logout)
   8. Profile completion score recalculates on every save
   9. Sidebar navigation works correctly between sections
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================================
       AUTH NAVBAR  +  LOAD CURRENT USER
    ===================================================== */

    if (window.CoLiveDB && typeof CoLiveDB.updateNavbarAuth === "function") {
        CoLiveDB.updateNavbarAuth();
    }

    var currentUser = window.CoLiveDB ? CoLiveDB.getCurrentUser() : null;

    /* If not logged in, show a banner and use a guest placeholder */
    if (!currentUser) {
        currentUser = {
            id:         null,
            name:       "Guest User",
            email:      "",
            phone:      "",
            gender:     "",
            role:       "tenant",
            city:       "",
            bio:        "",
            occupation: "Student",
            preferences: {},
            interests:  []
        };

        /* Show "please login" notice */
        var noticeEl = document.createElement("div");
        noticeEl.style.cssText =
            "background:#fff7ed;border:1px solid #fed7aa;color:#9a3412;" +
            "padding:12px 20px;border-radius:8px;margin-bottom:20px;font-size:14px;" +
            "display:flex;align-items:center;gap:10px;";
        noticeEl.innerHTML =
            '<i class="fa-solid fa-triangle-exclamation"></i>' +
            '<span>You are viewing a guest preview. ' +
            '<a href="login.html" style="color:#9a3412;font-weight:600;">Login</a> ' +
            'to save your profile data.</span>';
        var pageHeading = document.querySelector(".page-heading");
        if (pageHeading) {
            pageHeading.parentNode.insertBefore(noticeEl, pageHeading.nextSibling);
        }
    }


    /* =====================================================
       POPULATE PROFILE CARD  (sidebar)
    ===================================================== */

    var profileNameEl = document.getElementById("profileName");
    var profileRoleEl = document.querySelector(".profile-role");
    var avatarImg     = document.querySelector(".profile-avatar img");

    if (profileNameEl) profileNameEl.textContent = currentUser.name || "User";
    if (profileRoleEl) profileRoleEl.textContent  =
        currentUser.occupation || currentUser.role || "Member";
    if (avatarImg && currentUser.avatar) avatarImg.src = currentUser.avatar;


    /* =====================================================
       POPULATE PERSONAL FORM FIELDS
    ===================================================== */

    function setVal(id, val) {
        var el = document.getElementById(id);
        if (!el || val === undefined || val === null) return;
        el.value = val;
    }

    setVal("fullName",   currentUser.name);
    setVal("email",      currentUser.email);
    setVal("phone",      currentUser.phone);
    setVal("city",       currentUser.city);
    setVal("bio",        currentUser.bio);

    /* Occupation select */
    var occEl = document.getElementById("occupation");
    if (occEl && currentUser.occupation) {
        Array.from(occEl.options).forEach(function (opt) {
            if (opt.text === currentUser.occupation ||
                opt.value === currentUser.occupation) {
                opt.selected = true;
            }
        });
    }


    /* =====================================================
       POPULATE PREFERENCES  (from user.preferences)
    ===================================================== */

    var prefs = currentUser.preferences || {};

    function setSelect(id, savedVal) {
        if (!savedVal) return;
        var el = document.getElementById(id);
        if (!el) return;
        Array.from(el.options).forEach(function (opt) {
            if (opt.text === savedVal || opt.value === savedVal) {
                opt.selected = true;
            }
        });
    }

    setSelect("profileBudget",    prefs.budget);
    setSelect("profileLocation",  prefs.location);
    setSelect("profileRoom",      prefs.room);
    setSelect("profileLifestyle", prefs.lifestyle);
    setSelect("foodPreference",   prefs.food);
    setSelect("sleepSchedule",    prefs.sleep);


    /* =====================================================
       POPULATE INTERESTS  (from user.interests)
    ===================================================== */

    var savedInterests = currentUser.interests || [];
    if (savedInterests.length > 0) {
        document.querySelectorAll('.interest-option input[type="checkbox"]')
            .forEach(function (cb) {
                cb.checked = savedInterests.includes(cb.value);
            });
    }


    /* =====================================================
       PROFILE COMPLETION SCORE
    ===================================================== */

    function updateProfileCompletion() {
        var fields = ["fullName", "email", "phone", "occupation", "city", "bio"];
        var filled = fields.filter(function (id) {
            var el = document.getElementById(id);
            return el && el.value.trim() !== "";
        }).length;

        /* also count preferences and interests */
        var prefCount = Object.keys(currentUser.preferences || {}).length;
        var intCount  = (currentUser.interests || []).length;
        var bonusMax  = 4; // up to 4 extra "points" for prefs + interests
        var bonus     = Math.min(prefCount > 0 ? 1 : 0, 1) +
                        Math.min(prefCount > 2 ? 1 : 0, 1) +
                        Math.min(intCount  > 0 ? 1 : 0, 1) +
                        Math.min(intCount  > 2 ? 1 : 0, 1);

        var total = fields.length + bonusMax;
        var pct   = Math.round(((filled + bonus) / total) * 100);

        var percEl = document.getElementById("completionPercentage");
        var barEl  = document.getElementById("completionProgress");
        if (percEl) percEl.textContent = pct + "%";
        if (barEl)  barEl.style.width  = pct + "%";
    }

    updateProfileCompletion();


    /* =====================================================
       SIDEBAR NAVIGATION
    ===================================================== */

    var menuItems       = document.querySelectorAll(".profile-menu-item");
    var profileSections = document.querySelectorAll(".profile-section");

    menuItems.forEach(function (item) {
        item.addEventListener("click", function () {
            menuItems.forEach(function (m) { m.classList.remove("active"); });
            profileSections.forEach(function (s) { s.classList.remove("active"); });
            item.classList.add("active");
            var sec = document.getElementById(item.dataset.section);
            if (sec) sec.classList.add("active");
        });
    });


    /* =====================================================
       PERSONAL INFORMATION  —  Edit / Cancel / Save
    ===================================================== */

    var editPersonalBtn   = document.getElementById("editPersonalBtn");
    var cancelPersonalBtn = document.getElementById("cancelPersonalBtn");
    var savePersonalBtn   = document.getElementById("savePersonalBtn");
    var personalActions   = document.getElementById("personalActions");
    var personalInputs    = document.querySelectorAll(
        "#personalForm input, #personalForm select, #personalForm textarea"
    );

    /* Snapshot for cancel */
    var snapshot = {};
    personalInputs.forEach(function (inp) { snapshot[inp.id] = inp.value; });

    if (editPersonalBtn) {
        editPersonalBtn.addEventListener("click", function () {
            personalInputs.forEach(function (inp) { inp.disabled = false; });
            if (personalActions) personalActions.style.display = "flex";
            editPersonalBtn.style.display = "none";
        });
    }

    if (cancelPersonalBtn) {
        cancelPersonalBtn.addEventListener("click", function () {
            personalInputs.forEach(function (inp) {
                inp.value    = snapshot[inp.id] || "";
                inp.disabled = true;
            });
            if (personalActions) personalActions.style.display = "none";
            if (editPersonalBtn) editPersonalBtn.style.display = "flex";
        });
    }

    if (savePersonalBtn) {
        savePersonalBtn.addEventListener("click", function () {
            var nameVal = (document.getElementById("fullName") || {}).value || "";
            var emailVal = (document.getElementById("email")   || {}).value || "";

            nameVal  = nameVal.trim();
            emailVal = emailVal.trim();

            if (!nameVal)  { alert("Please enter your full name.");    return; }
            if (!emailVal) { alert("Please enter your email address."); return; }

            var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(emailVal)) {
                alert("Please enter a valid email address.");
                return;
            }

            /* Collect updated values */
            var updates = {
                name:       nameVal,
                email:      emailVal,
                phone:      (document.getElementById("phone")      || {}).value || "",
                city:       (document.getElementById("city")       || {}).value || "",
                bio:        (document.getElementById("bio")        || {}).value || "",
                occupation: (document.getElementById("occupation") || {}).value || ""
            };

            /* Update snapshot */
            personalInputs.forEach(function (inp) {
                snapshot[inp.id] = inp.value;
                inp.disabled = true;
            });
            if (personalActions) personalActions.style.display = "none";
            if (editPersonalBtn) editPersonalBtn.style.display = "flex";

            /* Merge into currentUser */
            Object.assign(currentUser, updates);

            /* Update sidebar name + role */
            if (profileNameEl) profileNameEl.textContent = currentUser.name;
            if (profileRoleEl) profileRoleEl.textContent  = currentUser.occupation || currentUser.role;

            /* Persist to localStorage */
            if (window.CoLiveDB && currentUser.id && typeof CoLiveDB.updateUser === "function") {
                CoLiveDB.updateUser(currentUser);
            }

            updateProfileCompletion();

            showToast("Personal information saved successfully!", "success");
        });
    }


    /* =====================================================
       LIFESTYLE PREFERENCES  —  Save
    ===================================================== */

    var savePreferencesBtn = document.getElementById("savePreferencesBtn");

    if (savePreferencesBtn) {
        savePreferencesBtn.addEventListener("click", function () {
            var budgetEl    = document.getElementById("profileBudget");
            var locationEl  = document.getElementById("profileLocation");
            var roomEl      = document.getElementById("profileRoom");
            var lifestyleEl = document.getElementById("profileLifestyle");
            var foodEl      = document.getElementById("foodPreference");
            var sleepEl     = document.getElementById("sleepSchedule");

            currentUser.preferences = {
                budget:    budgetEl    ? budgetEl.value    : "",
                location:  locationEl  ? locationEl.value  : "",
                room:      roomEl      ? roomEl.value      : "",
                lifestyle: lifestyleEl ? lifestyleEl.value : "",
                food:      foodEl      ? foodEl.value      : "",
                sleep:     sleepEl     ? sleepEl.value     : ""
            };

            if (window.CoLiveDB && currentUser.id && typeof CoLiveDB.updateUser === "function") {
                CoLiveDB.updateUser(currentUser);
            }

            updateProfileCompletion();
            showToast("Lifestyle preferences saved!", "success");
        });
    }


    /* =====================================================
       INTERESTS  —  Save
    ===================================================== */

    var saveInterestsBtn = document.getElementById("saveInterestsBtn");

    if (saveInterestsBtn) {
        saveInterestsBtn.addEventListener("click", function () {
            var checked = document.querySelectorAll(
                '.interest-option input[type="checkbox"]:checked'
            );

            if (checked.length === 0) {
                alert("Please select at least one interest.");
                return;
            }

            currentUser.interests = [];
            checked.forEach(function (cb) {
                currentUser.interests.push(cb.value);
            });

            if (window.CoLiveDB && currentUser.id && typeof CoLiveDB.updateUser === "function") {
                CoLiveDB.updateUser(currentUser);
            }

            updateProfileCompletion();
            showToast("Interests saved successfully!", "success");
        });
    }


    /* =====================================================
       AVATAR  —  FileReader preview (no server required)
    ===================================================== */

    var avatarEditBtn = document.getElementById("avatarEdit");

    if (avatarEditBtn) {
        /* Create a hidden file input */
        var fileInput = document.createElement("input");
        fileInput.type    = "file";
        fileInput.accept  = "image/*";
        fileInput.style.display = "none";
        document.body.appendChild(fileInput);

        avatarEditBtn.addEventListener("click", function () {
            fileInput.click();
        });

        fileInput.addEventListener("change", function () {
            var file = fileInput.files[0];
            if (!file) return;

            if (!file.type.startsWith("image/")) {
                alert("Please select an image file.");
                return;
            }
            if (file.size > 2 * 1024 * 1024) {
                alert("Image must be smaller than 2 MB.");
                return;
            }

            var reader = new FileReader();
            reader.onload = function (e) {
                var dataUrl = e.target.result;

                /* Update avatar img in sidebar */
                if (avatarImg) avatarImg.src = dataUrl;

                /* Persist data URL in user record */
                currentUser.avatar = dataUrl;
                if (window.CoLiveDB && currentUser.id && typeof CoLiveDB.updateUser === "function") {
                    CoLiveDB.updateUser(currentUser);
                }

                showToast("Profile photo updated!", "success");
            };
            reader.readAsDataURL(file);
        });
    }


    /* =====================================================
       CHANGE PASSWORD  —  inline form
    ===================================================== */

    var changePasswordBtn = document.getElementById("changePasswordBtn");

    if (changePasswordBtn) {
        changePasswordBtn.addEventListener("click", function () {
            /* Toggle inline password form */
            var existing = document.getElementById("inlinePasswordForm");
            if (existing) {
                existing.remove();
                changePasswordBtn.textContent = "Change";
                return;
            }

            changePasswordBtn.textContent = "Cancel";

            var formHTML =
                '<div id="inlinePasswordForm" style="margin-top:16px;padding:16px;' +
                'background:#f8fafc;border-radius:8px;border:1px solid #e2e8f0;">' +
                '<div style="margin-bottom:10px;">' +
                '<label style="font-size:13px;font-weight:600;display:block;margin-bottom:4px;">Current Password</label>' +
                '<input type="password" id="currentPwd" placeholder="Enter current password" ' +
                'style="width:100%;padding:9px 12px;border:1px solid #cbd5e1;border-radius:6px;font-size:14px;">' +
                '</div>' +
                '<div style="margin-bottom:10px;">' +
                '<label style="font-size:13px;font-weight:600;display:block;margin-bottom:4px;">New Password</label>' +
                '<input type="password" id="newPwd" placeholder="At least 6 characters" ' +
                'style="width:100%;padding:9px 12px;border:1px solid #cbd5e1;border-radius:6px;font-size:14px;">' +
                '</div>' +
                '<div style="margin-bottom:14px;">' +
                '<label style="font-size:13px;font-weight:600;display:block;margin-bottom:4px;">Confirm New Password</label>' +
                '<input type="password" id="confirmPwd" placeholder="Repeat new password" ' +
                'style="width:100%;padding:9px 12px;border:1px solid #cbd5e1;border-radius:6px;font-size:14px;">' +
                '</div>' +
                '<button type="button" id="submitPasswordBtn" ' +
                'style="background:#2563eb;color:#fff;padding:9px 20px;border-radius:6px;' +
                'font-size:14px;font-weight:600;cursor:pointer;">Update Password</button>' +
                '</div>';

            var securityItem = changePasswordBtn.closest(".security-item");
            if (securityItem) {
                securityItem.insertAdjacentHTML("afterend", formHTML);
            }

            document.getElementById("submitPasswordBtn").addEventListener("click", function () {
                var currentPwd = (document.getElementById("currentPwd") || {}).value || "";
                var newPwd     = (document.getElementById("newPwd")     || {}).value || "";
                var confirmPwd = (document.getElementById("confirmPwd") || {}).value || "";

                if (!currentPwd) { alert("Enter your current password."); return; }
                if (!newPwd)     { alert("Enter a new password.");         return; }
                if (newPwd.length < 6) { alert("New password must be at least 6 characters."); return; }
                if (newPwd !== confirmPwd) { alert("Passwords do not match."); return; }

                /* Verify current password against stored record */
                if (window.CoLiveDB && currentUser.id) {
                    var storedUser = CoLiveDB.getUsers().find(function (u) {
                        return u.id === currentUser.id;
                    });
                    if (storedUser && storedUser.password && storedUser.password !== currentPwd) {
                        alert("Current password is incorrect.");
                        return;
                    }

                    currentUser.password = newPwd;
                    CoLiveDB.updateUser(currentUser);
                }

                /* Remove inline form */
                var formEl = document.getElementById("inlinePasswordForm");
                if (formEl) formEl.remove();
                changePasswordBtn.textContent = "Change";

                showToast("Password updated successfully!", "success");
            });
        });
    }


    /* =====================================================
       TOAST NOTIFICATION  (inline, no alert() popup)
    ===================================================== */

    function showToast(msg, type) {
        var old = document.getElementById("profileToast");
        if (old) old.remove();

        var color = type === "success" ? "#16a34a" : "#dc2626";
        var bg    = type === "success" ? "#f0fdf4" : "#fef2f2";
        var border = type === "success" ? "#bbf7d0" : "#fecaca";

        var toast = document.createElement("div");
        toast.id = "profileToast";
        toast.style.cssText =
            "position:fixed;bottom:24px;right:24px;z-index:9999;" +
            "background:" + bg + ";color:" + color + ";" +
            "border:1px solid " + border + ";" +
            "padding:12px 20px;border-radius:10px;" +
            "font-size:14px;font-weight:600;" +
            "box-shadow:0 4px 16px rgba(0,0,0,0.12);" +
            "display:flex;align-items:center;gap:10px;" +
            "animation:slideIn .3s ease;";
        toast.innerHTML =
            '<i class="fa-solid fa-' + (type === "success" ? "circle-check" : "circle-xmark") + '"></i>' +
            '<span>' + msg + '</span>';

        /* Add CSS animation once */
        if (!document.getElementById("toastStyle")) {
            var style = document.createElement("style");
            style.id  = "toastStyle";
            style.textContent =
                "@keyframes slideIn{from{transform:translateY(20px);opacity:0}" +
                "to{transform:translateY(0);opacity:1}}";
            document.head.appendChild(style);
        }

        document.body.appendChild(toast);
        setTimeout(function () {
            toast.style.opacity = "0";
            toast.style.transition = "opacity .4s";
            setTimeout(function () { if (toast.parentNode) toast.remove(); }, 400);
        }, 3000);
    }

    console.log("Profile page loaded. User:", currentUser.name);
});