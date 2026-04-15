// store/slices/librarySlice.js
// Manages the user's personal book library in global state (mirrors SQLite)

import { createSlice } from '@reduxjs/toolkit';

const librarySlice = createSlice({
  name: 'library',
  initialState: {
    books: [],          // Array of book objects saved by the user
    loading: false,
    error: null,
  },
  reducers: {
    // Replace entire library (called after loading from SQLite)
    setBooks(state, action) {
      state.books = action.payload;
    },
    // Add or update a book (upsert)
    upsertBook(state, action) {
      const idx = state.books.findIndex((b) => b.id === action.payload.id);
      if (idx >= 0) {
        state.books[idx] = { ...state.books[idx], ...action.payload };
      } else {
        state.books.unshift(action.payload);
      }
    },
    // Update specific fields of a book (status, rating, note)
    updateBookFields(state, action) {
      const { id, ...fields } = action.payload;
      const idx = state.books.findIndex((b) => b.id === id);
      if (idx >= 0) {
        state.books[idx] = { ...state.books[idx], ...fields };
      }
    },
    // Remove a book
    removeBook(state, action) {
      state.books = state.books.filter((b) => b.id !== action.payload);
    },
    setLoading(state, action) {
      state.loading = action.payload;
    },
    setError(state, action) {
      state.error = action.payload;
    },
  },
});

export const {
  setBooks,
  upsertBook,
  updateBookFields,
  removeBook,
  setLoading,
  setError,
} = librarySlice.actions;

// Selectors
export const selectAllBooks = (state) => state.library.books;
export const selectBookById = (id) => (state) =>
  state.library.books.find((b) => b.id === id);
export const selectBooksByStatus = (status) => (state) =>
  state.library.books.filter((b) => b.status === status);

export default librarySlice.reducer;