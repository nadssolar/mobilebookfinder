// hooks/useBooks.js
// Custom hook for library CRUD operations (syncs SQLite + Redux)

import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
    addBook as dbAddBook,
    deleteBook as dbDeleteBook,
    updateBook as dbUpdateBook,
    getAllBooks,
} from '../database/db';
import {
    removeBook,
    selectAllBooks,
    setBooks,
    updateBookFields,
    upsertBook
} from '../store/slices/librarySlice';

const useBooks = () => {
  const dispatch = useDispatch();
  const allBooks = useSelector(selectAllBooks);

  // Load all books from SQLite into Redux
  const loadBooks = useCallback(async () => {
    try {
      const books = await getAllBooks();
      dispatch(setBooks(books));
    } catch (e) {
      console.error('loadBooks error:', e);
    }
  }, [dispatch]);

  // Add or update a book (SQLite + Redux)
  const saveBook = useCallback(async (book) => {
    try {
      await dbAddBook(book);
      dispatch(upsertBook(book));
    } catch (e) {
      console.error('saveBook error:', e);
    }
  }, [dispatch]);

  // Update fields (status, rating, note)
  const updateBook = useCallback(async (id, fields) => {
    try {
      await dbUpdateBook(id, fields);
      dispatch(updateBookFields({ id, ...fields }));
    } catch (e) {
      console.error('updateBook error:', e);
    }
  }, [dispatch]);

  // Delete a book
  const deleteBook = useCallback(async (id) => {
    try {
      await dbDeleteBook(id);
      dispatch(removeBook(id));
    } catch (e) {
      console.error('deleteBook error:', e);
    }
  }, [dispatch]);

  // Check if a book is already saved
  const isInLibrary = useCallback(
    (id) => allBooks.some((b) => b.id === id),
    [allBooks]
  );

  return { allBooks, loadBooks, saveBook, updateBook, deleteBook, isInLibrary };
};

export default useBooks;