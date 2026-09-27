/* ==========================================
   LOGIN  —  login.js
   Co-Living Space Platform  |  Frontend Only
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* --------------------------------------------------
       DEMO LOGIN PILLS  (inject dynamically)
    -------------------------------------------------- */
    var formContainer = document.querySelector(".login-form-container, .login-form");
    if (formContainer) {
        var demoBox = document.createElement("div");
        demoBox.className = "demo-login-pills";
        demoBox.style.cssText =
            "display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px;";
        demoBox.innerHTML =
            '<p style="width:100%;margin:0 0 6px;font-size:13px;color:#666;">Quick demo login:</p>' +
            '<button type="button" class="demo-pill" data-email="user@colive.com"   data-pass="password123" style="flex:1;padding:6px 10px;border:1px solid #ddd;border-radius:6px;cursor:pointer;background:#f9f9f9;font-size:12px;">👤 Tenant</button>' +
            '<button type="button" class="demo-pill" data-email="owner@colive.com"  data-pass="password123" style="flex:1;padding:6px 10px;border:1px solid #ddd;border-radius:6px;cursor:pointer;background:#f9f9f9;font-size:12px;">🏠 Owner</button>' +
            '<button type="button" class="demo-pill" data-email="admin@colive.com"  data-pass="password123" style="flex:1;padding:6px 10px;border:1px solid #ddd;border-radius:6px;cursor:pointer;background:#f9f9f9;font-size:12px;">⚙️ Admin</button>';

        var form = document.getElementById("loginForm");
        if (form) {
            formContainer.insertBefore(demoBox, form);
        }

        demoBox.querySelectorAll(".demo-pill").forEach(function (pill) {
            pill.addEventListener("click", function () {
                var emailEl = document.getElementById("email");
                var passEl  = document.getElementById("password");
                if (emailEl) emailEl.value = pill.dataset.email;
                if (passEl)  passEl.value  = pill.dataset.pass;
            });
        });
    }


    /* --------------------------------------------------
       LOGIN FORM SUBMIT
    -------------------------------------------------- */
    var loginForm = document.getElementById("loginForm");

    if (!loginForm) return;

    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        var email    = (document.getElementById("email")    || {}).value || "";
        var password = (document.getElementById("password") || {}).value || "";

        email    = email.trim();
        password = password.trim();

        var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!email) {
            alert("Please enter your email address.");
            return;
        }
        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }
        if (!password) {
            alert("Please enter your password.");
            return;
        }
        if (password.length < 6) {
            alert("Password must be at least 6 characters.");
            return;
        }

        /* ---- check against stored users via CoLiveDB ---- */
        if (window.CoLiveDB) {
            var users      = CoLiveDB.getUsers();
            var matchedUser = null;

            for (var i = 0; i < users.length; i++) {
                if (
                    users[i].email    === email &&
                    users[i].password === password
                ) {
                    matchedUser = users[i];
                    break;
                }
            }

            if (!matchedUser) {
                alert("Invalid email or password. Try a demo account above.");
                return;
            }

            CoLiveDB.setCurrentUser(matchedUser);

            /* role-based redirect */
            if (matchedUser.role === "admin") {
                window.location.href = "admin-dashboard.html";
            } else if (matchedUser.role === "owner") {
                window.location.href = "owner-dashboard.html";
            } else {
                window.location.href = "index.html";
            }

        } else {
            /* CoLiveDB not available — basic fallback */
            alert("Login Successful!");
            window.location.href = "index.html";
        }
    });
});
