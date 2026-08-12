/* ==========================================
   LOGIN FORM VALIDATION
========================================== */

// Select the login form
const loginForm = document.getElementById("loginForm");

// Check if the form exists
if (loginForm) {

    loginForm.addEventListener("submit", function (event) {

        // Prevent page refresh
        event.preventDefault();

        // Get input values
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();

        // Regular expression for email validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        // Check if email is empty
        if (email === "") {
            alert("Please enter your email address.");
            return;
        }

        // Validate email format
        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        // Check if password is empty
        if (password === "") {
            alert("Please enter your password.");
            return;
        }

        // Password length validation
        if (password.length < 6) {
            alert("Password must be at least 6 characters.");
            return;
        }

        // Success message
        alert("Login Successful!");

        // Redirect to Home Page
        window.location.href = "index.html";

    });

}