import React, { useState, useEffect } from 'react';
import StudentList from './components/StudentList';
import StudentForm from './components/StudentForm';
import {
  getAllStudents,
  createStudent,
  updateStudent,
  deleteStudent,
} from './services/api';
import './App.css';

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);

  // Fetch all students on component mount
  useEffect(() => {
    fetchStudents();
  }, []);

  // Fetch all students from backend
  const fetchStudents = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getAllStudents();
      setStudents(data);
    } catch (err) {
      setError(
        'Failed to fetch students. Make sure the backend is running on http://localhost:8080'
      );
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Handle form submission for creating or updating a student
  const handleFormSubmit = async (formData) => {
    try {
      setError(null);

      if (selectedStudent) {
        // Update existing student
        await updateStudent(selectedStudent.id, formData);
        setSuccessMessage('Student updated successfully!');
      } else {
        // Create new student
        await createStudent(formData);
        setSuccessMessage('Student added successfully!');
      }

      // Clear form and refresh student list
      setIsFormVisible(false);
      setSelectedStudent(null);
      fetchStudents();

      // Clear success message after 3 seconds
      setTimeout(() => {
        setSuccessMessage('');
      }, 3000);
    } catch (err) {
      setError(
        selectedStudent
          ? 'Failed to update student. Please try again.'
          : 'Failed to add student. Please try again.'
      );
      console.error(err);
    }
  };

  // Handle edit button click
  const handleEdit = (student) => {
    setSelectedStudent(student);
    setIsFormVisible(true);
    setError(null);
  };

  // Handle delete button click
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        setError(null);
        await deleteStudent(id);
        setSuccessMessage('Student deleted successfully!');

        // Refresh student list
        fetchStudents();

        // Clear success message after 3 seconds
        setTimeout(() => {
          setSuccessMessage('');
        }, 3000);
      } catch (err) {
        setError('Failed to delete student. Please try again.');
        console.error(err);
      }
    }
  };

  // Handle cancel button in form
  const handleCancel = () => {
    setIsFormVisible(false);
    setSelectedStudent(null);
    setError(null);
  };

  // Handle add new student button
  const handleAddNewStudent = () => {
    setSelectedStudent(null);
    setIsFormVisible(true);
    setError(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1>Student Management System</h1>
          <p>Manage your students efficiently</p>
        </div>
      </header>

      <main className="app-main">
        <div className="container">
          {/* Success Message */}
          {successMessage && (
            <div className="success-message">
              <span>{successMessage}</span>
              <button
                className="close-btn"
                onClick={() => setSuccessMessage('')}
              >
                ×
              </button>
            </div>
          )}

          {/* Form Section */}
          {isFormVisible ? (
            <StudentForm
              onSubmit={handleFormSubmit}
              initialData={selectedStudent}
              onCancel={handleCancel}
            />
          ) : (
            <div className="add-button-container">
              <button className="btn btn-add-student" onClick={handleAddNewStudent}>
                + Add New Student
              </button>
            </div>
          )}

          {/* Student List Section */}
          <StudentList
            students={students}
            onEdit={handleEdit}
            onDelete={handleDelete}
            loading={loading}
            error={error}
          />
        </div>
      </main>

      <footer className="app-footer">
        <p>© 2024 Student Management System. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
