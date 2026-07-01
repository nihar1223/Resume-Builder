import React, { useState } from "react";
import "./App.css";

function App() {
  const [resumeData, setResumeData] = useState({
    name: "",
    title: "",
    email: "",
    phone: "",
    education: "",
    experience: "",
    skills: ""
  });

  const handleChange = (e) => {
    setResumeData({ ...resumeData, [e.target.name]: e.target.value });
  };

  return (
    <div className="app">
      <h1>Advanced Resume Builder</h1>

      {/* Form */}
      <div className="form">
        <input name="name" placeholder="Full Name" value={resumeData.name} onChange={handleChange} />
        <input name="title" placeholder="Job Title" value={resumeData.title} onChange={handleChange} />
        <input name="email" placeholder="Email" value={resumeData.email} onChange={handleChange} />
        <input name="phone" placeholder="Phone" value={resumeData.phone} onChange={handleChange} />
        <textarea name="education" placeholder="Education" value={resumeData.education} onChange={handleChange} />
        <textarea name="experience" placeholder="Experience" value={resumeData.experience} onChange={handleChange} />
        <textarea name="skills" placeholder="Skills" value={resumeData.skills} onChange={handleChange} />
      </div>

      {/* Advanced Template Preview */}
      <div className="advanced-template">
        <div className="left-column">
          <div className="profile-pic">
            <img src="https://via.placeholder.com/120" alt="Profile" />
          </div>
          <h2>{resumeData.name}</h2>
          <h4>{resumeData.title}</h4>
          <p>📧 {resumeData.email}</p>
          <p>📞 {resumeData.phone}</p>
          <h3>Skills</h3>
          <p>{resumeData.skills}</p>
        </div>

        <div className="right-column">
          <h3>🎓 Education</h3>
          <p>{resumeData.education}</p>
          <h3>💼 Experience</h3>
          <p>{resumeData.experience}</p>
        </div>
      </div>
    </div>
  );
}

export default App;
