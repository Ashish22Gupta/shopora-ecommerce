import { useParams, Link, useNavigate } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useProducts } from '../context/ProductContext';
import { useCart } from '../context/CartContext';
import { useRecentlyViewed } from '../context/RecentlyViewedContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { getDiscount } from '../data/products';
import ImageGallery from '../components/ImageGallery';
import { useReviews } from '../context/ReviewContext';
import ReviewForm from '../components/ReviewForm';
import { useCoupons } from '../context/CouponContext';
import Icon from '../components/Icon';

const ProductDetails = () => {
  const { id } = useParams();
  const { getProduct, products } = useProducts();
  const { addToCart } = useCart();
  const { addRecent } = useRecentlyViewed();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const { getReviews } = useReviews();
  const [quantity, setQuantity] = useState(1);
  const product = getProduct(id);
  const userReviews = product ? getReviews(product.id) : [];
  const { coupons } = useCoupons();
  const firstCoupon = Object.values(coupons).find((c) => c.active);

  const related = product
    ? products
        .filter((p) => p.category === product.category && p.id !== product.id)
        .slice(0, 4)
    : [];

  const saved = product ? isInWishlist(product.id) : false;
  const discount = product ? getDiscount(product) : 0;

  const imageRef = useRef(null);
  const contentRef = useRef(null);

  const [lastProductId, setLastProductId] = useState(product?.id);
  if (product?.id !== lastProductId) {
    setLastProductId(product?.id);
    setQuantity(1);
  }

  // useEffect(() => {
  //   if (product) addRecent(product.id);
  // }, [product?.id]);
  useEffect(() => {
    if (product) addRecent(product.id);
  }, [product, addRecent]);

  useEffect(() => {
    if (!imageRef.current || !contentRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        imageRef.current,
        { x: -80, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.8, ease: 'power3.out', clearProps: 'transform,opacity' }
      );
      gsap.fromTo(
        contentRef.current.children,
        { x: 40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          stagger: 0.12,
          duration: 0.6,
          ease: 'power3.out',
          delay: 0.15,
          clearProps: 'transform,opacity',
        }
      );
    });
    return () => ctx.revert();
  }, [id]);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
        <Icon name="search_off" size={64} className="mb-4 text-gray-300 dark:text-gray-600" />
        <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-3">
          Product Not Found
        </h2>
        <p className="text-gray-500 dark:text-gray-400 mb-6">
          The product you're looking for doesn't exist or was removed.
        </p>
        <Link
          to="/products"
          className="bg-blue-600 text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-blue-700 transition"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    addToast(`Added ${quantity} × ${product.name} to cart`, 'success');
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/checkout');
  };

  const handleWishlist = () => {
    toggleWishlist(product.id);
    addToast(
      saved ? 'Removed from wishlist' : 'Added to wishlist',
      saved ? 'info' : 'success'
    );
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-12">
      <Link
        to="/products"
        className="inline-flex items-center gap-1 text-gray-500 hover:text-blue-600 mb-8 transition"
      >
        <Icon name="arrow_back" size={20} />
        Back to Products
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start bg-white dark:bg-gray-800 p-6 md:p-8 rounded-3xl shadow-lg border border-gray-100 dark:border-gray-700">
        <div ref={imageRef} className="relative">
          <ImageGallery images={product.images || [product.image]} alt={product.name} />
          {discount > 0 && (
            <span className="absolute top-4 right-4 bg-red-500 text-white text-sm font-bold px-3 py-1.5 rounded-full shadow-lg z-10">
              -{discount}% OFF
            </span>
          )}
        </div>

        <div ref={contentRef} className="flex flex-col">
          <span className="text-blue-600 dark:text-blue-400 font-semibold tracking-wide uppercase mb-2 text-sm">
            {product.category}
          </span>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-3">
            {product.name}
          </h1>

          <div className="flex items-center gap-2 mb-4">
            <span className="text-yellow-500 text-lg">
              {'★'.repeat(Math.round(product.rating || 0))}
              <span className="text-gray-300 dark:text-gray-600">
                {'★'.repeat(5 - Math.round(product.rating || 0))}
              </span>
            </span>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {(product.rating || 0).toFixed(1)} ({product.reviewCount || 0} reviews)
            </span>
          </div>

          <p className="text-gray-600 dark:text-gray-300 text-base md:text-lg mb-6 leading-relaxed">
            {product.description}
          </p>

          <div className="flex items-center gap-4 mb-6">
            <span className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-100">
              ${product.price}
            </span>
            {discount > 0 && (
              <span className="text-lg text-gray-400 line-through">
                ${product.originalPrice}
              </span>
            )}
            <span
              className={`px-3 py-1 rounded-full text-sm font-bold ${
                product.stock === 0
                  ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                  : 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
              }`}
            >
              {product.stock === 0 ? 'Out of Stock' : `${product.stock} in stock`}
            </span>
          </div>

          {product.stock > 0 && (
            <div className="flex items-center gap-4 mb-6">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Quantity:
              </span>
              <div className="flex items-center gap-2 bg-gray-50 dark:bg-gray-700 rounded-lg p-1">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-8 h-8 rounded hover:bg-gray-200 dark:hover:bg-gray-600 flex items-center justify-center text-gray-800 dark:text-gray-100"
                  aria-label="Decrease quantity"
                >
                  <Icon name="remove" size={18} />
                </button>
                <span className="w-10 text-center font-semibold text-gray-800 dark:text-gray-100">
                  {quantity}
                </span>
                <button
                  onClick={() =>
                    setQuantity((q) => Math.min(product.stock, q + 1))
                  }
                  disabled={quantity >= product.stock}
                  className="w-8 h-8 rounded hover:bg-gray-200 dark:hover:bg-gray-600 flex items-center justify-center text-gray-800 dark:text-gray-100 disabled:opacity-40"
                  aria-label="Increase quantity"
                >
                  <Icon name="add" size={18} />
                </button>
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="flex-1 inline-flex items-center justify-center gap-1.5 bg-blue-600 text-white px-8 py-3 rounded-xl font-bold text-base hover:bg-blue-700 transition shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Icon name="shopping_cart" size={20} filled/>
              {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>
            <button
              onClick={handleBuyNow}
              disabled={product.stock === 0}
              className="flex-1 inline-flex items-center justify-center gap-1.5 bg-orange-500 text-white px-8 py-3 rounded-xl font-bold text-base hover:bg-orange-600 transition shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Icon name="bolt" size={20} filled/>
              Buy Now
            </button>
            <button
              onClick={handleWishlist}
              className={`px-4 py-3 rounded-xl font-bold text-base transition shadow-md inline-flex items-center justify-center ${
                saved
                  ? 'bg-red-500 text-white hover:bg-red-600'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-100 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
              aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              <Icon name="favorite" size={22} filled={saved} />
            </button>
          </div>

          {firstCoupon && (
            <div className="mt-5 flex items-start gap-3 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 border border-amber-200 dark:border-amber-900/40 rounded-xl p-3">
              <div className="shrink-0 w-9 h-9 rounded-lg bg-amber-500 text-white flex items-center justify-center">
                <Icon name="redeem" size={20} filled />
              </div>
              <div className="flex-grow">
                <p className="text-sm font-semibold text-gray-800 dark:text-gray-100">
                  Save on this order!
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">
                  Use code{' '}
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(firstCoupon.code);
                    }}
                    className="font-mono font-bold bg-white dark:bg-gray-700 px-2 py-0.5 rounded border border-amber-300 dark:border-amber-700 text-amber-700 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-900/30 transition"
                  >
                    {firstCoupon.code}
                  </button>{' '}
                  — {firstCoupon.label}.{' '}
                  <span className="text-amber-700 dark:text-amber-400 font-medium">
                    Click to copy
                  </span>
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-4">
            You might also like
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {related.map((p) => (
              <Link
                key={p.id}
                to={`/products/${p.id}`}
                className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition border border-gray-100 dark:border-gray-700"
              >
                <img src={p.image} alt={p.name} className="w-full h-40 object-cover" />
                <div className="p-3">
                  <p className="text-sm font-medium text-gray-800 dark:text-gray-100 line-clamp-2">
                    {p.name}
                  </p>
                  <p className="text-base font-bold text-blue-600 dark:text-blue-400 mt-1">
                    ${p.price}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="mt-16">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6">
          Customer Reviews ({product.reviewCount || 0})
        </h2>

        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 mb-6">
          <div className="flex items-center gap-6 flex-wrap">
            <div className="text-center">
              <div className="text-5xl font-bold text-gray-800 dark:text-gray-100">
                {(product.rating || 0).toFixed(1)}
              </div>
              <div className="text-yellow-500 text-xl mt-1">
                {'★'.repeat(Math.round(product.rating || 0))}
                <span className="text-gray-300 dark:text-gray-600">
                  {'★'.repeat(5 - Math.round(product.rating || 0))}
                </span>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                {product.reviewCount || 0} reviews
              </p>
            </div>
            <div className="flex-grow min-w-[200px]">
              {[5, 4, 3, 2, 1].map((star) => {
                const pct =
                  star === Math.round(product.rating || 0) ? 70 : star === 5 ? 60 : 10;
                return (
                  <div key={star} className="flex items-center gap-3 text-sm mb-1">
                    <span className="w-8 text-gray-600 dark:text-gray-400">{star}★</span>
                    <div className="flex-grow h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-yellow-400 transition-all duration-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="w-10 text-right text-gray-500 dark:text-gray-400">
                      {pct}%
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <ReviewForm productId={product.id} />
        {userReviews.length > 0 ? (
          <div className="space-y-4">
            {userReviews.map((rev) => (
              <div
                key={rev.id}
                className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center font-bold text-blue-600 dark:text-blue-400">
                      {rev.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800 dark:text-gray-100 text-sm">{rev.name}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {new Date(rev.date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="text-yellow-500">
                    {'★'.repeat(rev.rating)}
                    <span className="text-gray-300 dark:text-gray-600">{'★'.repeat(5 - rev.rating)}</span>
                  </div>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300">{rev.text}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-400 py-8">
            No reviews yet. Be the first to review!
          </p>
        )}
      </section>
    </div>
  );
};

export default ProductDetails;