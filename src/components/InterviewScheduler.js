import React, { useEffect, useState } from "react";
import { getCandidates, getEmployees, scheduleInterview, getInterviews } from "../services/api";

const InterviewScheduler = () => {
  const [candidates, setCandidates] = useState([]);
  const [interviewers, setInterviewers] = useState([]);
  const [interviews, setInterviews] = useState([]);
  const [form, setForm] = useState({ candidate: "", interviewer: "", date: "", mode: "Online" });

  useEffect(() => {
    fetchCandidates();
    fetchInterviewers();
    fetchInterviews();
  }, []);

  const fetchCandidates = async () => setCandidates((await getCandidates()).data);
  const fetchInterviewers = async () => setInterviewers((await getEmployees()).data);
  const fetchInterviews = async () => setInterviews((await getInterviews()).data);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await scheduleInterview(form);
    setForm({ candidate: "", interviewer: "", date: "", mode: "Online" });
    fetchInterviews();
    alert("Interview Scheduled!");
  };

  return (
    <div>
      <h2>📅 Schedule Interview</h2>
      <form onSubmit={handleSubmit}>
        <select required value={form.candidate} onChange={e => setForm({ ...form, candidate: e.target.value })}>
          <option value="">Select Candidate</option>
          {candidates.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
        </select>

        <select required value={form.interviewer} onChange={e => setForm({ ...form, interviewer: e.target.value })}>
          <option value="">Select Interviewer</option>
          {interviewers.map(emp => <option key={emp._id} value={emp._id}>{emp.name}</option>)}
        </select>

        <input type="datetime-local" required value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />

        <select value={form.mode} onChange={e => setForm({ ...form, mode: e.target.value })}>
          <option value="Online">Online</option>
          <option value="Offline">Offline</option>
        </select>

        <button type="submit">Schedule</button>
      </form>

      <h3>Scheduled Interviews</h3>
      <ul>
        {interviews.map(i => (
          <li key={i._id}>
            {i.candidate?.name} with {i.interviewer?.name} on {new Date(i.date).toLocaleString()} ({i.mode}) - {i.status}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default InterviewScheduler;
