import { createContext, useState, useContext, useEffect, useMemo } from 'react';
import { useCoupons } from './CouponContext';

const CartContext = createContext();
export const useCart = () => useContext(CartContext);

const COUPONS = {
  SAVE10: { type: 'percent', value: 10, label: '10% off' },
  SAVE20: { type: 'percent', value: 20, label: '20% off' },
  FLAT50: { type: 'flat', value: 50, label: '$50 off' },
  FREESHIP: { type: 'shipping', value: 0, label: 'Free shipping' },
};

const FREE_SHIPPING_THRESHOLD = 50;
const SHIPPING_FEE = 9.99;
const TAX_RATE = 0.08;

export const CartProvider = ({ children }) => {
  const { findCoupon } = useCoupons();
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem('cartItems');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [coupon, setCoupon] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('cartCoupon') || 'null');
    } catch {
      return null;
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product, quantity = 1) => {
    if (!product || (product.stock ?? 0) <= 0) return; // reject OOS
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      const maxStock = product.stock ?? 999;
      if (existing) {
        return prev.map((i) =>
          i.id === product.id
            ? { ...i, quantity: Math.min(i.quantity + quantity, maxStock) }
            : i
        );
      }
      return [...prev, { ...product, quantity: Math.min(quantity, maxStock) }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (productId) => {
    setCartItems((prev) => prev.filter((i) => i.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) return removeFromCart(productId);
    setCartItems((prev) =>
      prev.map((i) => {
        if (i.id !== productId) return i;
        const max = i.stock ?? 999;
        return { ...i, quantity: Math.min(newQuantity, max) };
      })
    );
  };

  const clearCart = () => {
    setCartItems([]);
    setCoupon(null);
  };

  const applyCoupon = (code) => {
    const c = findCoupon(code);
    if (!c) return { ok: false, message: 'Invalid or inactive coupon' };
    setCoupon(c);
    return { ok: true, message: `Applied: ${c.label}` };
  };

  const removeCoupon = () => setCoupon(null);

  const pricing = useMemo(() => {
    const subtotal = cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0);

    let discount = 0;
    let freeShip = false;

    if (coupon) {
      if (coupon.type === 'percent') {
        discount = (subtotal * coupon.value) / 100;
      } else if (coupon.type === 'flat') {
        discount = Math.min(coupon.value, subtotal);
      } else if (coupon.type === 'shipping') {
        freeShip = true;
      }
    }

    const subtotalAfterDiscount = Math.max(0, subtotal - discount);
    const shipping =
      freeShip || subtotalAfterDiscount >= FREE_SHIPPING_THRESHOLD || cartItems.length === 0
        ? 0
        : SHIPPING_FEE;
    const tax = subtotalAfterDiscount * TAX_RATE;
    const total = subtotalAfterDiscount + shipping + tax;

    return {
      subtotal: +subtotal.toFixed(2),
      discount: +discount.toFixed(2),
      shipping: +shipping.toFixed(2),
      tax: +tax.toFixed(2),
      total: +total.toFixed(2),
    };
  }, [cartItems, coupon]);

  const cartCount = cartItems.reduce((total, i) => total + i.quantity, 0);
  const cartTotal = pricing.total;

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,
        pricing,
        coupon,
        applyCoupon,
        removeCoupon,
        isCartOpen,
        setIsCartOpen,
        COUPONS,
        FREE_SHIPPING_THRESHOLD,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};