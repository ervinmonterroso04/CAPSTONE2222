import { useEffect, useState } from "react";
import { apiFetch } from "../api";

/** Fetches a path whenever it changes; returns { data, error, loading }. */
export default function useApi(path) {
  const [state, setState] = useState({ data: null, error: null, loading: true });

  useEffect(() => {
    let ignore = false;
    setState((s) => ({ ...s, loading: true }));
    apiFetch(path)
      .then((data) => !ignore && setState({ data, error: null, loading: false }))
      .catch((error) => !ignore && setState({ data: null, error, loading: false }));
    return () => {
      ignore = true;
    };
  }, [path]);

  return state;
}
