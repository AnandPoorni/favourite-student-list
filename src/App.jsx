import { Link, Route, Routes } from "react-router-dom";
import StudentList from "./pages/StudentList";
import FavouriteStudents from "./pages/FavouriteStudents";

function App() {
  return (
    <main className="app">
      <header className="topbar">
        <nav className="navigation">
          <Link to="/" className="nav-link">List of Students</Link>
          <Link to="/favourites" className="nav-link">Favourite Students</Link>
        </nav>
      </header>

      <section className="content">
        <Routes>
          <Route path="/" element={<StudentList />} />
          <Route path="/favourites" element={<FavouriteStudents />} />
          <Route path="*" element={<h2>Page not found</h2>} />
        </Routes>
      </section>
    </main>
  );
}

export default App;