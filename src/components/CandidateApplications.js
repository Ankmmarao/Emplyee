import React, { useEffect, useState } from "react";
import { getCandidates, updateCandidateStatus } from "../services/api";

const CandidateApplications = () => {
  const [candidates, setCandidates] = useState([]);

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

  const handleStatusChange = async (id, status) => {
    try {
      await updateCandidateStatus(id, { status });
      setCandidates((prev) =>
        prev.map((c) => (c._id === id ? { ...c, status } : c))
      );
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <h2>📄 Job Applications</h2>
      <table border="1" cellPadding="10" style={{ width: "100%" }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Skills</th>
            <th>Resume</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {candidates.map((candidate) => (
            <tr key={candidate._id}>
              <td>{candidate.name}</td>
              <td>{candidate.email}</td>
              <td>{candidate.skills}</td>
              <td>
                {candidate.resumeUrl ? (
                  <a href={candidate.resumeUrl} target="_blank" rel="noreferrer">
                    📄 View
                  </a>
                ) : (
                  "N/A"
                )}
              </td>
              <td>{candidate.status}</td>
              <td>
                <button
                  onClick={() => handleStatusChange(candidate._id, "shortlisted")}
                >
                  ✅ Approve
                </button>
                <button
                  onClick={() => handleStatusChange(candidate._id, "rejected")}
                >
                  ❌ Reject
                </button>
                <button
                  onClick={() => handleStatusChange(candidate._id, "underreview")}
                >
                  ⏳ Under Review
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CandidateApplications;
