import express from "express";
import Attendance from "../models/Attendance.js";
import Employee from "../models/Employee.js";

const router = express.Router();

// Get all attendance records (with employee name)
// Get all attendance records with employee details
router.get("/", async (req, res) => {
  try {
    const records = await Attendance.find()
      .populate("employeeId", "name email") // ensures employee name/email is populated
      .sort({ date: -1 });
    res.json(records);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Mark attendance
router.post("/", async (req, res) => {
  const { employeeId, status } = req.body;
  try {
    const record = new Attendance({ employeeId, status });
    const saved = await record.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

export default router;
