import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { useProducts } from '../context/ProductContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { getDiscount } from '../data/products';
import Icon from '../components/Icon';

const Wishlist = () => {
  const { wishlistIds, toggleWishlist } = useWishlist();
  const { products } = useProducts();
  const { addToCart } = useCart();
  const { addToast } = useToast();

  const items = wishlistIds
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);

  if (items.length === 0) {
    return (
      <div className="w-full max-w-2xl mx-auto px-4 py-20 text-center">
        <Icon name="favorite_border" size={72} className="mx-auto mb-6 text-gray-300 dark:text-gray-600" />
        <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-3">
          Your wishlist is empty
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mb-8">
          Save products you love and find them here later
        </p>
        <Link
          to="/products"
          className="inline-block bg-blue-600 text-white font-bold px-8 py-3 rounded-xl hover:bg-blue-700 transition"
        >
          Explore Products
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-2">
        My Wishlist
      </h1>
      <p className="text-gray-500 dark:text-gray-400 mb-8">
        {items.length} {items.length === 1 ? 'item' : 'items'} saved
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((product) => {
          const discount = getDiscount(product);
          return (
            <div
              key={product.id}
              className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition border border-gray-100 dark:border-gray-700 flex flex-col"
            >
              <Link to={`/products/${product.id}`} className="relative h-44 bg-gray-100 dark:bg-gray-700 block">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {discount > 0 && (
                  <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                    -{discount}%
                  </span>
                )}
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    toggleWishlist(product.id);
                    addToast('Removed from wishlist', 'info');
                  }}
                  className="absolute top-2 right-2 bg-white dark:bg-gray-800 rounded-full p-2 shadow hover:bg-red-50 dark:hover:bg-red-900/30 transition text-red-500 flex"
                  aria-label="Remove from wishlist"
                >
                  <Icon name="favorite" size={18} filled />
                </button>
              </Link>

              <div className="p-4 flex flex-col flex-grow">
                <Link
                  to={`/products/${product.id}`}
                  className="font-semibold text-gray-800 dark:text-gray-100 line-clamp-2 mb-2"
                >
                  {product.name}
                </Link>
                <div className="flex items-baseline gap-2 mb-3">
                  <span className="font-bold text-blue-600 dark:text-blue-400">
                    ${product.price}
                  </span>
                  {discount > 0 && (
                    <span className="text-xs text-gray-400 line-through">
                      ${product.originalPrice}
                    </span>
                  )}
                </div>
                <button
                  onClick={() => {
                    addToCart(product);
                    addToast('Added to cart', 'success');
                  }}
                  disabled={product.stock === 0}
                  className="mt-auto inline-flex items-center justify-center gap-1.5 bg-blue-600 text-white font-bold py-2 rounded-xl hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                >
                  <Icon name="shopping_cart" size={16} filled/>
                  {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Wishlist;