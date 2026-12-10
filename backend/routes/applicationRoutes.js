const express = require("express");
const router = express.Router();

const {
  applyJob,
  getApplications,
  updateApplicationStatus,
} = require("../controllers/applicationController");

const { protect } = require("../middleware/authMiddleware");

// All application routes require authentication
router.post("/", protect, applyJob);
router.get("/", protect, getApplications);
router.put("/:id", protect, updateApplicationStatus);

module.exports = router;