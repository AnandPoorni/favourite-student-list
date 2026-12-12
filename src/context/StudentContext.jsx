import { createContext, useState } from "react";

export const StudentContext = createContext(null);

export function StudentProvider({ children }) {
  const [favourites, setFavourites] = useState([]);

  function addFavourite(student) {
    // some() checks whether this student is already in the favourites array.
    const alreadyAdded = favourites.some((item) => item.id === student.id);

    if (!alreadyAdded) {
      setFavourites((currentFavourites) => [...currentFavourites, student]);
    }
  }

  function removeFavourite(studentId) {
    // filter() creates a new array without the selected student.
    setFavourites((currentFavourites) =>
      currentFavourites.filter((item) => item.id !== studentId)
    );
  }

  return (
    <StudentContext.Provider
      value={{ favourites, addFavourite, removeFavourite }}
    >
      {children}
    </StudentContext.Provider>
  );
}