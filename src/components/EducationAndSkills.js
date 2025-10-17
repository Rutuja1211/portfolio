import React from "react";
import "./EducationAndSkills.css";

function EducationAndSkills() {
  return (
    <div className="education-container">
      <h1>Education & Skills</h1>

      {/* 🎓 Education Section */}
      <div className="education-section">
        <h2>My Education</h2>
        <table className="education-table">
          <thead>
            <tr>
              <th>Qualification</th>
              <th>Institute</th>
              <th>Year</th>
              <th>Percentage / CGPA</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>B.Tech (TY - B Division)</td>
              <td>Pimpri Chinchwad University</td>
              <td>2023 - Present</td>
              <td>8.6 CGPA</td>
            </tr>
            <tr>
              <td>12th (HSC)</td>
              <td>Modern College, Pune</td>
              <td>2022</td>
              <td>85%</td>
            </tr>
            <tr>
              <td>10th (SSC)</td>
              <td>St. Mary’s School, Pune</td>
              <td>2020</td>
              <td>90%</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* 💻 Skills Section */}
      <div className="skills-section">
        <h2>My Skills</h2>
        <div className="skills-buttons">
          <button>HTML</button>
          <button>CSS</button>
          <button>JavaScript</button>
          <button>React.js</button>
          <button>Node.js</button>
          <button>MongoDB</button>
          <button>Git & GitHub</button>
          <button>Python</button>
          <button>SQL</button>
        </div>
      </div>
    </div>
  );
}

export default EducationAndSkills;

