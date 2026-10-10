import { Link } from 'react-router-dom';
import { useCompare } from '../context/CompareContext';
import { useProducts } from '../context/ProductContext';

const CompareBar = () => {
  const { compareIds, removeCompare } = useCompare();
  const { products } = useProducts();

  if (compareIds.length === 0) return null;

  const items = compareIds
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-white dark:bg-gray-800 shadow-2xl rounded-2xl border border-gray-100 dark:border-gray-700 px-4 py-3 flex items-center gap-3 z-40 max-w-2xl min-w-75">
      <div className="flex -space-x-3">
        {items.map((p) => (
          <div key={p.id} className="relative">
            <img
              src={p.image}
              alt={p.name}
              className="w-12 h-12 rounded-full object-cover border-2 border-white dark:border-gray-800"
            />
            <button
              onClick={() => removeCompare(p.id)}
              className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
              aria-label="Remove"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-3 w-3"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={3}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>
        ))}
      </div>
      <Link
        to="/compare"
        className="bg-blue-600 text-white font-bold px-5 py-2 rounded-xl hover:bg-blue-700 transition text-sm whitespace-nowrap"
      >
        Compare ({items.length}) →
      </Link>
    </div>
  );
};

export default CompareBar;