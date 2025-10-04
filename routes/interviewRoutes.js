import express from "express";
import Interview from "../models/interviewModel.js";

const router = express.Router();

// Create interview
router.post("/", async (req, res) => {
  try {
    const interview = new Interview(req.body);
    await interview.save();
    res.status(201).json(interview);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get all interviews
router.get("/", async (req, res) => {
  try {
    const interviews = await Interview.find().populate("candidate").populate("interviewer");
    res.json(interviews);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
