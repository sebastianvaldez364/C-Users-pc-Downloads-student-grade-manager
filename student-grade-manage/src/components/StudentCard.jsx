function StudentCard(props) {
  const { id, name, course, grade } = props.student;
  const status = grade >= 70 ? "Passed" : "Failed";

  return (
    <div className="card">
      <h3>{name}</h3>
      <p>Course: {course}</p>
      <p>Grade: {grade}</p>
      <p>
        Status:{" "}
        <span className={status === "Passed" ? "passed" : "failed"}>
          {status}
        </span>
      </p>
      <button
        type="button"
        className="delete"
        onClick={() => props.onDelete(id)}
      >
        Delete Student
      </button>
    </div>
  );
}

export default StudentCard;
