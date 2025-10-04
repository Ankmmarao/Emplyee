import React from "react";
import { deleteEmployee } from "../services/api";

const EmployeeCard = ({ emp, refresh }) => {
  const handleDelete = async () => {
    await deleteEmployee(emp._id);
    refresh();
  };

  return (
    <div className="card">
      <h3>{emp.name}</h3>
      <p><b>Role:</b> {emp.role}</p>
      <p><b>Dept:</b> {emp.department}</p>
      <p><b>Email:</b> {emp.email}</p>
      <p><b>Salary:</b> ${emp.salary}</p>
      <button className="btn-delete" onClick={handleDelete}>Delete</button>
    </div>
  );
};

export default EmployeeCard;
