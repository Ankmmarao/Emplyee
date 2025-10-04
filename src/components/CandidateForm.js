import React, { useState, useEffect } from "react";
import { getJobs, applyCandidate } from "../services/api";

const CandidateForm = () => {
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    skills: "",
    experience: "",
    appliedJob: "",
    resume: null
  });

  // Fetch available jobs
  useEffect(() => {
    const fetchJobs = async () => {
      const res = await getJobs();
      setJobs(res.data);
    };
    fetchJobs();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("email", form.email);
    formData.append("skills", form.skills);
    formData.append("experience", form.experience);
    formData.append("appliedJob", form.appliedJob);
    formData.append("resume", form.resume);

    await applyCandidate(formData);
    alert("Application submitted!");
    setForm({ name: "", email: "", skills: "", experience: "", appliedJob: "", resume: null });
  };

  return (
    <div>
      <h2>📝 Apply for a Job</h2>
      <form onSubmit={handleSubmit} className="form">
        <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
        <input placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
        <input placeholder="Skills (comma separated)" value={form.skills} onChange={e => setForm({ ...form, skills: e.target.value })} required />
        <input type="number" placeholder="Experience (years)" value={form.experience} onChange={e => setForm({ ...form, experience: e.target.value })} required />
        
        <select value={form.appliedJob} onChange={e => setForm({ ...form, appliedJob: e.target.value })} required>
          <option value="">Select Job</option>
          {jobs.map(job => (
            <option key={job._id} value={job._id}>{job.title} - {job.department}</option>
          ))}
        </select>

        <input type="file" onChange={e => setForm({ ...form, resume: e.target.files[0] })} required />

        <button type="submit">Submit Application</button>
      </form>
    </div>
  );
};

export default CandidateForm;
