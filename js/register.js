/* ==========================================
   REGISTER  —  register.js
   Co-Living Space Platform  |  Frontend Only
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    var registerForm = document.getElementById("registerForm");

    if (!registerForm) return;

    registerForm.addEventListener("submit", function (event) {
        event.preventDefault();

        var fullname        = (document.getElementById("fullname")        || {}).value || "";
        var email           = (document.getElementById("email")           || {}).value || "";
        var phone           = (document.getElementById("phone")           || {}).value || "";
        var gender          = (document.getElementById("gender")          || {}).value || "";
        var role            = (document.getElementById("role")            || {}).value || "tenant";
        var password        = (document.getElementById("password")        || {}).value || "";
        var confirmPassword = (document.getElementById("confirmPassword") || {}).value || "";
        var terms           = (document.getElementById("terms")           || {}).checked;

        fullname = fullname.trim();
        email    = email.trim();
        phone    = phone.trim();

        var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        var phonePattern = /^[0-9]{10}$/;

        if (!fullname)                     { alert("Please enter your full name.");               return; }
        if (!emailPattern.test(email))     { alert("Please enter a valid email address.");        return; }
        if (!phonePattern.test(phone))     { alert("Please enter a valid 10-digit phone number."); return; }
        if (!gender)                       { alert("Please select your gender.");                 return; }
        if (!role)                         { alert("Please select your role.");                   return; }
        if (password.length < 6)           { alert("Password must be at least 6 characters.");   return; }
        if (password !== confirmPassword)  { alert("Passwords do not match.");                   return; }
        if (!terms)                        { alert("Please accept the Terms & Conditions.");      return; }

        /* ---- check for duplicate email ---- */
        if (window.CoLiveDB) {
            var existing = CoLiveDB.getUsers().filter(function (u) {
                return u.email === email;
            });
            if (existing.length > 0) {
                alert("An account with this email already exists. Please login.");
                return;
            }

            var newUser = {
                id:       "u" + Date.now(),
                name:     fullname,
                email:    email,
                phone:    phone,
                gender:   gender,
                role:     role,
                password: password,
                avatar:   "https://ui-avatars.com/api/?name=" + encodeURIComponent(fullname) + "&background=4e9af1&color=fff",
                joined:   new Date().toLocaleDateString("en-IN", { year: "numeric", month: "short", day: "numeric" })
            };

            CoLiveDB.saveUser(newUser);
            alert("Registration Successful! You can now login.");
        } else {
            alert("Registration Successful!");
        }

        window.location.href = "login.html";
    });
});
