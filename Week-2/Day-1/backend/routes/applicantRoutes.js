const express = require("express");
const router = express.Router();

// Temporary applicant storage
let applicants = [];

let nextId = 1;

// Allowed interview stages
const pipelineStages = [
    "Screening",
    "Technical Round 1",
    "Technical Round 2",
    "HR Round",
    "Offered",
    "Rejected"
];

// Add a new applicant
router.post("/add", (req, res) => {

    const { name, email, position } = req.body;

    if (!name || !email || !position) {
        return res.status(400).json({
            success: false,
            message: "Please provide name, email and position"
        });
    }

    const newApplicant = {
        id: nextId++,
        name,
        email,
        position,
        status: "Screening",
        appliedDate: new Date().toISOString()
    };

    applicants.push(newApplicant);

    res.status(201).json({
        success: true,
        message: "Applicant added successfully!",
        applicant: newApplicant
    });
});

// Get all applicants
router.get("/all", (req, res) => {

    res.status(200).json({
        success: true,
        applicants
    });

});

// Get individual applicant by ID
router.get("/:id", (req, res) => {

    const applicantId = Number(req.params.id);

    const applicant = applicants.find(
        item => item.id === applicantId
    );

    if (!applicant) {
        return res.status(404).json({
            success: false,
            message: "Applicant not found"
        });
    }

    res.status(200).json({
        success: true,
        applicant
    });

});

// Update interview pipeline stage
router.put("/update-stage", (req, res) => {

    const { applicantId, stage } = req.body;

    if (!applicantId || !stage) {
        return res.status(400).json({
            success: false,
            message: "Applicant ID and stage are required"
        });
    }

    if (!pipelineStages.includes(stage)) {
        return res.status(400).json({
            success: false,
            message: "Invalid pipeline stage"
        });
    }

    const applicant = applicants.find(
        item => item.id === Number(applicantId)
    );

    if (!applicant) {
        return res.status(404).json({
            success: false,
            message: "Applicant not found"
        });
    }

    applicant.status = stage;

    res.status(200).json({
        success: true,
        message: "Interview status updated successfully",
        data: applicant
    });

});

module.exports = router;
