import express from "express";
import Candidate from "../models/Candidate.js";
import multer from "multer";
const router = express.Router()
router.get("/", async (req, res) => {
  try {
    const candidates = await Candidate.find();
    res.json(candidates);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
});
router.put("/:id/status", async (req, res) => {
  const { status } = req.body;
  if (!["shortlisted", "rejected", "underreview"].includes(status)) {
    return res.status(400).json({ message: "Invalid status" });
  }
  try {
    const candidate = await Candidate.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    res.json(candidate);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
});
// Optional: GET by status
router.get("/status/:status", async (req, res) => {
  try {
    const candidates = await Candidate.find({ status: req.params.status });
    res.json(candidates);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
});
// Resume upload setup
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/resumes/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage });


// Apply for a job
router.post("/", upload.single("resume"), async (req, res) => {
  try {
    const { name, email, skills } = req.body;
    const resumeUrl = req.file ? `/uploads/resumes/${req.file.filename}` : "";
    const candidate = new Candidate({ name, email, skills, resumeUrl });
    await candidate.save();
    res.status(201).json({ message: "Candidate added successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});


// Get all candidates
router.get("/", async (req, res) => {
  const candidates = await Candidate.find().populate("appliedJob");
  res.json(candidates);
});

// Shortlist candidate
router.put("/shortlist/:id", async (req, res) => {
  const candidate = await Candidate.findByIdAndUpdate(req.params.id, { status: "Shortlisted" }, { new: true });
  res.json(candidate);
});

export default router;
