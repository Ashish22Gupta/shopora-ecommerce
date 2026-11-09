import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { getDiscount } from '../data/products';
import { useCoupons } from '../context/CouponContext';
import Icon from '../components/Icon';

const Cart = () => {
  const {
    cartItems,
    updateQuantity,
    removeFromCart,
    pricing,
    coupon,
    applyCoupon,
    removeCoupon,
    FREE_SHIPPING_THRESHOLD,
  } = useCart();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const [couponInput, setCouponInput] = useState('');
  const { coupons } = useCoupons();
  const activeCoupons = Object.values(coupons).filter((c) => c.active);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const result = applyCoupon(couponInput);
    if (result.ok) {
      addToast(result.message, 'success');
      setCouponInput('');
    } else {
      addToast(result.message, 'error');
    }
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) return;
    navigate('/checkout');
  };

  if (cartItems.length === 0) {
    return (
      <div className="w-full max-w-3xl mx-auto px-4 py-20 text-center">
        <Icon
          name="shopping_cart"
          size={72}
          className="mx-auto mb-6 text-gray-300 dark:text-gray-600"
          filled
        />
        <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-3">
          Your cart is empty
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mb-8">
          Add some products to get started
        </p>
        <Link
          to="/products"
          className="inline-block bg-blue-600 text-white font-bold px-8 py-3 rounded-xl hover:bg-blue-700 transition"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  const subtotalAfterDiscount = pricing.subtotal - pricing.discount;
  const remainingForFreeShip = FREE_SHIPPING_THRESHOLD - subtotalAfterDiscount;

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-8">
        Shopping Cart ({cartItems.length} {cartItems.length === 1 ? 'item' : 'items'})
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {remainingForFreeShip > 0 && (
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900/40 rounded-xl p-4">
              <p className="text-sm text-blue-800 dark:text-blue-300 font-medium mb-2 flex items-center gap-1.5">
                <Icon name="local_shipping" size={18} />
                <span>
                  Add <strong>${remainingForFreeShip.toFixed(2)}</strong> more for FREE shipping
                </span>
              </p>
              <div className="w-full h-2 bg-blue-100 dark:bg-blue-900/40 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-500 transition-all duration-500"
                  style={{
                    width: `${Math.min(100, (subtotalAfterDiscount / FREE_SHIPPING_THRESHOLD) * 100)}%`,
                  }}
                />
              </div>
            </div>
          )}

          {cartItems.map((item) => {
            const discount = getDiscount(item);
            return (
              <div
                key={item.id}
                className="flex gap-4 bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700"
              >
                <Link to={`/products/${item.id}`} className="shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 md:w-28 md:h-28 object-cover rounded-xl"
                  />
                </Link>

                <div className="flex-grow min-w-0">
                  <Link
                    to={`/products/${item.id}`}
                    className="text-base md:text-lg font-bold text-gray-800 dark:text-gray-100 hover:text-blue-600 line-clamp-2"
                  >
                    {item.name}
                  </Link>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                    {item.category}
                  </p>

                  <div className="flex items-baseline gap-2 mt-2">
                    <span className="text-lg font-bold text-blue-600 dark:text-blue-400">
                      ${item.price}
                    </span>
                    {discount > 0 && (
                      <span className="text-xs text-gray-400 line-through">
                        ${item.originalPrice}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-3 mt-3 flex-wrap">
                    <div className="flex items-center gap-2 bg-gray-50 dark:bg-gray-700 rounded-lg p-1">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-7 h-7 rounded hover:bg-gray-200 dark:hover:bg-gray-600 flex items-center justify-center text-gray-800 dark:text-gray-100"
                        aria-label="Decrease quantity"
                      >
                        <Icon name="remove" size={16} />
                      </button>
                      <span className="w-8 text-center font-semibold text-gray-800 dark:text-gray-100">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        disabled={item.quantity >= (item.stock || 999)}
                        className="w-7 h-7 rounded hover:bg-gray-200 dark:hover:bg-gray-600 flex items-center justify-center text-gray-800 dark:text-gray-100 disabled:opacity-40"
                        aria-label="Increase quantity"
                      >
                        <Icon name="add" size={16} />
                      </button>
                    </div>

                    <button
                      onClick={() => {
                        removeFromCart(item.id);
                        addToast('Removed from cart', 'info');
                      }}
                      className="text-sm text-red-500 hover:text-red-600 font-medium"
                    >
                      Remove
                    </button>
                  </div>
                </div>

                <div className="shrink-0 text-right">
                  <p className="font-bold text-gray-900 dark:text-gray-100">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 sticky top-30">
            <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-4">
              Order Summary
            </h2>

            {coupon ? (
              <div className="flex items-center justify-between bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-900/40 rounded-lg px-3 py-2 mb-4">
                <div>
                  <p className="text-sm font-bold text-green-700 dark:text-green-400 flex items-center gap-1">
                    <Icon name="check_circle" size={16} />
                    {coupon.code}
                  </p>
                  <p className="text-xs text-green-600 dark:text-green-500">
                    {coupon.label}
                  </p>
                </div>
                <button
                  onClick={() => {
                    removeCoupon();
                    addToast('Coupon removed', 'info');
                  }}
                  className="text-green-700 dark:text-green-400 hover:text-green-900"
                  aria-label="Remove coupon"
                >
                  <Icon name="close" size={18} />
                </button>
              </div>
            ) : (
              <>
                <form onSubmit={handleApplyCoupon} className="flex gap-2 mb-3">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Coupon code"
                    className="flex-grow px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg outline-none text-sm text-gray-800 dark:text-gray-100 focus:ring-2 focus:ring-blue-500"
                  />
                  <button
                    type="submit"
                    className="bg-gray-800 dark:bg-gray-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-gray-900 dark:hover:bg-gray-500 transition"
                  >
                    Apply
                  </button>
                </form>

                {activeCoupons.length > 0 && (
                  <div className="mb-4">
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-2 font-medium">
                      Available offers — click to apply:
                    </p>
                    <div className="space-y-1.5">
                      {activeCoupons.map((c) => (
                        <button
                          key={c.code}
                          onClick={() => {
                            const result = applyCoupon(c.code);
                            if (result.ok) addToast(result.message, 'success');
                            else addToast(result.message, 'error');
                          }}
                          className="w-full flex items-center justify-between gap-2 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border border-blue-200 dark:border-blue-900/40 rounded-lg px-3 py-2 text-left hover:border-blue-400 dark:hover:border-blue-500 hover:shadow-sm transition group"
                        >
                          <div className="flex-grow min-w-0">
                            <p className="font-mono font-bold text-xs text-blue-700 dark:text-blue-400 group-hover:underline">
                              {c.code}
                            </p>
                            <p className="text-[11px] text-gray-600 dark:text-gray-400 truncate">
                              {c.label}
                            </p>
                          </div>
                          <span className="shrink-0 text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 bg-white dark:bg-gray-800 px-2 py-0.5 rounded-full">
                            Apply
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}

            <div className="space-y-2 text-sm border-t border-gray-100 dark:border-gray-700 pt-4">
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Subtotal</span>
                <span className="font-semibold">${pricing.subtotal.toFixed(2)}</span>
              </div>
              {pricing.discount > 0 && (
                <div className="flex justify-between text-green-600 dark:text-green-400">
                  <span>Discount</span>
                  <span className="font-semibold">−${pricing.discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Shipping</span>
                <span className="font-semibold">
                  {pricing.shipping === 0 ? 'FREE' : `$${pricing.shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Tax (8%)</span>
                <span className="font-semibold">${pricing.tax.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex justify-between items-center border-t border-gray-100 dark:border-gray-700 pt-4 mt-4 mb-6">
              <span className="font-bold text-lg text-gray-800 dark:text-gray-100">Total</span>
              <span className="font-bold text-2xl text-blue-600 dark:text-blue-400">
                ${pricing.total.toFixed(2)}
              </span>
            </div>

            <button
              onClick={handleCheckout}
              className="w-full inline-flex items-center justify-center gap-1.5 bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition shadow-lg"
            >
              Proceed to Checkout
              <Icon name="arrow_forward" size={18} />
            </button>

            <Link
              to="/products"
              className="block text-center text-sm text-gray-500 hover:text-blue-600 dark:text-gray-400 mt-3"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;