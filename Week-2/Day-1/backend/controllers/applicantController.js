// Interview Controller

const interviewController = require("../controllers/interviewController");
const pipelineStages = [
    "Screening",
    "Technical Round 1",
    "Technical Round 2",
    "HR Round",
    "Offered",
    "Rejected"
];

// Store interview applicants
let applicants = [];

// Update applicant pipeline stage
const updatePipelineStage = (req, res) => {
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

    let applicant = applicants.find(
        item => item.id === Number(applicantId)
    );

    if (!applicant) {
        applicant = {
            id: Number(applicantId),
            stage: stage,
            updatedAt: new Date()
        };

        applicants.push(applicant);
    } else {
        applicant.stage = stage;
        applicant.updatedAt = new Date();
    }

    res.status(200).json({
        success: true,
        message: "Interview status updated successfully",
        data: applicant
    });
};

// Export controller
router.put("/update-stage", interviewController.updatePipelineStage);
module.exports = {
    updatePipelineStage
};