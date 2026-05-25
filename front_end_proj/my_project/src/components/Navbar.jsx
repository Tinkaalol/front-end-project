import { Link, useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../redux/actions/userActions";

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

const user = useSelector(state => state.user.user);
const profile = useSelector(state => state.user.profile);
const savedProfile = JSON.parse(localStorage.getItem("profile"));


const avatar = profile?.avatar || savedProfile?.avatar || user?.avatar || "https://avatars.mds.yandex.net/i?id=f799f034122e235c03045374802962e6b5ff0192-5175280-images-thumbs&n=13";

const name = profile?.name || savedProfile?.name || user?.name || user?.email?.split("@")[0] || "User";

  const handleLogout = () => {
    dispatch(logout());
   
    localStorage.removeItem("profile");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <Link to="/home" className="logo">
        MoviesApp
      </Link>

      <div className="nav-links">
        {location.pathname !== "/login" && location.pathname !== "/register" && (
          <Link to="/home">Home</Link>
        )}

        {user && (
          <>
            <Link to="/movies">Movies</Link>

        
            <div
              className="nav-user"
              onClick={() => navigate("/profile")}
              style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}
            >
              <img src={avatar} className="nav-avatar" alt="avatar" />
              <span>{name}</span>
            </div>

            {user?.role === "admin" && (
              <>
                <Link to="/admin">Dashboard</Link>
                <Link to="/admin/movies">Admin Movies</Link>
              </>
            )}

            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </>
        )}

        {!user && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;