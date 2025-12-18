import React, { useState, useEffect } from 'react';
import { loadFromLocalStorage } from '../utils/helpers';
import '../styles/AttendanceReport.css';

const AttendanceReport = () => {
  const [employees, setEmployees] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [reportType, setReportType] = useState('weekly');
  const [reportData, setReportData] = useState([]);

  useEffect(() => {
    let data = loadFromLocalStorage('emsData');

    if (!data || !data.employees) {
      fetch('/data.json')
        .then(res => res.json())
        .then(json => {
          setEmployees(json.employees || []);
          setAttendance(json.attendance || []);
        });
    } else {
      setEmployees(data.employees || []);
      setAttendance(data.attendance || []);
    }
  }, []);

  useEffect(() => {
    generateReport();
  },);

  const generateReport = () => {
    if (employees.length === 0 || attendance.length === 0) {
      setReportData([]);
      return;
    }

    const now = new Date();
    let startDate;
    let endDate;

    if (reportType === 'weekly') {
      startDate = new Date(now);
      startDate.setDate(now.getDate() - 7);
      endDate = now;
    } else if (reportType === 'monthly') {
      startDate = new Date(now.getFullYear(), now.getMonth(), 1);
      endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    } else {
      startDate = new Date(now.getFullYear(), 0, 1);
      endDate = new Date(now.getFullYear(), 11, 31);
    }

    const filteredAttendance = attendance.filter(att => {
      const d = new Date(att.date);
      return d >= startDate && d <= endDate;
    });

    const report = employees.map(emp => {
      const empAttendance = filteredAttendance.filter(
        att => String(att.employeeId) === String(emp.id)
      );

      const present = empAttendance.filter(a => a.status === 'Present').length;
      const absent = empAttendance.filter(a => a.status === 'Absent').length;
      const leave = empAttendance.filter(a => a.status === 'Leave').length;
      const total = present + absent + leave;

      return {
        ...emp,
        present,
        absent,
        leave,
        total,
        percentage: total ? ((present / total) * 100).toFixed(1) : '0.0'
      };
    });

    setReportData(report);
  };

  return (
    <div className="attendance-report">
      <div className="report-header">
        <h2>Attendance Report</h2>
        <select
          value={reportType}
          onChange={e => setReportType(e.target.value)}
          className="report-select"
        >
          <option value="weekly">Weekly Report</option>
          <option value="monthly">Monthly Report</option>
          <option value="yearly">Yearly Report</option>
        </select>
      </div>

      {reportData.length === 0 ? (
        <div className="no-data">
          No attendance data available for the selected period.
        </div>
      ) : (
        <div className="report-table">
          <table>
            <thead>
              <tr>
                <th>Employee Name</th>
                <th>Department</th>
                <th>Present</th>
                <th>Absent</th>
                <th>Leave</th>
                <th>Total Days</th>
                <th>Attendance %</th>
              </tr>
            </thead>
            <tbody>
              {reportData.map(emp => (
                <tr key={emp.id}>
                  <td>{emp.name}</td>
                  <td>{emp.department}</td>
                  <td className="present">{emp.present}</td>
                  <td className="absent">{emp.absent}</td>
                  <td className="leave">{emp.leave}</td>
                  <td>{emp.total}</td>
                  <td>
                    <span
                      className={`percentage ${
                        emp.percentage >= 80
                          ? 'good'
                          : emp.percentage >= 60
                          ? 'average'
                          : 'poor'
                      }`}
                    >
                      {emp.percentage}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AttendanceReport;
