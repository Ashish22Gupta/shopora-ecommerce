import { createContext, useContext, useState, useEffect } from 'react';
import { mockProducts } from '../data/products';

const ProductContext = createContext();
export const useProducts = () => useContext(ProductContext);

const DATA_VERSION = 'v2';
const DEFAULT_IMAGE =
  'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop';

const sanitizeProduct = (p) => {
  const mainImage = p.image || DEFAULT_IMAGE;
  const images =
    Array.isArray(p.images) && p.images.length > 0 ? p.images : [mainImage];

  return {
    id: p.id ?? Date.now() + Math.random(),
    name: p.name || 'Untitled Product',
    price: Number(p.price) || 0,
    originalPrice: Number(p.originalPrice) || Number(p.price) || 0,
    category: p.category || 'Uncategorized',
    stock: Number(p.stock) || 0,
    rating: Number(p.rating) || 4.0,
    reviewCount: Number(p.reviewCount) || 0,
    badge: p.badge || null,
    image: mainImage,
    images,
    description: p.description || 'No description provided.',
  };
};

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState(() => {
    try {
      const savedVersion = localStorage.getItem('productsVersion');
      const saved = localStorage.getItem('products');

      if (savedVersion !== DATA_VERSION || !saved) {
        localStorage.setItem('productsVersion', DATA_VERSION);
        return mockProducts.map(sanitizeProduct);
      }

      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) && parsed.length
        ? parsed.map(sanitizeProduct)
        : mockProducts.map(sanitizeProduct);
    } catch {
      return mockProducts.map(sanitizeProduct);
    }
  });

  useEffect(() => {
    localStorage.setItem('products', JSON.stringify(products));
  }, [products]);

  const addProduct = (p) =>
    setProducts((prev) => [sanitizeProduct({ ...p, id: Date.now() }), ...prev]);
  const updateProduct = (id, u) =>
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...u } : p)));
  const deleteProduct = (id) => setProducts((prev) => prev.filter((p) => p.id !== id));
  const getProduct = (id) => products.find((p) => String(p.id) === String(id));

  return (
    <ProductContext.Provider
      value={{ products, addProduct, updateProduct, deleteProduct, getProduct }}
    >
      {children}
    </ProductContext.Provider>
  );
};