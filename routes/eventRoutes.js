import express from "express";
import Event from "../models/Event.js";

const router = express.Router();

// GET all events
router.get("/", async (req, res) => {
  const events = await Event.find({});
  res.json(events);
});

// POST new event
router.post("/", async (req, res) => {
  const { title, date, createdBy } = req.body;
  const event = new Event({ title, date, createdBy });
  await event.save();
  res.json(event);
});

// DELETE event
router.delete("/:id", async (req, res) => {
  await Event.findByIdAndDelete(req.params.id);
  res.json({ message: "Event deleted" });
});

export default router;
