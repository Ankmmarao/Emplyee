import express from "express";
import Employee from "../models/Employee.js";

const router = express.Router();

// GET all
router.get("/", async (req, res) => {
  const employees = await Employee.find();
  res.json(employees);
});

// POST add
router.post("/", async (req, res) => {
  const newEmp = new Employee(req.body);
  await newEmp.save();
  res.json(newEmp);
});

// PUT update
router.put("/:id", async (req, res) => {
  const updated = await Employee.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

// DELETE
router.delete("/:id", async (req, res) => {
  await Employee.findByIdAndDelete(req.params.id);
  res.json({ message: "Employee deleted" });
});

export default router;
