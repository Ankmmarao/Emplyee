import mongoose from "mongoose";

const taskSchema = mongoose.Schema({
  title: { type: String, required: true },
  assignedTo: { type: String, required: true }, // can be employee email or ID
  status: { type: String, enum: ["Todo", "In Progress", "Done"], default: "Todo" },
  createdAt: { type: Date, default: Date.now },
});

const Task = mongoose.model("Task", taskSchema);
export default Task;
