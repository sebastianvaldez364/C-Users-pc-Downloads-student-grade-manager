import { useState } from "react";
import StudentForm from "./components/StudentForm.jsx";
import StudentList from "./components/StudentList.jsx";

const FILTERS = ["All", "Passed", "Failed"];

function App() {
  // Estado compartido (Lifting State Up): vive en el padre
  const [students, setStudents] = useState([]);
  const [filter, setFilter] = useState("All");

  const addStudent = (student) => {
    setStudents([...students, { id: Date.now(), ...student }]);
  };

  // Función para eliminar: usa filter() y se envía como prop
  const deleteStudent = (id) => {
    const updatedStudents = students.filter((student) => student.id !== id);
    setStudents(updatedStudents);
  };

  const total = students.length;
  const average =
    total === 0
      ? 0
      : students.reduce((sum, student) => sum + student.grade, 0) / total;

  const visibleStudents = students.filter((student) => {
    if (filter === "Passed") return student.grade >= 70;
    if (filter === "Failed") return student.grade < 70;
    return true;
  });

  return (
    <div className="app">
      <h1>Student Grade Manager</h1>

      <StudentForm onAdd={addStudent} />

      <section className="summary">
        <p>Total students: {total}</p>
        <p>Class average: {Math.round(average * 10) / 10}</p>
      </section>

      <div className="filters">
        {FILTERS.map((name) => (
          <button
            key={name}
            type="button"
            className={filter === name ? "filter active" : "filter"}
            onClick={() => setFilter(name)}
          >
            {name}
          </button>
        ))}
      </div>

      <StudentList
        students={visibleStudents}
        hasStudents={total > 0}
        onDelete={deleteStudent}
      />
    </div>
  );
}

export default App;
