
const Application = require("../models/Application");
const Job = require("../models/Job");

// Apply for a job and track it for the logged-in user
const applyJob = async (req, res) => {
  try {
    const { jobId } = req.body;

    if (!jobId) {
      return res.status(400).json({
        message: "Job ID is required.",
      });
    }

    if (!jobId.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        message: "Invalid job ID.",
      });
    }

    const job = await Job.findOne({
      _id: jobId,
      status: "published",
    });

    if (!job) {
      return res.status(404).json({
        message: "Job not found or no longer available.",
      });
    }

    const existingApplication = await Application.findOne({
      userId: req.user._id,
      jobId: job._id,
    });

    if (existingApplication) {
      return res.status(409).json({
        message: "You have already applied for this job.",
        application: existingApplication,
      });
    }

    const application = await Application.create({
      userId: req.user._id,
      candidateName: req.user.name,
      candidateEmail: req.user.email,
      resume: req.user.resume || "",
      jobId: job._id,
      jobTitle: job.title,
      company: job.company,
      applicationUrl: job.applicationUrl,
      status: "Applied",
    });

    return res.status(201).json({
      message: "Application tracked successfully.",
      application,
    });
  } catch (error) {
    // Handle duplicate requests arriving at nearly the same time
    if (error.code === 11000) {
      return res.status(409).json({
        message: "You have already applied for this job.",
      });
    }

    console.error("Apply Job Error:", error);

    return res.status(500).json({
      message: "Unable to track application.",
    });
  }
};

// Get applications belonging only to the logged-in user
const getApplications = async (req, res) => {
  try {
    const applications = await Application.find({
      userId: req.user._id,
    })
      .populate("jobId", "title company location")
      .sort({ appliedAt: -1 });

    return res.status(200).json(applications);
  } catch (error) {
    console.error("Get Applications Error:", error);

    return res.status(500).json({
      message: "Unable to fetch applications.",
    });
  }
};

// Update status only for the logged-in user's application
const updateApplicationStatus = async (req, res) => {
  try {
    const allowedStatuses = [
      "Applied",
      "In Progress",
      "Submitted",
      "Assessment",
      "Interview",
      "Offer",
      "Rejected",
      "Withdrawn",
    ];

    const { status } = req.body;

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid application status.",
      });
    }

    const application = await Application.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.user._id,
      },
      { status },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!application) {
      return res.status(404).json({
        message: "Application not found.",
      });
    }

    return res.status(200).json({
      message: "Application status updated successfully.",
      application,
    });
  } catch (error) {
    console.error("Update Application Error:", error);

    return res.status(500).json({
      message: "Unable to update application status.",
    });
  }
};

module.exports = {
  applyJob,
  getApplications,
  updateApplicationStatus,
};
