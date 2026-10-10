import { Link } from 'react-router-dom';
import { useCompare } from '../context/CompareContext';
import { useProducts } from '../context/ProductContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { getDiscount } from '../data/products';

const Compare = () => {
  const { compareIds, removeCompare, clearCompare, MAX_COMPARE } = useCompare();
  const { products } = useProducts();
  const { addToCart } = useCart();
  const { addToast } = useToast();

  const items = compareIds
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);

  if (items.length === 0) {
    return (
      <div className="w-full max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="text-7xl mb-6">⚖️</div>
        <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-3">
          Nothing to compare
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mb-8">
          Add up to {MAX_COMPARE} products to compare them side by side
        </p>
        <Link
          to="/products"
          className="inline-block bg-blue-600 text-white font-bold px-8 py-3 rounded-xl hover:bg-blue-700 transition"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  const lowestPrice = Math.min(...items.map((p) => p.price));
  const highestRating = Math.max(...items.map((p) => p.rating || 0));
  const bestDiscount = Math.max(...items.map((p) => getDiscount(p)));

  const ROWS = [
    {
      label: 'Price',
      render: (p) => (
        <div className="flex items-center gap-2">
          <span className="font-bold text-lg text-blue-600 dark:text-blue-400">
            ${p.price}
          </span>
          {p.price === lowestPrice && items.length > 1 && (
            <span className="text-[10px] font-bold bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 px-2 py-0.5 rounded-full whitespace-nowrap">
              Best Price
            </span>
          )}
        </div>
      ),
    },
    {
      label: 'Original Price',
      render: (p) =>
        p.originalPrice > p.price ? (
          <span className="line-through text-gray-400">${p.originalPrice}</span>
        ) : (
          <span className="text-gray-400">–</span>
        ),
    },
    {
      label: 'Discount',
      render: (p) => {
        const d = getDiscount(p);
        if (d === 0) return <span className="text-gray-400">–</span>;
        return (
          <div className="flex items-center gap-2">
            <span className="text-red-500 font-bold">-{d}%</span>
            {d === bestDiscount && d > 0 && items.length > 1 && (
              <span className="text-[10px] font-bold bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 px-2 py-0.5 rounded-full whitespace-nowrap">
                Best Deal
              </span>
            )}
          </div>
        );
      },
    },
    {
      label: 'Rating',
      render: (p) => (
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-yellow-500">
            {'★'.repeat(Math.round(p.rating || 0))}
            <span className="text-gray-300 dark:text-gray-600">
              {'★'.repeat(5 - Math.round(p.rating || 0))}
            </span>
          </span>
          <span className="text-xs text-gray-500 dark:text-gray-400">
            ({(p.rating || 0).toFixed(1)})
          </span>
          {(p.rating || 0) === highestRating && items.length > 1 && (
            <span className="text-[10px] font-bold bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400 px-2 py-0.5 rounded-full whitespace-nowrap">
              Top Rated
            </span>
          )}
        </div>
      ),
    },
    { label: 'Reviews', render: (p) => p.reviewCount || 0 },
    { label: 'Category', render: (p) => p.category },
    {
      label: 'Stock',
      render: (p) =>
        p.stock === 0 ? (
          <span className="text-red-500 font-bold">Out of Stock</span>
        ) : (
          <span className="text-green-600 font-bold">{p.stock} available</span>
        ),
    },
    {
      label: 'Description',
      render: (p) => (
        <span className="text-sm text-gray-600 dark:text-gray-300 line-clamp-4">
          {p.description}
        </span>
      ),
    },
  ];

  const handleClearAll = () => {
    if (window.confirm('Clear all products from compare?')) {
      clearCompare();
      addToast('Compare list cleared', 'info');
    }
  };

  const emptySlots = Math.max(0, MAX_COMPARE - items.length);

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100">
            Compare Products
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Comparing {items.length} of {MAX_COMPARE} products
          </p>
        </div>
        <button
          onClick={handleClearAll}
          className="text-sm text-red-500 hover:text-red-600 font-medium px-4 py-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition"
        >
          Clear all
        </button>
      </div>

      <p className="lg:hidden text-xs text-gray-400 mb-2 text-center">
        ← Swipe horizontally to see more →
      </p>

      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-x-auto">
        <table className="w-full min-w-[700px]">
          <thead>
            <tr>
              <th className="w-40 p-4 text-left text-sm text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-700 sticky left-0 z-10">
                Feature
              </th>

              {items.map((p) => (
                <th
                  key={p.id}
                  className="p-4 text-left bg-gray-50 dark:bg-gray-700 relative min-w-[200px]"
                >
                  <button
                    onClick={() => {
                      removeCompare(p.id);
                      addToast('Removed from compare', 'info');
                    }}
                    className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white dark:bg-gray-800 text-gray-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 flex items-center justify-center text-lg leading-none shadow-sm transition"
                    aria-label="Remove"
                  >
                    ×
                  </button>
                  <Link to={`/products/${p.id}`} className="block group">
                    <div className="w-24 h-24 rounded-lg overflow-hidden mb-3 bg-white dark:bg-gray-800">
                      <img
                        src={p.image}
                        alt={p.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <p className="font-bold text-gray-800 dark:text-gray-100 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition">
                      {p.name}
                    </p>
                  </Link>
                </th>
              ))}

              {Array.from({ length: emptySlots }).map((_, i) => (
                <th
                  key={`empty-${i}`}
                  className="p-4 bg-gray-50 dark:bg-gray-700 min-w-[200px] border-l border-dashed border-gray-200 dark:border-gray-600"
                >
                  <Link
                    to="/products"
                    className="flex flex-col items-center justify-center w-24 h-24 mx-auto mb-3 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600 text-gray-400 hover:border-blue-400 hover:text-blue-500 transition"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-8 w-8"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 4v16m8-8H4"
                      />
                    </svg>
                  </Link>
                  <p className="text-xs text-gray-400 text-center">
                    Add product
                  </p>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row, i) => (
              <tr
                key={row.label}
                className={
                  i % 2 === 0 ? 'bg-gray-50/50 dark:bg-gray-700/30' : ''
                }
              >
                <td className="p-4 text-sm font-bold text-gray-700 dark:text-gray-300 sticky left-0 bg-inherit backdrop-blur-sm z-10">
                  {row.label}
                </td>
                {items.map((p) => (
                  <td
                    key={p.id}
                    className="p-4 text-sm text-gray-800 dark:text-gray-100 align-top"
                  >
                    {row.render(p)}
                  </td>
                ))}
                {Array.from({ length: emptySlots }).map((_, idx) => (
                  <td
                    key={`empty-${idx}`}
                    className="p-4 border-l border-dashed border-gray-200 dark:border-gray-600"
                  />
                ))}
              </tr>
            ))}

            <tr className="border-t border-gray-100 dark:border-gray-700">
              <td className="p-4 sticky left-0 bg-white dark:bg-gray-800 z-10" />
              {items.map((p) => (
                <td key={p.id} className="p-4">
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => {
                        addToCart(p);
                        addToast('Added to cart', 'success');
                      }}
                      disabled={p.stock === 0}
                      className="w-full bg-blue-600 text-white font-bold py-2 rounded-xl hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed text-sm shadow-sm"
                    >
                      {p.stock === 0 ? 'Out of Stock' : '🛒 Add to Cart'}
                    </button>
                    <Link
                      to={`/products/${p.id}`}
                      className="w-full text-center bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-100 font-semibold py-2 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition text-sm"
                    >
                      View Details
                    </Link>
                  </div>
                </td>
              ))}
              {Array.from({ length: emptySlots }).map((_, idx) => (
                <td
                  key={`empty-${idx}`}
                  className="p-4 border-l border-dashed border-gray-200 dark:border-gray-600"
                />
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Compare;