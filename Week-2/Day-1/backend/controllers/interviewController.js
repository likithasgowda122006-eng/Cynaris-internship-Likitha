const pipelineStages = [
    "Screening",
    "Technical Round 1",
    "Technical Round 2",
    "HR Round",
    "Offered",
    "Rejected"
];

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
    applicant.updatedAt = new Date().toISOString();

    res.status(200).json({
        success: true,
        message: "Interview status updated successfully",
        data: applicant
    });
};

module.exports = {
    updatePipelineStage
};