// Login.js

const loginForm = document.getElementById("loginForm");

const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

// ==========================
// Border Functions
// ==========================

function showError(input) {
    input.style.border = "2px solid red";
    input.style.boxShadow = "0 0 8px rgba(255,0,0,0.3)";
}

function clearError(input) {
    input.style.border = "2px solid #69d9d5";
    input.style.boxShadow = "none";
}

// Remove red border while typing
emailInput.addEventListener("input", function () {
    clearError(emailInput);
});

passwordInput.addEventListener("input", function () {
    clearError(passwordInput);
});

loginForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const email = emailInput.value.trim().toLowerCase();
    const password = passwordInput.value;
    const remember = document.getElementById("remember");

    // ==========================
    // Email Validation
    // ==========================

    const emailPattern = /^[a-zA-Z0-9._%+-]+@(gmail\.com|yahoo\.com|outlook\.com|hotmail\.com|icloud\.com|rediffmail\.com)$/i;

    if (email === "") {
        showError(emailInput);
        alert("Please enter your email address.");
        return;
    } else if (!emailPattern.test(email)) {
        showError(emailInput);
        alert("Please enter a valid email address.");
        return;
    } else {
        clearError(emailInput);
    }

    // ==========================
    // Password Validation
    // ==========================

    if (password === "") {
        showError(passwordInput);
        alert("Please enter your password.");
        return;
    } else if (password.length < 6) {
        showError(passwordInput);
        alert("Password must be at least 6 characters long.");
        return;
    } else {
        clearError(passwordInput);
    }

    // ==========================
    // Get Users
    // ==========================

    const users = JSON.parse(localStorage.getItem("users")) || [];

    if (users.length === 0) {
        alert("No account found. Please create an account first.");
        return;
    }

    // ==========================
    // Check Login
    // ==========================

    const user = users.find(
        user => user.email === email && user.password === password
    );

    if (!user) {
        showError(emailInput);
        showError(passwordInput);
        alert("Invalid email or password.");
        return;
    }

    // ==========================
    // Login Success
    // ==========================

    clearError(emailInput);
    clearError(passwordInput);

    localStorage.setItem("loggedInUser", JSON.stringify(user));

    if (remember.checked) {
        localStorage.setItem("rememberUser", email);
    } else {
        localStorage.removeItem("rememberUser");
    }

    alert("Login Successful!");

    // Redirect
    window.location.href = "Dashboard.html";

});
