import { Link } from 'react-router-dom';
import { getDiscount } from '../data/products';
import { useWishlist } from '../context/WishlistContext';
import { useCompare } from '../context/CompareContext';

const ProductCard = ({ product, onDelete, onEdit }) => {
  const discount = getDiscount(product);
  const { toggleWishlist, isInWishlist } = useWishlist();
  const saved = isInWishlist(product.id);
  const { toggleCompare, isInCompare, compareIds, MAX_COMPARE } = useCompare();
  const inCompare = isInCompare(product.id);

  const stockColor =
    product.stock === 0
      ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
      : product.stock < 20
      ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
      : 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';

  const stockText =
    product.stock === 0 ? 'Out of Stock' : `${product.stock} in stock`;

  const compareDisabled = !inCompare && compareIds.length >= MAX_COMPARE;

  return (
    <Link to={`/products/${product.id}`} className="block group">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full relative border border-gray-100 dark:border-gray-700">
        <div className="relative h-52 bg-gray-100 dark:bg-gray-700 overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />

          <span className="absolute top-3 left-3 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm text-xs font-semibold px-2.5 py-1 rounded-full text-gray-700 dark:text-gray-200 z-10">
            {product.category}
          </span>

          <div className="absolute top-3 right-3 flex flex-col gap-2 items-end z-20">
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                toggleWishlist(product.id);
              }}
              className={`w-9 h-9 rounded-full flex items-center justify-center shadow-md transition backdrop-blur-sm ${
                saved
                  ? 'bg-red-500 text-white scale-105'
                  : 'bg-white/95 dark:bg-gray-800/95 text-gray-500 dark:text-gray-300 hover:bg-red-50 dark:hover:bg-red-900/30'
              }`}
              aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill={saved ? 'currentColor' : 'none'}
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
            </button>

            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                if (compareDisabled) return;
                toggleCompare(product.id);
              }}
              disabled={compareDisabled}
              title={
                inCompare
                  ? 'Remove from compare'
                  : compareDisabled
                  ? `Max ${MAX_COMPARE} products — remove one to add`
                  : 'Add to compare'
              }
              className={`w-9 h-9 rounded-full flex items-center justify-center shadow-md transition backdrop-blur-sm text-sm font-bold ${
                inCompare
                  ? 'bg-blue-600 text-white scale-105'
                  : compareDisabled
                  ? 'bg-white/95 dark:bg-gray-800/95 text-gray-300 dark:text-gray-600 cursor-not-allowed opacity-60'
                  : 'bg-white/95 dark:bg-gray-800/95 text-gray-500 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-blue-900/30 hover:text-blue-600'
              }`}
              aria-label={inCompare ? 'Remove from compare' : 'Add to compare'}
            >
              ⚖
            </button>
          </div>

          {discount > 0 && (
            <span className="absolute top-3 left-3 translate-y-8 bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-md z-10">
              -{discount}%
            </span>
          )}

          {product.badge && (
            <span className="absolute bottom-3 left-3 bg-orange-500 text-white text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded z-10">
              {product.badge}
            </span>
          )}

          {onDelete && (
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                if (window.confirm(`Delete "${product.name}"?`)) {
                  onDelete(product.id);
                }
              }}
              className="absolute bottom-3 right-3 bg-red-500 text-white p-2 rounded-full shadow-md hover:bg-red-600 transition z-10"
              aria-label="Delete product"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </button>
          )}

          {onEdit && (
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onEdit(product);
              }}
              className="absolute bottom-14 right-3 bg-blue-500 text-white p-2 rounded-full shadow-md hover:bg-blue-600 transition z-10"
              aria-label="Edit product"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </button>
          )}
        </div>

        <div className="p-4 flex flex-col flex-grow">
          <div className="flex items-center gap-1 mb-2">
            <span className="text-yellow-500 text-sm leading-none">
              {'★'.repeat(Math.round(product.rating || 0))}
              <span className="text-gray-300 dark:text-gray-600">
                {'★'.repeat(5 - Math.round(product.rating || 0))}
              </span>
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              ({product.reviewCount || 0})
            </span>
          </div>

          <h3 className="text-base font-bold text-gray-800 dark:text-gray-100 mb-1.5 line-clamp-2 min-h-[2.5rem]">
            {product.name}
          </h3>

          <p className="text-xs text-gray-500 dark:text-gray-400 mb-3 line-clamp-2 flex-grow">
            {product.description}
          </p>

          <div className="flex items-baseline gap-2 mb-3">
            <span className="text-xl font-bold text-blue-600 dark:text-blue-400">
              ${product.price}
            </span>
            {discount > 0 && (
              <span className="text-xs text-gray-400 line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>

          <span className={`text-[11px] font-bold px-2 py-1 rounded-full w-fit ${stockColor}`}>
            {stockText}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;