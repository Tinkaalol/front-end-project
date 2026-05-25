import { Link } from "react-router-dom";
import './Footer.css';

const Footer = () => {
  return (
    <footer className="modern-footer">
      <div className="footer-content">
        <div className="footer-logo">MoviesApp</div>
        
        <p className="footer-text">
          Stream your favorite movies and series in high definition. Experience pure cinema from the comfort of your home.
        </p>
        
        <div className="footer-links">
          <Link to="/home">Home</Link>
          <Link to="/movies">Movies</Link>
          <Link to="/profile">Profile</Link>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2026 MoviesApp. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;