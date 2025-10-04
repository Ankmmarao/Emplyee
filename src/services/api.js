import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:5000/api" });

export const getEmployees = () => API.get("/employees");
export const addEmployee = (data) => API.post("/employees", data);
export const updateEmployee = (id, data) => API.put(`/employees/${id}`, data);
export const deleteEmployee = (id) => API.delete(`/employees/${id}`);

export const getAttendance = () => API.get("/attendance");
export const markAttendance = (data) => API.post("/attendance", data);
export const getEmployeesList = () => API.get("/employees");
export const getEvents = () => API.get("/events");
export const addEvent = (data) => API.post("/events", data);
export const deleteEvent = (id) => API.delete(`/events/${id}`);

// ---------------- Task APIs ----------------
export const getTasks = () => API.get("/tasks");
export const addTask = (data) => API.post("/tasks", data);
export const updateTask = (id, data) => API.put(`/tasks/${id}`, data);
export const deleteTask = (id) => API.delete(`/tasks/${id}`);


export const getJobs = () => API.get("/jobs");
export const addJob = (data) => API.post("/jobs", data);
export const updateJob = (id, data) => API.put(`/jobs/${id}`, data);
export const deleteJob = (id) => API.delete(`/jobs/${id}`);

// Candidates
export const getCandidates = () => API.get("/candidates");
export const applyCandidate = (formData) => API.post("/candidates", formData); // use FormData for resume
export const shortlistCandidate = (id) => API.put(`/candidates/shortlist/${id}`);
export const updateCandidateStatus = (id, data) =>
  API.put(`/candidates/${id}/status`, data);

// Interviews
export const scheduleInterview = (data) => API.post("/interviews", data);
export const getInterviews = () => API.get("/interviews");
export const updateInterview = (id, data) => API.put(`/interviews/${id}`, data);
