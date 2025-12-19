import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { loadFromLocalStorage, saveToLocalStorage, generateId } from '../utils/helpers';
import '../styles/Attendance.css';

const Attendance = () => {
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);
  const [attendance, setAttendance] = useState({});
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split('T')[0]
  );

  useEffect(() => {
    const loadData = async () => {
      try {
        // Fetch active employees from MongoDB API
        const response = await fetch('http://localhost:3002/api/attendance/today');
        const result = await response.json();
        
        if (result.status === 'success') {
          setEmployees(result.data);
          
          // Set current attendance status
          const currentAttendance = {};
          result.data.forEach(emp => {
            if (emp.attendanceStatus !== 'Not Marked') {
              currentAttendance[emp._id] = emp.attendanceStatus;
            }
          });
          setAttendance(currentAttendance);
        }
      } catch (error) {
        console.error('Error fetching attendance data:', error);
        // Fallback to localStorage if API fails
        let data = loadFromLocalStorage('emsData');
        if (!data || !data.employees) {
          const response = await fetch('/data.json');
          data = await response.json();
          saveToLocalStorage('emsData', data);
        }
        const activeEmployees = data.employees.filter(emp => emp.status === 'Active');
        setEmployees(activeEmployees);
      }
    };

    loadData();
  }, [selectedDate]);

  const handleAttendanceChange = (employeeId, status) => {
    setAttendance({
      ...attendance,
      [employeeId]: status
    });
  };

  const handleSave = async () => {
    try {
      const promises = Object.entries(attendance).map(([employeeId, status]) => 
        fetch('http://localhost:3002/api/attendance/mark', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            employeeId,
            status,
            date: selectedDate
          })
        })
      );

      await Promise.all(promises);
      alert('Attendance saved successfully to database!');
      
      const response = await fetch('http://localhost:3002/api/attendance/today');
      const result = await response.json();
      if (result.status === 'success') {
        setEmployees(result.data);
      }
    } catch (error) {
      console.error('Error saving attendance:', error);
      alert('Error saving attendance. Please try again.');
    }
  };

  return (
    <div className="attendance">
      <div className="attendance-header">
        <h2>Mark Attendance</h2>
        <div className="header-actions">
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="date-input"
          />
          <button
            className="report-btn"
            onClick={() => navigate('/attendance-report')}
          >
            View Reports
          </button>
        </div>
      </div>

      <div className="attendance-table">
        <table>
          <thead>
            <tr>
              <th>Employee Name</th>
              <th>Department</th>
              <th>Present</th>
              <th>Absent</th>
              <th>Leave</th>
            </tr>
          </thead>
          <tbody>
            {employees.map(employee => (
              <tr key={employee._id}>
                <td>{employee.name}</td>
                <td>{employee.department}</td>
                <td>
                  <input
                    type="radio"
                    name={`attendance-${employee._id}`}
                    checked={attendance[employee._id] === 'Present'}
                    onChange={() =>
                      handleAttendanceChange(employee._id, 'Present')
                    }
                  />
                </td>
                <td>
                  <input
                    type="radio"
                    name={`attendance-${employee._id}`}
                    checked={attendance[employee._id] === 'Absent'}
                    onChange={() =>
                      handleAttendanceChange(employee._id, 'Absent')
                    }
                  />
                </td>
                <td>
                  <input
                    type="radio"
                    name={`attendance-${employee._id}`}
                    checked={attendance[employee._id] === 'Leave'}
                    onChange={() =>
                      handleAttendanceChange(employee._id, 'Leave')
                    }
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="attendance-actions">
        <button className="save-btn" onClick={handleSave}>
          Save Attendance
        </button>
      </div>
    </div>
  );
};

export default Attendance;
