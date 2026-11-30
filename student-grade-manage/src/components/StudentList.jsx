import StudentCard from "./StudentCard.jsx";

function StudentList(props) {
  if (!props.hasStudents) {
    return <p className="empty">No students registered yet.</p>;
  }

  if (props.students.length === 0) {
    return <p className="empty">No students match this filter.</p>;
  }

  return (
    <div className="list">
      {props.students.map((student) => (
        <StudentCard
          key={student.id}
          student={student}
          onDelete={props.onDelete}
        />
      ))}
    </div>
  );
}

export default StudentList;
