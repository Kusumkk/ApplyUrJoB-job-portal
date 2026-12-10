
const express = require("express");
const router = express.Router();

const {
  createJob,
  getAdminJobs,
  updateJob,
  toggleJobPublish,
  deleteJob,
  getJobStats,
} = require("../controllers/jobController");

const { protect } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/adminMiddleware");

// All routes below require Admin authentication
router.use(protect, adminOnly);

// Dashboard statistics
router.get("/stats", getJobStats);

// Job management
router.post("/jobs", createJob);
router.get("/jobs", getAdminJobs);
router.put("/jobs/:id", updateJob);
router.patch("/jobs/:id/publish", toggleJobPublish);
router.delete("/jobs/:id", deleteJob);

module.exports = router;
