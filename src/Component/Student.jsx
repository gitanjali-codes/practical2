import React from "react";

function Student(props) {
  return (
    <div className="student-card">
      <div className="student-icon">👨‍🎓</div>

      <h2>{props.name}</h2>

      <div className="details">
        <p>
          <strong>Roll No:</strong> {props.rollNo}
        </p>

        <p>
          <strong>Course:</strong> {props.course}
        </p>

        <p>
          <strong>Marks:</strong> {props.marks}
        </p>
      </div>

      <button>View Details</button>
    </div>
  );
}

export default Student;