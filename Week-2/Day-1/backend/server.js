const express = require("express");

const app = express();
const PORT = 5000;

// Middleware
app.use(express.json());

// Import applicant routes
const applicantRoutes = require("./routes/applicantRoutes");

// Main route
app.get("/", (req, res) => {
    res.send("Week 2 Day 1 - Interview Status Tracking API is Running!");
});

// Applicant routes
app.use("/api/applicants", applicantRoutes);

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});