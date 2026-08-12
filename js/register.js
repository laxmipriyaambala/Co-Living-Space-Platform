/* ==========================================
   REGISTER FORM VALIDATION
========================================== */

// Select the form
const registerForm = document.getElementById("registerForm");

// Check if form exists
if (registerForm) {

    registerForm.addEventListener("submit", function (event) {

        // Prevent page refresh
        event.preventDefault();

        // Get input values
        const fullname = document.getElementById("fullname").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const gender = document.getElementById("gender").value;
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;
        const terms = document.getElementById("terms").checked;

        // Email validation pattern
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        // Phone validation pattern (10 digits)
        const phonePattern = /^[0-9]{10}$/;

        // Full Name
        if (fullname === "") {
            alert("Please enter your full name.");
            return;
        }

        // Email
        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        // Phone Number
        if (!phonePattern.test(phone)) {
            alert("Please enter a valid 10-digit phone number.");
            return;
        }

        // Gender
        if (gender === "") {
            alert("Please select your gender.");
            return;
        }

        // Password Length
        if (password.length < 6) {
            alert("Password must be at least 6 characters.");
            return;
        }

        // Confirm Password
        if (password !== confirmPassword) {
            alert("Passwords do not match.");
            return;
        }

        // Terms & Conditions
        if (!terms) {
            alert("Please accept the Terms & Conditions.");
            return;
        }

        // Success
        alert("Registration Successful!");

        // Redirect to Login Page
        window.location.href = "login.html";

    });

}