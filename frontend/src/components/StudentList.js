import React from 'react';
import './StudentList.css';

const StudentList = ({ students, onEdit, onDelete, loading, error }) => {
  if (loading) {
    return <div className="loading-message">Loading students...</div>;
  }

  if (error) {
    return <div className="error-message-banner">{error}</div>;
  }

  if (!students || students.length === 0) {
    return (
      <div className="no-data-message">
        <p>No students found. Add a new student to get started!</p>
      </div>
    );
  }

  return (
    <div className="student-list-container">
      <h2>Students List</h2>
      <div className="table-wrapper">
        <table className="student-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Course</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.email}</td>
                <td>{student.course}</td>
                <td className="actions-cell">
                  <button
                    className="btn-action btn-edit"
                    onClick={() => onEdit(student)}
                    title="Edit student"
                  >
                    Edit
                  </button>
                  <button
                    className="btn-action btn-delete"
                    onClick={() => onDelete(student.id)}
                    title="Delete student"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentList;
