import React, { useEffect, useState } from "react";
import { getCandidates } from "../services/api"; // fetch from backend

const CandidateList = () => {
  const [candidates, setCandidates] = useState([]);
  const [filter, setFilter] = useState("all"); // "all", "shortlisted", "rejected", "underreview"

  const fetchCandidates = async () => {
    try {
      const res = await getCandidates();
      setCandidates(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchCandidates();
  }, []);

  const filteredCandidates =
    filter === "all"
      ? candidates
      : candidates.filter((c) => c.status === filter);

  return (
    <div>
      <h2>📋 Candidates</h2>

      {/* Status Filter Buttons */}
      <div style={{ marginBottom: "10px" }}>
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("shortlisted")}>✅ Shortlisted</button>
        <button onClick={() => setFilter("rejected")}>❌ Rejected</button>
        <button onClick={() => setFilter("underreview")}>⏳ Under Review</button>
      </div>

      {/* Candidate Table */}
      <table border="1" cellPadding="10" style={{ width: "100%" }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Skills</th>
            <th>Resume</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {filteredCandidates.map((c) => (
            <tr key={c._id}>
              <td>{c.name}</td>
              <td>{c.email}</td>
              <td>{c.skills}</td>
              <td>
                {c.resumeUrl ? (
                  <a href={c.resumeUrl} target="_blank" rel="noreferrer">
                    📄 View
                  </a>
                ) : (
                  "N/A"
                )}
              </td>
              <td>
                {c.status === "shortlisted" && <span>✅ Shortlisted</span>}
                {c.status === "rejected" && <span>❌ Rejected</span>}
                {c.status === "underreview" && <span>⏳ Under Review</span>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CandidateList;
