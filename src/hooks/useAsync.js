import { useState, useEffect } from 'react';

// Reusable hook for handling async operations.
// Returns { loading, error, value }.
// Dependencies array triggers re-run when changed.
export const useAsync = (asyncFunction, dependencies = []) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [value, setValue] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    asyncFunction()
      .then(setValue)
      .catch(setError)
      .finally(() => setLoading(false));
  }, dependencies);

  return { loading, error, value };
};