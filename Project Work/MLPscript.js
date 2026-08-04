// Splash Screen

setTimeout(function () {

    document.getElementById("splash").style.display = "none";

    document.getElementById("main").style.display = "block";

    document.body.style.overflow = "auto";

}, 2000);


// Slider Data

const title = [

    "Complete Auth Flow",

    "Dark / Light Theme",

    "Secure Login System"

];

const text = [

    "Beautiful dark/light mode with smooth transitions, persisted settings across all pages and a modern, responsive authentication experience.",

    "Switch between dark and light themes with a single click while keeping your preference saved in localStorage.",

    "Responsive login and signup forms with validation, clean UI and browser localStorage support."

];

let current = 0;


// Get Elements

const slideTitle = document.getElementById("slideTitle");

const slideText = document.getElementById("slideText");

const dots = document.querySelectorAll(".dot");


// Show Slide

function showSlide() {

    slideTitle.innerHTML = title[current];

    slideText.innerHTML = text[current];

    dots.forEach(dot => dot.classList.remove("active"));

    dots[current].classList.add("active");

}


// Next Button

function nextSlide() {

    current++;

    if (current >= title.length) {

        current = 0;

    }

    showSlide();

}


// Previous Button

function prevSlide() {

    current--;

    if (current < 0) {

        current = title.length - 1;

    }

    showSlide();

}

// First Slide

showSlide();


// Login Buttons
const loginBtns = document.querySelectorAll(".login");

loginBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        window.location.href = "Login.html";
    });
});

// Signup Buttons
const signupBtns = document.querySelectorAll(".Signup");

signupBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        window.location.href = "Signup.html";
    },1000);
});


function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({
        behavior: "smooth"
    });
}





