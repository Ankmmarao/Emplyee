import React, { useState } from "react";
import { addEmployee } from "../services/api";

const EmployeeForm = ({ refresh }) => {
  const [form, setForm] = useState({ name: "", email: "", department: "", role: "", salary: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addEmployee(form);
    setForm({ name: "", email: "", department: "", role: "", salary: "" });
    
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input className="input" placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
      <input className="input" placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
      <input className="input" placeholder="Department" value={form.department} onChange={e => setForm({ ...form, department: e.target.value })} />
      <input className="input" placeholder="Role" value={form.role} onChange={e => setForm({ ...form, role: e.target.value })} />
      <input className="input" type="number" placeholder="Salary" value={form.salary} onChange={e => setForm({ ...form, salary: e.target.value })} />
      <button className="btn" type="submit">Add Employee</button>
    </form>
  );
};

export default EmployeeForm;
