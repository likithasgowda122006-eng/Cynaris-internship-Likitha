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
        }

    });


    // 8. Final Project Output
    finalMessage.textContent =
    "Week 1 - Day 3 Project has been completed.";

    

});