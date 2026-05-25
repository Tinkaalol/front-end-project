import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { getCategories, getCountries } from "../../api/client";
import { fetchMovies } from "../redux/actions/moviesActions";
import "./Movies.css";

const MoviesPage = () => {
  const dispatch = useDispatch();
  const movies = useSelector(state => state.movies.movies) || [];
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [countries, setCountries] = useState([]);

  const [filters, setFilters] = useState({
    search: "",
    category: "",
    country: "",
    year: ""
  });

  useEffect(() => {
    dispatch(fetchMovies());
    getCategories().then(setCategories);
    getCountries().then(setCountries);
  }, [dispatch]);

  const isNew = (movie) => {
    if (!movie.createdAt) return false;
    return Date.now() - new Date(movie.createdAt).getTime() < 7 * 24 * 60 * 60 * 1000;
  };

  const filteredMovies = movies.filter(m => {
    const categoryMatch = filters.category
      ? m.categories && m.categories.some(c => String(c.id) === String(filters.category))
      : true;

    const countryMatch = filters.country
      ? m.country && String(m.country.id) === String(filters.country)
      : true;

    const yearMatch = filters.year
      ? Number(m.year) === Number(filters.year)
      : true;

    const searchMatch = filters.search
      ? m.title.toLowerCase().includes(filters.search.toLowerCase())
      : true;

    return categoryMatch && countryMatch && yearMatch && searchMatch;
  });

  const availableYears = [...new Set(movies.map(m => m.year))].sort((a, b) => b - a);

  
  const resetFilters = () => {
    setFilters({ search: "", category: "", country: "", year: "" });
  };

  return (
    <div className="movies-page">
      
      
      <div className="catalog-hero">
        <h1 className="catalog-title">Explore Our Media Library</h1>
        <p className="catalog-subtitle">Search, filter and discover thousands of custom-tailored cinema masterworks</p>
      </div>

      <div className="filters-panel">
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search movie by title..."
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          />
        </div>

        <div className="select-wrapper">
          <select
            value={filters.category}
            onChange={(e) => setFilters({ ...filters, category: e.target.value })}
          >
            <option value="">All Genres</option>
            {categories.map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>

        <div className="select-wrapper">
          <select
            value={filters.country}
            onChange={(e) => setFilters({ ...filters, country: e.target.value })}
          >
            <option value="">All Countries</option>
            {countries.map(cnt => (
              <option key={cnt.id} value={cnt.id}>{cnt.name}</option>
            ))}
          </select>
        </div>

        <div className="select-wrapper">
          <select
            value={filters.year}
            onChange={(e) => setFilters({ ...filters, year: e.target.value })}
          >
            <option value="">All Years</option>
            {availableYears.map(year => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
        </div>

        {(filters.search || filters.category || filters.country || filters.year) && (
          <button className="reset-btn" onClick={resetFilters}>
            Clear ✕
          </button>
        )}
      </div>
      
      <div className="results-info">
        <h2>🎬 Total Movies Found: <span className="glow-count">{filteredMovies.length}</span></h2>
      </div>

      {filteredMovies.length === 0 ? (
        <div className="no-results-box">
          <div className="no-results-icon">🍿</div>
          <h3>No movies found</h3>
          <p>Try adjusting your search criteria or clear the filters to see the full collection.</p>
        </div>
      ) : (
        <div className="movies-grid">
          {filteredMovies.map(movie => (
            <div
              key={movie.id}
              className="movie-card"
              onClick={() => navigate(`/movie/${movie.id}`)}
            >
              <div className="movie-poster-container">
                {isNew(movie) && <div className="badge-new">NEW</div>}
                <img src={movie.poster || "https://via.placeholder.com/220x320"} alt={movie.title} />
                <div className="movie-card-hover-overlay">
                  <span className="play-icon-center">▶</span>
                </div>
              </div>

              <div className="movie-card-details">
                <h3>{movie.title}</h3>
                <div className="movie-card-meta">
                  <span className="movie-card-year">{movie.year}</span>
                  <span className="movie-card-quality">HD</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};

export default MoviesPage;