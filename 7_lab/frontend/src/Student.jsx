import React from "react";

function Student({ name, course, marks }) {
  return (
    <div className="student-details">
      <h2>Student Details</h2>
      <p><strong>Name:</strong> {name}</p>
      <p><strong>Course:</strong> {course}</p>
      <p><strong>Total Subjects:</strong> {marks.length}</p>
    </div>
  );
}

export default Student;
