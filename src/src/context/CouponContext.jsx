import { createContext, useContext, useState, useEffect } from 'react';

const CouponContext = createContext();
export const useCoupons = () => useContext(CouponContext);

const DEFAULT_COUPONS = {
  SAVE10: { code: 'SAVE10', type: 'percent', value: 10, label: '10% off', active: true },
  SAVE20: { code: 'SAVE20', type: 'percent', value: 20, label: '20% off', active: true },
  FLAT50: { code: 'FLAT50', type: 'flat', value: 50, label: '$50 off', active: true },
  FREESHIP: { code: 'FREESHIP', type: 'shipping', value: 0, label: 'Free shipping', active: true },
};

export const CouponProvider = ({ children }) => {
  const [coupons, setCoupons] = useState(() => {
    try {
      const saved = localStorage.getItem('coupons');
      return saved ? JSON.parse(saved) : DEFAULT_COUPONS;
    } catch {
      return DEFAULT_COUPONS;
    }
  });

  useEffect(() => {
    localStorage.setItem('coupons', JSON.stringify(coupons));
  }, [coupons]);

  const addCoupon = ({ code, type, value, label }) => {
    const key = code.trim().toUpperCase();
    if (!key) return { ok: false, message: 'Code required' };
    if (coupons[key]) return { ok: false, message: 'Code already exists' };
    setCoupons((prev) => ({
      ...prev,
      [key]: { code: key, type, value: Number(value), label, active: true },
    }));
    return { ok: true, message: 'Coupon added' };
  };

  const updateCoupon = (code, updates) => {
    setCoupons((prev) => ({
      ...prev,
      [code]: { ...prev[code], ...updates },
    }));
  };

  const deleteCoupon = (code) => {
    setCoupons((prev) => {
      const next = { ...prev };
      delete next[code];
      return next;
    });
  };

  const toggleCoupon = (code) => {
    setCoupons((prev) => ({
      ...prev,
      [code]: { ...prev[code], active: !prev[code].active },
    }));
  };

  const findCoupon = (code) => {
    const key = code.trim().toUpperCase();
    const c = coupons[key];
    return c && c.active ? c : null;
  };

  return (
    <CouponContext.Provider
      value={{ coupons, addCoupon, updateCoupon, deleteCoupon, toggleCoupon, findCoupon }}
    >
      {children}
    </CouponContext.Provider>
  );
};