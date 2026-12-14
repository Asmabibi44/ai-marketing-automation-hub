import { useCallback, useEffect, useState } from 'react';
import api, { errorMessage } from '../api/axios.js';

// Loads data from the API. Pass `interval` (ms) to refresh automatically.
export default function useFetch(url, interval = 0) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      const res = await api.get(url);
      setData(res.data);
      setError('');
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setLoading(false);
    }
  }, [url]);

  useEffect(() => {
    setLoading(true);
    load();
    if (!interval) return undefined;
    const id = setInterval(load, interval);
    return () => clearInterval(id);
  }, [load, interval]);

  return { data, loading, error, reload: load };
}
