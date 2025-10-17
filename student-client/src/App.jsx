import { useEffect, useState } from 'react';
import './App.css';  // Make sure this line is present

function App() {
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({ name: "", roll_no: "", student_class: "", marks: "" });

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = () => {
    fetch("http://localhost:8000/myapi/students/")
      .then(res => res.json())
      .then(data => setStudents(data));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch("http://localhost:8000/myapi/students/", {
      method: "POST",
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    }).then(() => {
      fetchStudents();
      setFormData({ name: "", roll_no: "", student_class: "", marks: "" });
    });
  };

  const deleteStudent = (id) => {
    fetch(`http://localhost:8000/myapi/students/${id}/delete/`, {
      method: "DELETE",
    }).then(() => fetchStudents());
  };

  return (
    <div className="container">
      <h2>🎓 Student Record System</h2>

      <form onSubmit={handleSubmit} className="form">
        <input type="text" placeholder="Name" value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
        <input type="number" placeholder="Roll No" value={formData.roll_no}
          onChange={(e) => setFormData({ ...formData, roll_no: e.target.value })} required />
        <input type="text" placeholder="Class" value={formData.student_class}
          onChange={(e) => setFormData({ ...formData, student_class: e.target.value })} required />
        <input type="number" placeholder="Marks" value={formData.marks}
          onChange={(e) => setFormData({ ...formData, marks: e.target.value })} required />
        <button type="submit">Add Student</button>
      </form>

      <h3>📋 Student List</h3>
      <ul className="student-list">
        {students.map(stu => (
          <li key={stu.id}>
            <span>{stu.name} | Roll: {stu.roll_no} | Class: {stu.student_class} | Marks: {stu.marks}</span>
            <button onClick={() => deleteStudent(stu.id)} className="delete-btn">Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
