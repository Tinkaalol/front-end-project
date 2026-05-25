import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Login from './pages/Login';
import Register from './pages/Register';
import Success from './pages/Success';

import AdminMoviesPage from './pages/AdminMoviesPage';
import HomePage from './pages/HomePage';
import MoviesPage from './pages/MoviesPage';
import MovieDetailPage from "./pages/MovieDetailPage";
import ProfilePage from "./pages/ProfilePage"
import ProtectedRoute from './routes/ProtectedRoute';
import AdminDashboard from './pages/AdminDashboard';

import './App.css'


function App() {
  return (
    <Router>
      <Navbar />

      <Routes>

     
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/success" element={<Success />} />

        
        <Route path="/profile" element={
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
        } />

        <Route path="/home" element={
          <ProtectedRoute>
            <HomePage />
          </ProtectedRoute>
        } />

        <Route path="/movies" element={
          <ProtectedRoute>
            <MoviesPage />
          </ProtectedRoute>
        } />

        <Route path="/movie/:id" element={
          <ProtectedRoute>
            <MovieDetailPage />
          </ProtectedRoute>
        } />

   
        <Route path="/admin" element={
          <ProtectedRoute role="admin">
            <AdminDashboard />
          </ProtectedRoute>
        } />

        <Route path="/admin/movies" element={
          <ProtectedRoute role="admin">
            <AdminMoviesPage />
          </ProtectedRoute>
        } />

     
        <Route path="/" element={<Register />} />

      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
