import { useParams, Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { fetchMovies } from "../redux/actions/moviesActions";
import { toggleFavorite } from "../redux/actions/favoritesActions";
import "./MovieDetail.css";
import "../App.css";

function MovieDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const movies = useSelector(state => state.movies.movies) || [];
  const favorites = useSelector(state => state.favorites.favorites) || [];
  const user = useSelector(state => state.user.user);

  useEffect(() => {
    if (!movies.length) {
      dispatch(fetchMovies());
    }
  }, [dispatch, movies.length]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const movie = movies.find(m => m.id == id);

  if (!movie) return <div className="detail-loading">Loading movie details...</div>;

  if (!user) {
    return (
      <div className="detail-container">
        <div className="restricted-card">
          <div className="restricted-icon">🔒</div>
          <h1>Access is restricted</h1>
          <p>Please log in to your account to view the details of the movie, watch trailers, and add them to your personal favorites list.</p>
          <div className="restricted-buttons">
            <button onClick={() => navigate("/login")} className="premium-login-btn">Sign In Now</button>
            <Link to="/" className="detail-back-link">Back to home page</Link>
          </div>
        </div>
      </div>
    );
  }

  const isFav = favorites.some(f => f.id === movie.id);

  
  const getYouTubeEmbedUrl = (trailerData) => {

    if (!trailerData) return "https://www.youtube.com/embed/zSWdZVtXT7E"; 
    
    if (trailerData.includes("youtube.com/embed/")) return trailerData;
    
    
    if (trailerData.includes("v=")) {
      const videoId = trailerData.split("v=")[1]?.split("&")[0];
      return `https://www.youtube.com/embed/${videoId}`;
    }
    
  
    if (trailerData.includes("youtu.be/")) {
      const videoId = trailerData.split("youtu.be/")[1]?.split("?")[0];
      return `https://www.youtube.com/embed/${videoId}`;
    }
 
    return `https://www.youtube.com/embed/${trailerData}`;
  };

  return (
    <div className="detail-wrapper">
      
     
      <div className="detail-backdrop" style={{ backgroundImage: `url(${movie.poster})` }}></div>

      <div className="detail-container">
        

<Link to="/home" className="back-arrow-btn" style={{ textDecoration: 'none', display: 'inline-block' }}>
  &larr; Back
</Link>
    
        <div className="detail-main-layout">
          <div className="detail-left-poster">
            <img 
              src={movie.poster || "https://via.placeholder.com/300x450"} 
              alt={movie.title} 
              className="premium-detail-poster"
            />
          </div>

          <div className="detail-right-info">
            <h1 className="movie-detail-title">{movie.title}</h1>
            
            <div className="movie-badges">
              <span className="badge-item year"> {movie.year}</span>
              {movie.country && (
                <span className="badge-item country"> {movie.country.name}</span>
              )}
              {movie.categories && movie.categories.length > 0 && (
                <span className="badge-item genre">
                  {movie.categories.map(c => c.name).join(", ")}
                </span>
              )}
              <span className="badge-item quality">Ultra HD</span>
            </div>

            <div className="info-text-block">
              <h3>Storyline</h3>
              <p className="movie-detail-description">
                {movie.description || "No description available for this cinematic masterpiece yet. Stay tuned for updates!"}
              </p>
            </div>

            {user?.role !== "admin" && (
              <button
                className={`premium-fav-toggle ${isFav ? "is-favorite" : ""}`}
                onClick={() => dispatch(toggleFavorite(movie, user?.id))}
              >
                {isFav ? "❤️ In Favorites" : "🤍 Add to Favorites"}
              </button>
            )}
          </div>
        </div>

        <section className="trailer-section">
          <div className="detail-section-header">
            <h2>Official Trailer</h2>
            <div className="title-glow-divider"></div>
          </div>
          
          <div className="video-player-container">
            <iframe
              src={getYouTubeEmbedUrl(movie.trailer)}
              title={`${movie.title} Official Trailer`}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>
        </section>

        
        <section className="related-section">
          <div className="detail-section-header">
            <h2>More Like This</h2>
            <div className="title-glow-divider"></div>
          </div>

          <div className="related-movies-grid">
            {movies.filter(m => m.id != id).slice(0, 4).map(m => (
              <Link to={`/movie/${m.id}`} key={m.id} className="mini-related-card">
                <div className="mini-img-wrapper">
                  <img src={m.poster || "https://via.placeholder.com/200"} alt={m.title} />
                </div>
                <h4>{m.title}</h4>
                <span>{m.year}</span>
              </Link>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}

export default MovieDetailPage;