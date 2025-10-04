import mongoose from "mongoose";

const candidateSchema = new mongoose.Schema({
  name: String,
  email: String,
  skills: [String],
  experience: Number,
  resumeUrl: String,
  appliedJob: { type: mongoose.Schema.Types.ObjectId, ref: "Job" },
  status: {
      type: String,
      enum: ["shortlisted", "rejected", "underreview"],
      default: "underreview",
    }, // Applied, Shortlisted, Interview, Hired, Rejected
});

export default mongoose.model("Candidate", candidateSchema);
