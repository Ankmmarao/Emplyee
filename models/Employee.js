import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema({
  name: String,
  email: String,
  department: String,
  role: String,
  salary: Number
});

export default mongoose.model("Employee", employeeSchema);
