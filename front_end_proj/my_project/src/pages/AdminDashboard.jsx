import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

const API = "http://localhost:3001";

const AdminDashboard = () => {
  const [movies, setMovies] = useState([]);
  const [users, setUsers] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    fetch(`${API}/movies`).then(res => res.json()).then(setMovies);
    fetch(`${API}/users`).then(res => res.json()).then(setUsers);
  }, []);

  const totalMovies = movies.length;
  const totalUsers = users.length;

  const totalFavorites = users.reduce(
    (acc, user) => acc + (user.favoriteMovies?.length || 0),
    0
  );

  return (
    <div className="dashboard">

      <h1>Admin Dashboard</h1>

      <div className="stats">
        <div className="stat-card">
          <h3>Movies</h3>
          <p>{totalMovies}</p>
        </div>

        <div className="stat-card">
          <h3>Users</h3>
          <p>{totalUsers}</p>
        </div>

        <div className="stat-card">
          <h3>Favorites</h3>
          <p>{totalFavorites}</p>
        </div>
      </div>

      
      <h2>Users</h2>

      <table className="table">
        <thead>
          <tr>
            <th>#</th>
            <th>Email</th>
            <th>Role</th>
            <th>Favorites</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user, index) => (
            <tr key={user.id}>
              <td>{index + 1}</td>
              <td>{user.email}</td>
              <td>{user.role}</td>
              <td>{user.favoriteMovies?.length || 0}</td>
            </tr>
          ))}
        </tbody>
      </table>

  
      <div className="movies-header">
        <h2>Movies</h2>

        <button
          className="edit-btn"
          onClick={() => navigate("/admin/movies")}
        >
          Edit Movies
        </button>
      </div>

      <table className="table">
        <thead>
          <tr>
            <th>#</th>
            <th>Title</th>
            <th>Year</th>
            <th>Genre</th>
          </tr>
        </thead>

        <tbody>
          {movies.map((movie, index) => (
            <tr key={movie.id}>
              <td>{index + 1}</td>
              <td>{movie.title}</td>
              <td>{movie.year}</td>
              <td>{movie.categories && movie.categories.length > 0 ? movie.categories.map(c => c.name).join(", ") : "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
};

export default AdminDashboard;