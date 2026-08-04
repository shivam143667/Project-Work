// Signup.js

const signupForm = document.getElementById("signupForm");

signupForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const firstName = document.getElementById("firstName").value.trim();
    const lastName = document.getElementById("lastName").value.trim();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const check = document.getElementById("check");

    // ==========================
    // Regular Expressions
    // ==========================

    // Only alphabets
    const namePattern = /^[A-Za-z]+$/;

    // Email
    // Allowed email domains
const emailPattern = /^[a-zA-Z0-9._%+-]+@(gmail\.com|yahoo\.com|outlook\.com|hotmail\.com|icloud\.com)$/i;

    // Password:
    // Minimum 6 characters
    // At least one letter
    // At least one number
    const passwordPattern = /^(?=.*[A-Za-z])(?=.*\d).{6,}$/;

    // ==========================
    // First Name
    // ==========================

    if (firstName === "") {
        alert("Please enter your first name.");
        return;
    }

    if (!namePattern.test(firstName)) {
        alert("First name can contain only letters.");
        return;
    }

    // ==========================
    // Last Name
    // ==========================

    if (lastName === "") {
        alert("Please enter your last name.");
        return;
    }

    if (!namePattern.test(lastName)) {
        alert("Last name can contain only letters.");
        return;
    }

    // ==========================
    // Email
    // ==========================

    if (email === "") {
        alert("Please enter your email address.");
        return;
    }

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    // ==========================
    // Password
    // ==========================

    if (password === "") {
        alert("Please enter your password.");
        return;
    }

    if (!passwordPattern.test(password)) {
        alert("Password must be at least 6 characters long and contain at least one letter and one number.");
        return;
    }

    // ==========================
    // Confirm Password
    // ==========================

    if (confirmPassword === "") {
        alert("Please confirm your password.");
        return;
    }

    if (password !== confirmPassword) {
        alert("Passwords do not match.");
        return;
    }

    // ==========================
    // Checkbox
    // ==========================

    if (!check.checked) {
        alert("Please accept the Terms and Conditions.");
        return;
    }

    // ==========================
    // Local Storage
    // ==========================

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const existingUser = users.find(user => user.email === email);

    if (existingUser) {
        alert("An account with this email already exists.");
        return;
    }

    users.push({
        firstName,
        lastName,
        email,
        password
    });

    localStorage.setItem("users", JSON.stringify(users));

    alert("Account created successfully!");

    signupForm.reset();

    window.location.href = "Login.html";



    // Create new user object
    const newUser = {
        firstName: firstName,
        lastName: lastName,
        email: email,
        password: password
    };

    // Save user
    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));

    alert("Account Created Successfully!");

    // Clear form
    form.reset();

    // Redirect
    window.location.href = "Login.html";

},1000);

