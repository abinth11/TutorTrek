import { useState, useEffect } from 'react';

type RefreshDataFunction = () => void;

interface ApiDataResult<T> {
  data: T | null;
  isLoading: boolean;
  isError: boolean;
  error: any;
  refreshData: RefreshDataFunction;
}

const useApiData = <T>(apiCall: (...args: any[]) => Promise<T>, ...args: any[]): ApiDataResult<T> => {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [error, setError] = useState<any>(null);
  const [refreshFlag, setRefreshFlag] = useState(false);
  
  const refreshData = () => {
    setRefreshFlag(!refreshFlag);
  };

  useEffect(() => {
    let isMounted = true;
    let timerId: ReturnType<typeof setTimeout> | undefined;
    const fetchData = async (): Promise<void> => {
      setIsLoading(true);
      setIsError(false);
      setError(null);
      try {
        const response = await apiCall(...args);
        if (isMounted) setData(response);
      } catch (err: any) {
        if (isMounted) {
          setIsError(true);
          setError(err);
        }
      }
      timerId = setTimeout(() => {
        if (isMounted) setIsLoading(false);
      }, 2000);
    };

    fetchData();
    return () => {
      isMounted = false;
      if (timerId) clearTimeout(timerId);
    };
  }, [refreshFlag, ...args]);

  return {
    data,
    isLoading,
    isError,
    error,
    refreshData,
  };
};

export default useApiData;
