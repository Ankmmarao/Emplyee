import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import employeeRoutes from "./routes/employeeRoutes.js";
import attendanceRoutes from "./routes/attendance.js";
import taskRoutes from "./routes/taskRoutes.js"; // NEW
import eventRoutes from "./routes/eventRoutes.js"; // NEW
import { createServer } from "http";
import { Server } from "socket.io";
import jobRoutes from "./routes/jobRoutes.js";
import candidateRoutes from "./routes/candidateRoutes.js";
dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/employees", employeeRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use("/api/tasks", taskRoutes); // NEW
app.use("/api/events", eventRoutes); // NEW
app.use("/api/jobs", jobRoutes);
app.use("/api/candidates", candidateRoutes);
// HTTP server + Socket.io for chat
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: { origin: "*" },
});

// Socket.io chat logic
io.on("connection", (socket) => {
  console.log("New client connected");

  socket.on("send_message", (msg) => {
    io.emit("receive_message", msg); // broadcast to all
  });

  socket.on("disconnect", () => console.log("Client disconnected"));
});

// Start server
const PORT = process.env.PORT || 5000;
httpServer.listen(PORT, () => console.log(`Server running on port ${PORT}`));
