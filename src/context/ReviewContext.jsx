import { createContext, useContext, useState, useEffect } from 'react';

const ReviewContext = createContext();
export const useReviews = () => useContext(ReviewContext);

export const ReviewProvider = ({ children }) => {
  const [reviewsByProduct, setReviewsByProduct] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('reviews') || '{}');
    } catch {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem('reviews', JSON.stringify(reviewsByProduct));
  }, [reviewsByProduct]);

  const addReview = (productId, review) => {
    setReviewsByProduct((prev) => ({
      ...prev,
      [productId]: [
        { ...review, id: Date.now(), date: new Date().toISOString() },
        ...(prev[productId] || []),
      ],
    }));
  };

  const getReviews = (productId) => reviewsByProduct[productId] || [];

  return (
    <ReviewContext.Provider value={{ addReview, getReviews }}>
      {children}
    </ReviewContext.Provider>
  );
};