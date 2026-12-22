import { useEffect, useState } from 'react';

// `key` identifies the request: when it changes, we load again.
export default function useFetch(load, key) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState({});
  const id = `${key}#${attempt}`;

  useEffect(() => {
    let ignore = false; // stops an old response replacing a newer one
    load()
      .then((data) => !ignore && setResult({ id, data }))
      .catch((error) => !ignore && setResult({ id, error }));
    return () => { ignore = true; };
  }, [id]); // `load` is left out on purpose: `key` already describes it

  const done = result.id === id;
  return {
    data: done ? result.data : undefined,
    error: done ? result.error : undefined,
    loading: !done,
    retry: () => setAttempt((n) => n + 1),
  };
}
