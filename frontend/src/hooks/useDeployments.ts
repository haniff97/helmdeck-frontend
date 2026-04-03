import { useEffect, useState, useCallback } from 'react';
import { io } from 'socket.io-client';
import { getDeployments, type Deployment } from '../api';

export function useDeployments() {
  const [deployments, setDeployments] = useState<Deployment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      const data = await getDeployments();
      setDeployments(data);
      setError(null);
    } catch (e) {
      setError('Failed to fetch deployments');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();

    const socket = io(import.meta.env.VITE_API_URL, {
      transports: ['websocket'],
    });

    socket.on('deployment:update', () => {
      refresh();
    });

    return () => { socket.disconnect(); };
  }, [refresh]);

  return { deployments, loading, error, refresh };
}
