import React from "react";
import { Link } from "react-router-dom";

function LessonsPage() {
  return (
    <div style={{ textAlign: "center", marginTop: 40 }}>
      <h1>📚 Learn English with Video Lessons</h1>

      <div style={{ marginTop: 30 }}>
        <h3>Available Lessons</h3>
        <ul style={{ listStyle: "none", padding: 0 }}>
          <li style={{ margin: "10px 0" }}>
            <Link to="/lesson/1">Lesson 1: How to Greet Someone in English</Link>
          </li>
          <li style={{ margin: "10px 0", color: "gray" }}>
            Lesson 2: (Coming Soon)
          </li>
        </ul>
      </div>
    </div>
  );
}

export default LessonsPage;
