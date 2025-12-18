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
      let data = loadFromLocalStorage('emsData');

      if (!data || !data.employees) {
        const response = await fetch('/data.json');
        data = await response.json();
        saveToLocalStorage('emsData', data);
      }

      const activeEmployees = data.employees.filter(
        emp => emp.status === 'Active'
      );
      setEmployees(activeEmployees);

      const todayAttendance = {};
      data.attendance
        .filter(att => att.date === selectedDate)
        .forEach(att => {
          todayAttendance[att.employeeId] = att.status;
        });

      setAttendance(todayAttendance);
    };

    loadData();
  }, [selectedDate]);

  const handleAttendanceChange = (employeeId, status) => {
    setAttendance({
      ...attendance,
      [employeeId]: status
    });
  };

  const handleSave = () => {
    const data = loadFromLocalStorage('emsData');

    const filteredAttendance = data.attendance.filter(
      att => att.date !== selectedDate
    );

    const newAttendanceRecords = Object.entries(attendance).map(
      ([employeeId, status]) => ({
        id: generateId(),
        employeeId,
        date: selectedDate,
        status
      })
    );

    const updatedAttendance = [
      ...filteredAttendance,
      ...newAttendanceRecords
    ];

    saveToLocalStorage('emsData', {
      ...data,
      attendance: updatedAttendance
    });

    alert('Attendance saved successfully!');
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
              <tr key={employee.id}>
                <td>{employee.name}</td>
                <td>{employee.department}</td>
                <td>
                  <input
                    type="radio"
                    name={`attendance-${employee.id}`}
                    checked={attendance[employee.id] === 'Present'}
                    onChange={() =>
                      handleAttendanceChange(employee.id, 'Present')
                    }
                  />
                </td>
                <td>
                  <input
                    type="radio"
                    name={`attendance-${employee.id}`}
                    checked={attendance[employee.id] === 'Absent'}
                    onChange={() =>
                      handleAttendanceChange(employee.id, 'Absent')
                    }
                  />
                </td>
                <td>
                  <input
                    type="radio"
                    name={`attendance-${employee.id}`}
                    checked={attendance[employee.id] === 'Leave'}
                    onChange={() =>
                      handleAttendanceChange(employee.id, 'Leave')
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
