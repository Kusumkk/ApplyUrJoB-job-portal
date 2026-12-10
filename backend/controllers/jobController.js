
const Job = require("../models/Job");

// ==========================================
// ADMIN: CREATE JOB
// ==========================================

const createJob = async (req, res) => {
  try {
    const {
      title,
      company,
      location,
      salary,
      description,
      skills,
      employmentType,
      experience,
      eligibility,
      applicationUrl,
      status,
    } = req.body;

    if (
      !title ||
      !company ||
      !location ||
      !description ||
      !applicationUrl
    ) {
      return res.status(400).json({
        message: "Please provide all required job details",
      });
    }

    let parsedUrl;

    try {
      parsedUrl = new URL(applicationUrl);
    } catch {
      return res.status(400).json({
        message: "Invalid application URL",
      });
    }

    if (!["http:", "https:"].includes(parsedUrl.protocol)) {
      return res.status(400).json({
        message: "Application URL must use HTTP or HTTPS",
      });
    }

    const job = await Job.create({
      title,
      company,
      location,
      salary: salary === "" || salary == null ? null : Number(salary),
      description,
      skills: skills || [],
      employmentType,
      experience,
      eligibility,
      applicationUrl: parsedUrl.toString(),
      status: status === "published" ? "published" : "draft",
      createdBy: req.user._id,
    });

    return res.status(201).json({
      message: "Job created successfully",
      job,
    });

  } catch (error) {
    console.error("Create Job Error:", error);

    return res.status(500).json({
      message: "Failed to create job",
      error: error.message,
    });
  }
};


// ==========================================
// ADMIN: GET ALL JOBS
// ==========================================

const getAdminJobs = async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });

    return res.status(200).json(jobs);
  } catch (error) {
    console.error("Get Admin Jobs Error:", error);

    return res.status(500).json({
      message: error.message,
    });
  }
};


// ==========================================
// USERS: GET PUBLISHED JOBS
// ==========================================

const getJobs = async (req, res) => {
  try {
    const jobs = await Job.find({
      status: "published",
    }).sort({ createdAt: -1 });

    return res.status(200).json(jobs);
  } catch (error) {
    console.error("Get Jobs Error:", error);

    return res.status(500).json({
      message: error.message,
    });
  }
};


// ==========================================
// USERS: GET SINGLE PUBLISHED JOB
// ==========================================

const getJobById = async (req, res) => {
  try {
    const job = await Job.findOne({
      _id: req.params.id,
      status: "published",
    });

    if (!job) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    return res.status(200).json(job);
  } catch (error) {
    return res.status(400).json({
      message: "Invalid job ID",
    });
  }
};


// ==========================================
// ADMIN: UPDATE JOB
// ==========================================

const updateJob = async (req, res) => {
  try {
    const allowedFields = [
      "title",
      "company",
      "location",
      "salary",
      "description",
      "skills",
      "employmentType",
      "experience",
      "eligibility",
      "applicationUrl",
      "status",
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (
      updates.applicationUrl !== undefined
    ) {
      try {
        const parsedUrl = new URL(updates.applicationUrl);

        if (!["http:", "https:"].includes(parsedUrl.protocol)) {
          throw new Error("Invalid protocol");
        }

        updates.applicationUrl = parsedUrl.toString();
      } catch {
        return res.status(400).json({
          message: "Invalid application URL",
        });
      }
    }

    if (updates.salary !== undefined) {
      updates.salary =
        updates.salary === "" || updates.salary == null
          ? null
          : Number(updates.salary);

      if (
        updates.salary !== null &&
        (!Number.isFinite(updates.salary) || updates.salary < 0)
      ) {
        return res.status(400).json({
          message: "Salary must be a valid non-negative number",
        });
      }
    }

    const job = await Job.findByIdAndUpdate(
      req.params.id,
      updates,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!job) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    return res.status(200).json({
      message: "Job updated successfully",
      job,
    });

  } catch (error) {
    console.error("Update Job Error:", error);

    return res.status(400).json({
      message: error.message,
    });
  }
};


// ==========================================
// ADMIN: PUBLISH / UNPUBLISH JOB
// ==========================================

const toggleJobPublish = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    job.status =
      job.status === "published" ? "draft" : "published";

    await job.save();

    return res.status(200).json({
      message: `Job ${job.status} successfully`,
      job,
    });

  } catch (error) {
    console.error("Toggle Publish Error:", error);

    return res.status(400).json({
      message: error.message,
    });
  }
};


// ==========================================
// ADMIN: DELETE JOB
// ==========================================

const deleteJob = async (req, res) => {
  try {
    const job = await Job.findByIdAndDelete(req.params.id);

    if (!job) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    return res.status(200).json({
      message: "Job deleted successfully",
    });

  } catch (error) {
    console.error("Delete Job Error:", error);

    return res.status(400).json({
      message: error.message,
    });
  }
};


// ==========================================
// ADMIN: DASHBOARD STATISTICS
// ==========================================

const getJobStats = async (req, res) => {
  try {
    const totalJobs = await Job.countDocuments();

    const publishedJobs = await Job.countDocuments({
      status: "published",
    });

    const draftJobs = await Job.countDocuments({
      status: "draft",
    });

    const recentJobs = await Job.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select("title company location status createdAt");

    return res.status(200).json({
      totalJobs,
      publishedJobs,
      draftJobs,
      recentJobs,
    });

  } catch (error) {
    console.error("Job Statistics Error:", error);

    return res.status(500).json({
      message: "Failed to fetch dashboard statistics",
    });
  }
};


// ==========================================
// EXPORT ALL CONTROLLERS
// ==========================================

module.exports = {
  createJob,
  getJobs,
  getJobById,
  getAdminJobs,
  updateJob,
  toggleJobPublish,
  deleteJob,
  getJobStats,
};
