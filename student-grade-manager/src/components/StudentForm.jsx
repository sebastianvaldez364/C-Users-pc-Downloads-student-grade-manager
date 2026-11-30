import { useState } from "react";

const COURSES = ["React", "JavaScript", "HTML/CSS"];

function StudentForm(props) {
  const [name, setName] = useState("");
  const [course, setCourse] = useState(COURSES[0]);
  const [grade, setGrade] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (name.trim() === "") {
      setError("Student name cannot be empty.");
      return;
    }

    const numericGrade = Number(grade);
    if (grade === "" || Number.isNaN(numericGrade)) {
      setError("Grade must be a number.");
      return;
    }
    if (numericGrade < 0 || numericGrade > 100) {
      setError("Grade must be between 0 and 100.");
      return;
    }

    props.onAdd({ name: name.trim(), course, grade: numericGrade });

    // Limpiar el formulario
    setName("");
    setCourse(COURSES[0]);
    setGrade("");
    setError("");
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="name">Student Name</label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ana"
        />
      </div>

      <div className="field">
        <label htmlFor="course">Course</label>
        <select
          id="course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
        >
          {COURSES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="grade">Grade</label>
        <input
          id="grade"
          type="number"
          value={grade}
          onChange={(e) => setGrade(e.target.value)}
          placeholder="0 - 100"
        />
      </div>

      {error && <p className="error">{error}</p>}

      <button type="submit" className="add">
        Add Student
      </button>
    </form>
  );
}

export default StudentForm;
