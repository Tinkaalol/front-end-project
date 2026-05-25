import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { updateProfile } from "../redux/actions/userActions";
import { TOGGLE_FAVORITE } from "../redux/actions/favoritesActions";
import "./Profile.css";

const ProfilePage = () => {
  const dispatch = useDispatch();


  const profile = useSelector((state) => state.user.profile);
  const currentUser = useSelector((state) => state.user.user); 
  const favorites = useSelector((state) => state.favorites.favorites) || [];

  const [showModal, setShowModal] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);

  const getInitialName = () => {
    if (profile?.name) return profile.name;
    if (currentUser?.name) return currentUser.name;
    if (currentUser?.email) return currentUser.email.split("@")[0];
    return "User";
  };


  const [name, setName] = useState(getInitialName());
  const [avatar, setAvatar] = useState(profile?.avatar || currentUser?.avatar || "");


  useEffect(() => {
    if (profile) {
      if (profile.name) setName(profile.name);
      if (profile.avatar) setAvatar(profile.avatar);
    }
  }, [profile]);

  const handleSave = async () => {
    const userData = { name, avatar };

    dispatch(updateProfile(userData));

    if (currentUser?.id) {
      try {
        await fetch(`http://localhost:3001/users/${currentUser.id}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ name, avatar }),
        });
        toast.success(" Profile saved successfully!");
      } catch (error) {
        console.error("Error saving profile to json-server:", error);
        toast.error(" Failed to save profile");
      }
    }
  };

  return (
    <div className="profile-wrapper">
      <h2 className="title">My Profile</h2>

      <div className="profile-layout">
        <div className="profile-card">
          {currentUser?.role === "admin" && (
            <div className="admin-badge">
              <span> ADMIN</span>
            </div>
          )}

          <div className="avatar-section">
            <img
              src={avatar || "https://avatars.mds.yandex.net/i?id=f799f034122e235c03045374802962e6b5ff0192-5175280-images-thumbs&n=13"}
              alt="avatar"
              className="avatar"
            />
          </div>

          <div className="form-field">
            <label> Name</label>
            <input
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="form-field">
            <label>Avatar URL</label>
            <input
              placeholder="Avatar URL"
              value={avatar}
              onChange={(e) => setAvatar(e.target.value)}
            />
          </div>

          <p className="email"> Email: {profile?.email || currentUser?.email || "no email"}</p>

          <button onClick={handleSave}>Save changes</button>
        </div>

        {currentUser?.role !== "admin" && (
          <div className="profile-container">
            <h2>❤️ My Favorites</h2>

            {favorites.length === 0 ? (
              <p className="empty">No favorite movies yet 💔</p>
            ) : (
              <div className="favorites-grid">
                {favorites.map((movie) => (
                  <div key={movie.id} className="favorite-card">
                    <img
                      src={movie.poster || "https://via.placeholder.com/200"}
                      alt={movie.title}
                    />
                    <h3>{movie.title}</h3>
                    <p>{movie.year}</p>

                    <button
                      className="remove-btn"
                      onClick={() => {
                        setSelectedMovie(movie);
                        setShowModal(true);
                      }}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {currentUser?.role !== "admin" && showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Remove from favorites?</h3>
            <p>This movie will be removed</p>

            <div className="modal-buttons">
              <button onClick={() => setShowModal(false)}>Cancel</button>

              <button
                className="danger"
                onClick={() => {
                  dispatch(
                    (disp, getState) => {
                      disp({
                        type: TOGGLE_FAVORITE,
                        payload: selectedMovie
                      });
                      const state = getState();
                      const favorites = state.favorites.favorites;
                      const favoriteIds = favorites.map(m => m.id);
                      fetch(`http://localhost:3001/users/${currentUser.id}`, {
                        method: "PATCH",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ favoriteMovies: favoriteIds }),
                      });
                    }
                  );

                  toast.success(" Removed from favorites");
                  setShowModal(false);
                  setSelectedMovie(null);
                }}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfilePage;