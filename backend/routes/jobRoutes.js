
const express = require("express");
const router = express.Router();

const {
  getJobs,
  getJobById,
} = require("../controllers/jobController");

const { protect } = require("../middleware/authMiddleware");

// Only logged-in users can browse published jobs
router.get("/", protect, getJobs);
router.get("/:id", protect, getJobById);

module.exports = router;
