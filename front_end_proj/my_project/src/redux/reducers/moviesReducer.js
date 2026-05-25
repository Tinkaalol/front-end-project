import { SET_MOVIES, SET_EDITING_MOVIE } from "../actions/moviesActions";

const initialState = {
  movies: [],
  editingMovie: null
};

export const moviesReducer = (state = initialState, action) => {
  switch (action.type) {

    case SET_MOVIES:
      return {
        ...state,
        movies: action.payload
      };

    case SET_EDITING_MOVIE:
      return {
        ...state,
        editingMovie: action.payload
      };

    default:
      return state;
  }
};

export default moviesReducer;