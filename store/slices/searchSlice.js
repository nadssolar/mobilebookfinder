// store/slices/searchSlice.js

import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

const GOOGLE_BOOKS_URL = 'https://www.googleapis.com/books/v1/volumes';

// 🔍 SEARCH BOOKS
export const searchBooks = createAsyncThunk(
  'search/searchBooks',
  async (query, { rejectWithValue }) => {
    try {
      const response = await fetch(
        `${GOOGLE_BOOKS_URL}?q=${encodeURIComponent(query)}&maxResults=20`
      );

      const data = await response.json();

      // ✅ Handle empty or bad responses safely
      if (!data || !data.items) {
        return [];
      }

      const books = data.items.map((item) => ({
        id: item.id,
        title: item.volumeInfo?.title || 'Unknown Title',
        authors: (item.volumeInfo?.authors || ['Unknown']).join(', '),
        description: item.volumeInfo?.description || '',
        thumbnail:
          item.volumeInfo?.imageLinks?.thumbnail?.replace('http://', 'https://') || '',
        publishedDate: item.volumeInfo?.publishedDate || '',
        pageCount: item.volumeInfo?.pageCount || 0,
        categories: (item.volumeInfo?.categories || []).join(', '),
        averageRating: item.volumeInfo?.averageRating || 0,
        previewLink: item.volumeInfo?.previewLink || '',
      }));

      return books;

    } catch (error) {
      console.log('SEARCH ERROR:', error); // 👈 important
      return rejectWithValue('Network error');
    }
  }
);

// 🔍 SEARCH BY ISBN
export const searchByISBN = createAsyncThunk(
  'search/searchByISBN',
  async (isbn, { rejectWithValue }) => {
    try {
      const response = await fetch(
        `${GOOGLE_BOOKS_URL}?q=isbn:${isbn}`
      );

      const data = await response.json();

      const items = data.items || [];
      if (items.length === 0) return null;

      const item = items[0];

      return {
        id: item.id,
        title: item.volumeInfo?.title || 'Unknown Title',
        authors: (item.volumeInfo?.authors || ['Unknown']).join(', '),
        description: item.volumeInfo?.description || '',
        thumbnail:
          item.volumeInfo?.imageLinks?.thumbnail?.replace('http://', 'https://') || '',
        publishedDate: item.volumeInfo?.publishedDate || '',
        pageCount: item.volumeInfo?.pageCount || 0,
        categories: (item.volumeInfo?.categories || []).join(', '),
        averageRating: item.volumeInfo?.averageRating || 0,
        previewLink: item.volumeInfo?.previewLink || '',
      };

    } catch (error) {
      console.log('ISBN ERROR:', error);
      return rejectWithValue('Network error');
    }
  }
);

const searchSlice = createSlice({
  name: 'search',
  initialState: {
    query: '',
    results: [],
    loading: false,
    error: null,
    scannedBook: null,
  },
  reducers: {
    setQuery(state, action) {
      state.query = action.payload;
    },
    clearResults(state) {
      state.results = [];
      state.query = '';
      state.error = null;
    },
    clearScanned(state) {
      state.scannedBook = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // 🔍 SEARCH BOOKS
      .addCase(searchBooks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchBooks.fulfilled, (state, action) => {
        state.loading = false;
        state.results = action.payload;
      })
      .addCase(searchBooks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Search failed';
      })

      // 🔍 SEARCH BY ISBN
      .addCase(searchByISBN.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchByISBN.fulfilled, (state, action) => {
        state.loading = false;
        state.scannedBook = action.payload;
      })
      .addCase(searchByISBN.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Scan failed';
      });
  },
});

export const { setQuery, clearResults, clearScanned } = searchSlice.actions;

// Selectors
export const selectSearchResults = (state) => state.search.results;
export const selectSearchLoading = (state) => state.search.loading;
export const selectSearchError = (state) => state.search.error;
export const selectSearchQuery = (state) => state.search.query;
export const selectScannedBook = (state) => state.search.scannedBook;

export default searchSlice.reducer;