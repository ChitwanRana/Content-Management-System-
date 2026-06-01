import { useCallback, useState } from 'react';
import api from '../services/api';

interface UseApiOptions {
  onSuccess?: (data: any) => void;
  onError?: (error: any) => void;
}

export const useApi = (options: UseApiOptions = {}) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const request = useCallback(
    async (method: string, url: string, data?: any) => {
      setLoading(true);
      setError(null);
      try {
        const response = await api.request({
          method,
          url,
          data,
        });
        options.onSuccess?.(response.data);
        return response.data;
      } catch (err: any) {
        const errorMsg = err.response?.data?.error?.message || err.message;
        setError(errorMsg);
        options.onError?.(err);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [options]
  );

  return { loading, error, request };
};
