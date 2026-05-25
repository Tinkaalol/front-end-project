import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

import {
  fetchMovies,
  addMovie,
  deleteMovie,
  updateMovie
} from "../redux/actions/moviesActions";

import {
  getCategories,
  getCountries,
  addCategory,
  deleteCategory,
  updateCategory
} from "../../api/client";

import "./Admin.css";
import "../App.css";

function AdminMoviesPage() {
  const dispatch = useDispatch();
  const movies = useSelector(state => state.movies.movies);

  const [categories, setCategories] = useState([]);
  const [countries, setCountries] = useState([]);

  const [movieState, setMovieState] = useState({
    form: {
      title: "",
      categories: [],
      country: null,
      year: new Date().getFullYear(),
      description: "",
      poster: "",
      trailer: ""
    },
    editingId: null,
    deleteId: null
  });

  const [categoryState, setCategoryState] = useState({
    newCategory: "",
    editId: null,
    editName: "",
    deleteId: null
  });

  useEffect(() => {
    dispatch(fetchMovies());
    loadCategories();
    loadCountries();
  }, [dispatch]);

  const loadCategories = async () => {
    const data = await getCategories();
    setCategories(data);
  };

  const loadCountries = async () => {
    const data = await getCountries();
    setCountries(data);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setMovieState(prev => ({
      ...prev,
      form: {
        ...prev.form,
        [name]: name === "year" ? parseInt(value) || new Date().getFullYear() : value
      }
    }));
  };

  const handleCategoryChange = (categoryId) => {
    setMovieState(prev => {
      const categoryExists = prev.form.categories.some(c => String(c.id) === String(categoryId));

      if (categoryExists) {
        return {
          ...prev,
          form: {
            ...prev.form,
            categories: prev.form.categories.filter(c => String(c.id) !== String(categoryId))
          }
        };
      } else {
        const selectedCategory = categories.find(c => String(c.id) === String(categoryId));
        return {
          ...prev,
          form: {
            ...prev.form,
            categories: [...prev.form.categories, selectedCategory]
          }
        };
      }
    });
  };

  const handleCountryChange = (e) => {
    const countryId = e.target.value;
    const selectedCountry = countries.find(c => String(c.id) === String(countryId));

    setMovieState(prev => ({
      ...prev,
      form: {
        ...prev.form,
        country: selectedCountry || null
      }
    }));
  };

  const resetMovieForm = () => {
    setMovieState({
      form: {
        title: "",
        categories: [],
        country: null,
        year: new Date().getFullYear(),
        description: "",
        poster: "",
        trailer: ""
      },
      editingId: null,
      deleteId: null
    });
  };

  const handleAddMovie = () => {
    if (!movieState.form.title.trim()) {
      toast.error("Title required");
      return;
    }

    dispatch(addMovie(movieState.form));
    toast.success(" Movie added!");
    resetMovieForm();
  };

  const startEditMovie = (movie) => {
    setMovieState(prev => ({
      ...prev,
      editingId: movie.id,
      form: {
        title: movie.title,
        categories: movie.categories || [],
        country: movie.country || null,
        year: movie.year || new Date().getFullYear(),
        description: movie.description,
        poster: movie.poster,
        trailer: movie.trailer || ""
      }
    }));
  };

  const handleUpdateMovie = () => {
    if (!movieState.form.title.trim()) {
      toast.error("Title required");
      return;
    }

    dispatch(updateMovie(movieState.editingId, movieState.form));
    toast.success(" Movie updated!");
    resetMovieForm();
  };

  const confirmDeleteMovie = () => {
    dispatch(deleteMovie(movieState.deleteId));
    toast.success(" Movie deleted!");
    setMovieState(prev => ({
      ...prev,
      deleteId: null
    }));
  };

  const handleAddCategory = async () => {
    if (!categoryState.newCategory.trim()) {
      toast.error("Category required");
      return;
    }

    await addCategory({ name: categoryState.newCategory });
    toast.success(" Category added!");
    setCategoryState(prev => ({
      ...prev,
      newCategory: ""
    }));
    loadCategories();
  };

  const startEditCategory = (cat) => {
    setCategoryState({
      ...categoryState,
      editId: cat.id,
      editName: cat.name
    });
  };

  const handleUpdateCategory = async () => {
    if (!categoryState.editName.trim()) {
      toast.error("Category name required");
      return;
    }

    await updateCategory(categoryState.editId, {
      name: categoryState.editName
    });
    toast.success(" Category updated!");
    setCategoryState({
      newCategory: "",
      editId: null,
      editName: "",
      deleteId: null
    });
    loadCategories();
  };

  const confirmDeleteCategory = async () => {
    await deleteCategory(categoryState.deleteId);
    toast.success(" Category deleted!");
    setCategoryState(prev => ({
      ...prev,
      deleteId: null
    }));
    loadCategories();
  };

  return (
    <div className="admin-container">
      <h1> Admin Dashboard</h1>
      <div className="admin-section">
        <h2>{movieState.editingId ? "Edit Movie" : "Add New Movie"}</h2>

        <div className="admin-form">
          <div className="form-group">
            <label>Title:</label>
            <input
              name="title"
              placeholder="Movie title"
              value={movieState.form.title}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Categories:</label>
            <div className="categories-checkboxes">
              {categories.map(cat => (
                <label key={cat.id} className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={movieState.form.categories.some(c => String(c.id) === String(cat.id))}
                    onChange={() => handleCategoryChange(String(cat.id))}
                  />
                  {cat.name}
                </label>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label>Country:</label>
            <select
              value={movieState.form.country ? movieState.form.country.id : ""}
              onChange={handleCountryChange}
            >
              <option value="">Select country</option>
              {countries.map(country => (
                <option key={country.id} value={country.id}>
                  {country.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Year:</label>
            <input
              name="year"
              type="number"
              min="1900"
              max={new Date().getFullYear()}
              value={movieState.form.year}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Description:</label>
            <textarea
              name="description"
              placeholder="Movie description"
              value={movieState.form.description}
              onChange={handleChange}
              rows={4}
            />
          </div>

          <div className="form-group">
            <label>Poster URL:</label>
            <input
              name="poster"
              placeholder="Poster image URL"
              value={movieState.form.poster}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Trailer (YouTube Video ID):</label>
            <input
              name="trailer"
              placeholder="e.g., vKQi3bBA1y8"
              value={movieState.form.trailer}
              onChange={handleChange}
            />
          </div>

          <div className="admin-buttons">
            <button className="btn-cancel" onClick={resetMovieForm}>Cancel</button>
            <button className="btn-primary" onClick={movieState.editingId ? handleUpdateMovie : handleAddMovie}>
              {movieState.editingId ? "Update Movie" : "Add Movie"}
            </button>
          </div>
        </div>
      </div>

      <div className="admin-section">
        <h2>Movies List ({movies.length})</h2>
        <div className="admin-movies">
          {movies.map(movie => (
            <div key={movie.id} className="admin-card">
              <img src={movie.poster} alt={movie.title} />
              <h4>{movie.title}</h4>

              <p className="categories">
                {movie.categories && movie.categories.length > 0
                  ? movie.categories.map(cat => cat.name).join(", ")
                  : "No categories"}
              </p>

              {movie.country && (
                <p className="country"> {movie.country.name}</p>
              )}

              <p className="year">{movie.year}</p>

              <div className="admin-actions">
                <button className="btn-edit" onClick={() => startEditMovie(movie)}>Edit</button>
                <button className="btn-delete" onClick={() =>
                  setMovieState(prev => ({
                    ...prev,
                    deleteId: movie.id
                  }))
                }>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="admin-section">
        <h2>Categories ({categories.length})</h2>

        <div className="category-box">
          <input
            placeholder="New category name"
            value={categoryState.newCategory}
            onChange={(e) =>
              setCategoryState(prev => ({
                ...prev,
                newCategory: e.target.value
              }))
            }
          />
          <button className="btn-primary" onClick={handleAddCategory}>Add Category</button>
        </div>

        <div className="category-list">
          {categories.map(cat => (
            <div key={cat.id} className="category-item">
              {categoryState.editId === cat.id ? (
                <>
                  <input
                    value={categoryState.editName}
                    onChange={(e) =>
                      setCategoryState(prev => ({
                        ...prev,
                        editName: e.target.value
                      }))
                    }
                  />
                  <div>
                    <button className="btn-save" onClick={handleUpdateCategory}>Save</button>
                    <button className="btn-cancel" onClick={() =>
                      setCategoryState(prev => ({
                        ...prev,
                        editId: null,
                        editName: ""
                      }))
                    }>
                      Cancel
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <span>{cat.name}</span>
                  <div>
                    <button className="btn-edit" onClick={() => startEditCategory(cat)}>Edit</button>
                    <button className="btn-delete" onClick={() =>
                      setCategoryState(prev => ({
                        ...prev,
                        deleteId: cat.id
                      }))
                    }>
                      Delete
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      {movieState.deleteId && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Delete this movie?</h3>
            <p>{movies.find(m => m.id === movieState.deleteId)?.title}</p>
            <div className="modal-buttons">
              <button className="btn-delete" onClick={confirmDeleteMovie}>Delete</button>
              <button className="btn-cancel" onClick={() =>
                setMovieState(prev => ({ ...prev, deleteId: null }))
              }>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {categoryState.deleteId && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Delete this category?</h3>
            <p>{categories.find(c => c.id === categoryState.deleteId)?.name}</p>
            <div className="modal-buttons">
              <button className="btn-delete" onClick={confirmDeleteCategory}>Delete</button>
              <button className="btn-cancel" onClick={() =>
                setCategoryState(prev => ({ ...prev, deleteId: null }))
              }>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminMoviesPage;