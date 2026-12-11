import { useSearchParams } from 'react-router-dom';

export default function useCatalogFilters() {
  const [params, setParams] = useSearchParams();

  function update(name, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(name, value);
    else next.delete(name);
    setParams(next, { replace: true });
  }

  return { params, update, reset: () => setParams({}, { replace: true }) };
}
