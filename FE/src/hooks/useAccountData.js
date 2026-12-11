import { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { api } from '../services/api';
import { backendEnabled } from '../services/firebaseClient';

export default function useAccountData(path) {
  const { user } = useApp();
  const ownerId = user?.id;
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!backendEnabled || !ownerId || !path) return;
    const controller = new AbortController();
    api(path, { authenticated: true, signal: controller.signal }).then(data => {
      if (!controller.signal.aborted) setResult({ ownerId, path, data });
    }).catch(error => {
      if (!controller.signal.aborted) setResult({ ownerId, path, error: error.message });
    });
    return () => controller.abort();
  }, [ownerId, path]);

  if (!backendEnabled || !ownerId || !path) return {};
  return result?.ownerId === ownerId && result?.path === path ? result : { pending: true };
}
