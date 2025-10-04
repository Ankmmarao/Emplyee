import React, { useEffect, useState } from "react";
import { getEmployees } from "../services/api";
import EmployeeCard from "./EmployeeCard";

const EmployeeList = ({ refreshKey }) => {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    fetchData();
  }, [refreshKey]);

  const fetchData = async () => {
    const res = await getEmployees();
    setEmployees(res.data);
  };

  return (
    <div className="employee-list">
      {employees.map(emp => <EmployeeCard key={emp._id} emp={emp} refresh={fetchData} />)}
    </div>
  );
};

export default EmployeeList;
