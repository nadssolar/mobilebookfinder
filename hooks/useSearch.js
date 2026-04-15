// hooks/useSearch.js
// Custom hook for Google Books API search

import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
    clearResults,
    searchBooks,
    selectSearchError,
    selectSearchLoading,
    selectSearchQuery,
    selectSearchResults,
    setQuery,
} from '../store/slices/searchSlice';

const useSearch = () => {
  const dispatch = useDispatch();
  const results = useSelector(selectSearchResults);
  const loading = useSelector(selectSearchLoading);
  const error = useSelector(selectSearchError);
  const query = useSelector(selectSearchQuery);

  const search = useCallback(
    (q) => {
      if (!q.trim()) return;
      dispatch(setQuery(q));
      dispatch(searchBooks(q));
    },
    [dispatch]
  );

  const clear = useCallback(() => {
    dispatch(clearResults());
  }, [dispatch]);

  return { results, loading, error, query, search, clear };
};

export default useSearch;