import { TOGGLE_FAVORITE, SET_FAVORITES } from "../actions/favoritesActions";

const initialState = {
  favorites: []
};

export const favoritesReducer = (state = initialState, action) => {
  switch (action.type) {
    case SET_FAVORITES:
      return {
        ...state,
        favorites: action.payload,
      };

    case TOGGLE_FAVORITE: {
      const exists = state.favorites.find(
        (f) => f.id === action.payload.id
      );
      const updatedFavorites = exists
        ? state.favorites.filter(f => f.id !== action.payload.id)
        : [...state.favorites, action.payload];
      return {
        ...state,
        favorites: updatedFavorites,
      };
    }

    default:
      return state;
  }
};