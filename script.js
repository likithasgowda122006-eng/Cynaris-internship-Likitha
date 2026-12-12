<<<<<<< HEAD
// ====================================
// WEEK 1 - DAY 3
// Cynaris
// ====================================

// 1. let and const
const company = "Cynaris";
let internName = "Likitha H S";


// 2. Arrow Functions
const greet = (name) => {
    return `Hello, ${name}! Welcome to ${company}`;
};


// 3. Object Destructuring
const student = {
    name: "Likitha H S",
    course: "BCA",
    college: "NMKRV College",
    semester: 5
};

const { name, course, college, semester } = student;


// 4. Array Destructuring
const subjects = ["JavaScript", "HTML", "CSS", "React"];

const [first, second, third, fourth] = subjects;


// 5. Template Literals
const message = `
Student Name: ${name}
Course: ${course}
College: ${college}
Semester: ${semester}
`;


// 6. Array Methods

const marks = [85, 90, 75, 95, 80];

// map()
const updatedMarks = marks.map(mark => mark + 5);

// filter()
const passedMarks = marks.filter(mark => mark > 80);

// reduce()
const totalMarks = marks.reduce(
    (total, mark) => total + mark, 0
);


// Displaying ES6+ results in Console
console.log("Student Details:", message);

console.log("Subjects:", first, second, third, fourth);

console.log("Updated Marks:", updatedMarks);

console.log("Marks Above 80:", passedMarks);

console.log("Total Marks:", totalMarks);


// 7. Interactive Component

document.addEventListener("DOMContentLoaded", () => {

    const button = document.getElementById("greetButton");
    const input = document.getElementById("username");
    const output = document.getElementById("output");
    const finalMessage = document.getElementById("finalMessage");

    // Check HTML elements
    if (!button || !input || !output || !finalMessage) {
        console.error("Required HTML elements are missing!");
        return;
    }

    button.addEventListener("click", () => {

        const username = input.value.trim();

        if (username === "") {
            output.textContent = "Please enter your name!";
        } else {
            output.textContent = greet(username);
=======
// ============================================
// HTML5 LEARNING HUB
// Interactive JavaScript
// ============================================

document.addEventListener("DOMContentLoaded", () => {

    // 1. DYNAMIC COPYRIGHT YEAR

    const footerText = document.querySelector(".footer-bottom p");

    if (footerText) {
        footerText.innerHTML =
            `&copy; ${new Date().getFullYear()} HTML5 Learning Hub. All Rights Reserved.`;
    }


    // 2. BACK TO TOP BUTTON

    const topButton = document.createElement("button");

    topButton.innerHTML = "↑";

    topButton.setAttribute("aria-label", "Back to top");

    topButton.className = "back-to-top";

    document.body.appendChild(topButton);


    // 3. BUTTON VISIBILITY ON SCROLL

    window.addEventListener("scroll", () => {

        if (window.scrollY > 400) {
            topButton.classList.add("show");
        } else {
            topButton.classList.remove("show");
>>>>>>> origin/main
        }

    });


<<<<<<< HEAD
    // 8. Final Project Output
    finalMessage.textContent =
    "Week 1 - Day 3 Project has been completed.";

    
=======
    // 4. BACK TO TOP FUNCTION

    topButton.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    // 5. ACTIVE NAVIGATION HIGHLIGHT

    const navLinks = document.querySelectorAll(
        ".main-navigation a"
    );

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            navLinks.forEach(item => {
                item.removeAttribute("aria-current");
            });

            link.setAttribute("aria-current", "location");

        });

    });


    // 6. SCROLL REVEAL ANIMATION

    const revealElements = document.querySelectorAll(
        ".about-card, .semantic-card, .feature-card, .roadmap-card, .seo-card"
    );

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if ("IntersectionObserver" in window && !reducedMotion) {

        const observer = new IntersectionObserver((entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.15
        });

        revealElements.forEach(element => {
            element.classList.add("reveal");
            observer.observe(element);
        });

    }


    // 7. WELCOME MESSAGE

    console.log(
        "Welcome to HTML5 Learning Hub! Happy Learning!"
    );
>>>>>>> origin/main

});