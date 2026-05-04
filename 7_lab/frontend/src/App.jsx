import React, { useEffect, useState } from "react";
import Student from "./Student.jsx";
import Result from "./Result.jsx";
import "./style.css";

const sampleStudent = {
  name: "Ruhi",
  course: "BTech IT",
  marks: [
    { subject: "DBMS", mse: 20, ese: 60 },
    { subject: "CN", mse: 18, ese: 50 },
    { subject: "OS", mse: 25, ese: 65 },
    { subject: "SE", mse: 22, ese: 55 }
  ]
};

function App() {
  const [student, setStudent] = useState(sampleStudent);
  const [message, setMessage] = useState("Showing sample data");

  useEffect(() => {
    fetch("http://localhost:8000/fetch.php")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Backend request failed");
        }

        return response.json();
      })
      .then((rows) => {
        if (!Array.isArray(rows) || rows.length === 0) {
          return;
        }

        setStudent({
          name: rows[0].name,
          course: rows[0].course,
          marks: rows.map((row) => ({
            subject: row.subject,
            mse: Number(row.mse),
            ese: Number(row.ese)
          }))
        });
        setMessage("Loaded from database");
      })
      .catch(() => {
        setMessage("Backend not connected, showing sample data");
      });
  }, []);

  const handleMarkChange = (index, field, value) => {
    const mark = Math.max(0, Math.min(100, Number(value)));

    setStudent((currentStudent) => ({
      ...currentStudent,
      marks: currentStudent.marks.map((subjectMark, subjectIndex) => {
        if (subjectIndex !== index) {
          return subjectMark;
        }

        return {
          ...subjectMark,
          [field]: Number.isNaN(mark) ? 0 : mark
        };
      })
    }));
  };

  return (
    <main className="app-shell">
      <section className="result-panel">
        <header className="page-header">
          <p className="eyebrow">Academic Record</p>
          <h1>Student Result System</h1>
          <p className="source-status">{message}</p>
        </header>

        <Student
          name={student.name}
          course={student.course}
          marks={student.marks}
        />
        <Result marks={student.marks} onMarkChange={handleMarkChange} />
      </section>
    </main>
  );
}

export default App;
