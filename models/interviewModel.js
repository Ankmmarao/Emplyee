import mongoose from "mongoose";

const interviewSchema = mongoose.Schema({
  candidate: { type: mongoose.Schema.Types.ObjectId, ref: "Candidate", required: true },
  interviewer: { type: mongoose.Schema.Types.ObjectId, ref: "Employee", required: true },
  date: { type: Date, required: true },
  mode: { type: String, enum: ["Online", "Offline"], default: "Online" },
  status: { type: String, enum: ["Scheduled", "Completed", "Cancelled"], default: "Scheduled" },
});

export default mongoose.model("Interview", interviewSchema);
