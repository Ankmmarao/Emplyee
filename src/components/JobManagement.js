import React, { useState, useEffect } from "react";
import { getJobs, addJob, deleteJob } from "../services/api";

const JobManagement = () => {
  const [jobs, setJobs] = useState([]);
  const [newJob, setNewJob] = useState({ title: "", department: "", location: "", description: "" });

  const fetchJobs = async () => {
    const res = await getJobs();
    setJobs(res.data);
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleAdd = async () => {
    await addJob(newJob);
    setNewJob({ title: "", department: "", location: "", description: "" });
    fetchJobs();
  };

  const handleDelete = async (id) => {
    await deleteJob(id);
    fetchJobs();
  };

  return (
    <div>
      <h2>📌 Job Postings</h2>
      <input placeholder="Title" value={newJob.title} onChange={e => setNewJob({ ...newJob, title: e.target.value })} />
      <input placeholder="Department" value={newJob.department} onChange={e => setNewJob({ ...newJob, department: e.target.value })} />
      <input placeholder="Location" value={newJob.location} onChange={e => setNewJob({ ...newJob, location: e.target.value })} />
      <input placeholder="Description" value={newJob.description} onChange={e => setNewJob({ ...newJob, description: e.target.value })} />
      <button onClick={handleAdd}>Add Job</button>

      <ul>
        {jobs.map(job => (
          <li key={job._id}>
            {job.title} - {job.department} ({job.location})
            <button onClick={() => handleDelete(job._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default JobManagement;
