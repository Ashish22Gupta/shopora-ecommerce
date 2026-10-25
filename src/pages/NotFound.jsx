import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Icon from '../components/Icon';

const NotFound = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) navigate(`/products?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <div className="w-full max-w-xl mx-auto px-4 py-24 text-center">
      <Icon name="search_off" size={80} className="mx-auto text-gray-300 dark:text-gray-600 mb-4" />
      <h1 className="text-5xl font-bold text-gray-800 dark:text-gray-100 mb-4">404</h1>
      <p className="text-lg text-gray-500 dark:text-gray-400 mb-8">
        Oops! The page you're looking for doesn't exist.
      </p>

      <form onSubmit={handleSubmit} className="mb-8">
        <div className="relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for products instead..."
            className="w-full px-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-xl outline-none text-gray-800 dark:text-gray-100 focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="absolute right-1 top-1/2 -translate-y-1/2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Search
          </button>
        </div>
      </form>

      <div className="flex gap-3 justify-center">
        <Link
          to="/"
          className="bg-blue-600 text-white font-bold px-6 py-3 rounded-xl hover:bg-blue-700 transition"
        >
          Go Home
        </Link>
        <Link
          to="/products"
          className="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-100 font-bold px-6 py-3 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition"
        >
          Browse Products
        </Link>
      </div>
    </div>
  );
};

export default NotFound;