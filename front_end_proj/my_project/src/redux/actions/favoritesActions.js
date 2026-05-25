import { toast } from "react-toastify";

export const TOGGLE_FAVORITE = "TOGGLE_FAVORITE";
export const SET_FAVORITES = "SET_FAVORITES";

export const toggleFavorite = (movie, userId) => async (dispatch, getState) => {
  const state = getState();
  const favorites = state.favorites.favorites;
  const isFavorite = favorites.some(f => f.id === movie.id);

  let updatedFavorites;
  if (isFavorite) {
    updatedFavorites = favorites.filter(f => f.id !== movie.id);
    toast.info("❌ Removed from favorites");
  } else {
    updatedFavorites = [...favorites, movie];
    toast.success("❤️ Added to favorites");
  }

  if (userId) {
    const favoriteIds = updatedFavorites.map(m => m.id);
    try {
      await fetch(`http://localhost:3001/users/${userId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ favoriteMovies: favoriteIds }),
      });
    } catch (err) {
      console.error("Error saving favorites:", err);
    }
  }

  dispatch({
    type: TOGGLE_FAVORITE,
    payload: movie,
  });
};

export const setFavorites = (favorites) => {
  return {
    type: SET_FAVORITES,
    payload: favorites,
  };
};