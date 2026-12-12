import { useContext } from "react";
import { StudentContext } from "../context/StudentContext";
import { students } from "../data/students";

function StudentList() {
  const { favourites, addFavourite } = useContext(StudentContext);

  return (
    <>
      <h1>List of Students</h1>
      <p className="subtitle">Choose a student to add to your favourites.</p>

      <div className="student-list">
        {students.map((student) => {
          const isFavourite = favourites.some(
            (favourite) => favourite.id === student.id
          );

          return (
            <article className="student-row" key={student.id}>
              <div className="student-details">
                <span className="student-number">{student.id}.</span>
                <div>
                  <strong>{student.name}</strong>
                  <small>Roll No: {student.rollNumber}</small>
                </div>
              </div>

              <button
                className="button button-dark"
                disabled={isFavourite}
                onClick={() => addFavourite(student)}
              >
                {isFavourite ? "Added to Favourite" : "Add to Favourite"}
              </button>
            </article>
          );
        })}
      </div>
    </>
  );
}

export default StudentList;