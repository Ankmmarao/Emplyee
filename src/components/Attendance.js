import React, { useState, useEffect } from "react";
import { getEmployeesList, getAttendance, markAttendance } from "../services/api";

const Attendance = () => {
  const [employees, setEmployees] = useState([]);
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [statusMap, setStatusMap] = useState({});

  useEffect(() => {
    fetchEmployees();
    fetchAttendance();
  }, []);

  const fetchEmployees = async () => {
    const res = await getEmployeesList();
    setEmployees(res.data);

    // Initialize status map
    const map = {};
    res.data.forEach(emp => (map[emp._id] = "Present"));
    setStatusMap(map);
  };

  const fetchAttendance = async () => {
    const res = await getAttendance();

    // Only keep records where employeeId exists and has a name
    const validRecords = res.data.filter(record => record.employeeId && record.employeeId.name);
    setAttendanceRecords(validRecords);
  };

  const handleMarkAttendance = async (empId) => {
    await markAttendance({ employeeId: empId, status: statusMap[empId] });
    fetchAttendance();
  };

  return (
    <div className="attendance-container">
      <h2>📋 Mark Attendance</h2>
      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {employees.map(emp => (
            <tr key={emp._id}>
              <td>{emp.name}</td>
              <td>{emp.email}</td>
              <td>
                <select
                  value={statusMap[emp._id]}
                  onChange={(e) =>
                    setStatusMap({ ...statusMap, [emp._id]: e.target.value })
                  }
                >
                  <option value="Present">Present</option>
                  <option value="Absent">Absent</option>
                  <option value="Leave">Leave</option>
                </select>
              </td>
              <td>
                <button className="btn" onClick={() => handleMarkAttendance(emp._id)}>
                  ✅ Mark
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>📅 Attendance Records</h2>
      <table className="table">
        <thead>
          <tr>
            <th>Employee</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {attendanceRecords.map((a, i) => (
            <tr key={i}>
              <td>{a.employeeId.name}</td>
              <td>{a.status}</td>
              <td>{new Date(a.date).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Attendance;
