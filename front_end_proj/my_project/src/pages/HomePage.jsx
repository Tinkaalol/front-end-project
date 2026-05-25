import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

import { fetchMovies } from "../redux/actions/moviesActions";
import { toggleFavorite } from "../redux/actions/favoritesActions";
import './Home.css';
import '../App.css';

function HomePage() {
  const dispatch = useDispatch();

  const movies = useSelector(state => state.movies.movies) || [];
  const favorites = useSelector(state => state.favorites.favorites || []);
  const user = useSelector(state => state.user.user);

  useEffect(() => {
    dispatch(fetchMovies());
  }, [dispatch]);


  const newReleases = movies.slice(0, 3);


  const remainingMovies = movies.slice(3);

  return (
    <div className="home-wrapper">

      <section className="hero-section">
        <div className="hero-blur-overlay"></div>
        <div className="hero-main-content">
          <span className="hero-badge">TRENDING NOW</span>
          <h1>Unlimited Movies, <br />TV Shows & More</h1>
          <p>Discover your next favorite story. Stream the best cinematic masterworks instantly from your browser. Anytime, anywhere.</p>
          <div className="hero-actions">
            <Link to="/movies" className="hero-primary-btn">Explore Catalog 🎬</Link>
          </div>
        </div>
      </section>

      {newReleases.length > 0 && (
        <section className="new-releases-section">
          <div className="section-header">
            <h2><span className="new-tag">NEW</span> New Releases</h2>
            <p>Freshly added cinematic masterpieces</p>
          </div>
          
          <div className="new-releases-grid">
            {newReleases.map(movie => (
              <div key={`new-${movie.id}`} className="premium-release-card">
                <div className="premium-poster-wrapper">
                  <img src={movie.poster || "https://via.placeholder.com/200"} alt={movie.title} />
                  <div className="premium-card-overlay">
                    <Link to={`/movie/${movie.id}`} className="premium-play-btn">Watch Now ▶</Link>
                  </div>
                  {user?.role !== "admin" && (
                    <button
                      className="modern-fav-btn high-z"
                      onClick={() => dispatch(toggleFavorite(movie, user?.id))}
                    >
                      {favorites.some(f => f.id === movie.id) ? "❤️" : "🤍"}
                    </button>
                  )}
                </div>
                <div className="premium-card-info">
                  <h3>{movie.title}</h3>
                  <p>
                    {movie.year} • {
                      movie.categories && movie.categories.length > 0
                        ? movie.categories.map(c => c.name).join(", ")
                        : "New"
                    }
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="catalog-section">
        <div className="section-header">
          <h2>Our Collection</h2>
          <div className="title-divider"></div>
        </div>

        <div className="modern-movies-grid">
          {remainingMovies.map(movie => (
            <div key={movie.id} className="modern-movie-card">
              
              <div className="poster-wrapper">
                <img
                  src={movie.poster || "https://via.placeholder.com/200"}
                  alt={movie.title}
                  className="modern-poster"
                />
                {user?.role !== "admin" && (
                  <button
                    className="modern-fav-btn"
                    onClick={() => dispatch(toggleFavorite(movie, user?.id))}
                    title="Toggle Favorite"
                  >
                    {favorites.some(f => f.id === movie.id) ? "❤️" : "🤍"}
                  </button>
                )}
              </div>

              <div className="modern-movie-info">
                <h3>{movie.title}</h3>
                <span className="modern-meta">
                  {movie.year} • {
                    movie.categories && movie.categories.length > 0
                      ? movie.categories.map(c => c.name).join(", ")
                      : "Genre"
                  }
                </span>
                <Link to={`/movie/${movie.id}`} className="modern-watch-btn">
                  Watch Now
                </Link>
              </div>

            </div>
          ))}
        </div>
      </section>

    </div>
  );
}

export default HomePage;