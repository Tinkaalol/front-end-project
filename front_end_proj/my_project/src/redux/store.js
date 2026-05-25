import { configureStore } from "@reduxjs/toolkit";
import moviesReducer from "./reducers/moviesReducer";
import userReducer from "./reducers/userReducer";
import { favoritesReducer } from "./reducers/favoritesReducer";
export const store = configureStore({
  reducer: {
    movies: moviesReducer,
    user: userReducer,
    favorites:favoritesReducer
  }
});

