import React, { useState, useEffect } from "react";
import { getEmployees, updateEmployee } from "../services/api";

const EmployeeUpdate = ({ email, onCancel, refresh }) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "",
    role: "",
    salary: "",
  });

  // Fetch employee details by email
  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const res = await getEmployees();
        const emp = res.data.find((e) => e.email === email);
        if (emp) setForm(emp);
      } catch (err) {
        console.error("Failed to fetch employee:", err);
      }
    };
    fetchEmployee();
  }, [email]);

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateEmployee(form._id, form); // update by _id from fetched record
      refresh();
      onCancel();
    } catch (err) {
      console.error("Update failed", err);
    }
  };

  return (
    <div className="update-container">
      <h2 className="form-title">✏️ Update Employee</h2>
      <form className="form" onSubmit={handleSubmit}>
        <input
          className="input"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          className="input"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          className="input"
          placeholder="Department"
          value={form.department}
          onChange={(e) => setForm({ ...form, department: e.target.value })}
        />
        <input
          className="input"
          placeholder="Role"
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
        />
        <input
          className="input"
          type="number"
          placeholder="Salary"
          value={form.salary}
          onChange={(e) => setForm({ ...form, salary: e.target.value })}
        />
        <div className="button-group">
          <button className="btn update-btn" type="submit">
            ✅ Save Changes
          </button>
          <button className="btn cancel-btn" type="button" onClick={onCancel}>
            ❌ Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default EmployeeUpdate;
