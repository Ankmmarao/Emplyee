import express from "express";
import Task from "../models/Task.js";

const router = express.Router();

// GET all tasks
router.get("/", async (req, res) => {
  const tasks = await Task.find({});
  res.json(tasks);
});

// POST new task
router.post("/", async (req, res) => {
  const { title, assignedTo, status } = req.body;
  const task = new Task({ title, assignedTo, status });
  await task.save();
  res.json(task);
});

// PUT update task status
router.put("/:id", async (req, res) => {
  const { status } = req.body;
  const task = await Task.findByIdAndUpdate(req.params.id, { status }, { new: true });
  res.json(task);
});

// DELETE task
router.delete("/:id", async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: "Task deleted" });
});

export default router;
