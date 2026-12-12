import { useContext } from "react";
import { StudentContext } from "../context/StudentContext";

function FavouriteStudents() {
  const { favourites, removeFavourite } = useContext(StudentContext);

  return (
    <>
      <h1>Favourite Students</h1>
      <p className="subtitle">Your selected students appear here.</p>

      {favourites.length === 0 ? (
        <p className="empty-message">No favourite students added yet.</p>
      ) : (
        <div className="student-list">
          {favourites.map((student, index) => (
            <article className="student-row" key={student.id}>
              <div className="student-details">
                <span className="student-number">{index + 1}.</span>
                <div>
                  <strong>{student.name}</strong>
                  <small>Roll No: {student.rollNumber}</small>
                </div>
              </div>

              <button
                className="button button-remove"
                onClick={() => removeFavourite(student.id)}
              >
                Remove
              </button>
            </article>
          ))}
        </div>
      )}
    </>
  );
}

export default FavouriteStudents;