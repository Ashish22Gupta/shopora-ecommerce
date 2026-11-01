import { createContext, useContext, useState } from 'react';

const CompareContext = createContext();
export const useCompare = () => useContext(CompareContext);

const MAX_COMPARE = 10;

export const CompareProvider = ({ children }) => {
  const [compareIds, setCompareIds] = useState([]);

  const toggleCompare = (id) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= MAX_COMPARE) return prev;
      return [...prev, id];
    });
  };

  const removeCompare = (id) => {
    setCompareIds((prev) => prev.filter((x) => x !== id));
  };

  const clearCompare = () => setCompareIds([]);

  const isInCompare = (id) => compareIds.includes(id);

  return (
    <CompareContext.Provider
      value={{ compareIds, toggleCompare, removeCompare, clearCompare, isInCompare, MAX_COMPARE }}
    >
      {children}
    </CompareContext.Provider>
  );
};