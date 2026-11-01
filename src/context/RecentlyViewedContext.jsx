import { createContext, useContext, useState, useEffect, useCallback } from 'react';
const RecentlyViewedContext = createContext();
export const useRecentlyViewed = () => useContext(RecentlyViewedContext);

const MAX = 8;

export const RecentlyViewedProvider = ({ children }) => {
  const [recentIds, setRecentIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('recentlyViewed') || '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('recentlyViewed', JSON.stringify(recentIds));
  }, [recentIds]);

  const addRecent = useCallback((id) => {
    setRecentIds((prev) => [id, ...prev.filter((x) => x !== id)].slice(0, MAX));
  }, []);

  return (
    <RecentlyViewedContext.Provider value={{ recentIds, addRecent }}>
      {children}
    </RecentlyViewedContext.Provider>
  );
};