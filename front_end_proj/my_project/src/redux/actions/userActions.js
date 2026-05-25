import { toast } from "react-toastify";
import { setFavorites } from "./favoritesActions";

export const LOGIN = "LOGIN";
export const LOGOUT = "LOGOUT";
export const UPDATE_PROFILE = "UPDATE_PROFILE";

export const login = (user) => async (dispatch) => {
  dispatch({
    type: LOGIN,
    payload: user,
  });

  if (user?.id) {
    try {
      const response = await fetch(`http://localhost:3001/users/${user.id}`);
      const userData = await response.json();

      if (userData.favoriteMovies && userData.favoriteMovies.length > 0) {
        const moviesResponse = await fetch("http://localhost:3001/movies");
        const allMovies = await moviesResponse.json();

        const favoriteMovies = allMovies.filter(m =>
          userData.favoriteMovies.includes(m.id)
        );

        dispatch(setFavorites(favoriteMovies));
      }
    } catch (err) {
      console.error("Error loading favorites:", err);
    }
  }
};

export const logout = () => (dispatch) => {
  dispatch({
    type: LOGOUT,
  });
  dispatch(setFavorites([]));
};

export const updateProfile = (data) => {
  return {
    type: UPDATE_PROFILE,
    payload: data
  };
};