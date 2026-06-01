import { useCallback } from 'react';

export const useDebounce = (callback: Function, delay: number = 500) => {
  let timeoutId: NodeJS.Timeout;

  return useCallback((...args: any[]) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback(...args), delay);
  }, [callback, delay]);
};
