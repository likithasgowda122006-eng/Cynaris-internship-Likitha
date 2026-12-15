// Welcome Message
console.log("Welcome to Responsive Web Design!");

// Display Current Year
const year = new Date().getFullYear();

document.querySelector("footer p").innerHTML =
    `&copy; ${year} My Website. All Rights Reserved.`;

// Course Card Interaction
const cards = document.querySelectorAll(".card");

cards.forEach((card) => {
    card.addEventListener("click", () => {
        alert("You selected: " + card.querySelector("h3").textContent);
    });
});


// Slider Functionality
let currentSlide = 0;

const slides = document.querySelectorAll(".slide");

// Display Selected Slide
function showSlide(index) {

    slides.forEach((slide) => {
        slide.classList.remove("active");
    });

    slides[index].classList.add("active");
}

// Next Slide
function nextSlide() {

    currentSlide++;

    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }

    showSlide(currentSlide);
}

// Previous Slide
function previousSlide() {

    currentSlide--;

    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }

    showSlide(currentSlide);
}