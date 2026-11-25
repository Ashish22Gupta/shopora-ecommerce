import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const OrderContext = createContext();
export const useOrders = () => useContext(OrderContext);

const generateOrderId = () => {
  const ts = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `ORD-${ts}-${rand}`;
};

const RETURN_WINDOW_DAYS = 7;
const DELIVERY_STAGE_HOURS = 1;

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('orders') || '[]');
    } catch {
      return [];
    }
  });

  const [returnRequests, setReturnRequests] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('returnRequests') || '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('returnRequests', JSON.stringify(returnRequests));
  }, [returnRequests]);

  const createOrder = ({
    items,
    subtotal,
    discount = 0,
    tax,
    shipping,
    total,
    coupon = null,
    address,
    payment,
  }) => {
    const order = {
      id: generateOrderId(),
      items,
      subtotal,
      discount,
      tax,
      shipping,
      total,
      coupon,
      address,
      payment,
      status: 'Confirmed',
      createdAt: new Date().toISOString(),
      estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
      deliveredAt: null,
    };
    setOrders((prev) => [order, ...prev]);
    return order;
  };

  const cancelOrder = (id) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status: 'Cancelled' } : o))
    );
  };

  const markOrderDelivered = useCallback((orderId) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId && o.status !== 'Delivered' && o.status !== 'Cancelled'
          ? {
              ...o,
              status: 'Delivered',
              deliveredAt: o.deliveredAt || new Date().toISOString(),
            }
          : o
      )
    );
  }, []);

  const getReturnRequestForOrder = (orderId) =>
    returnRequests.find(
      (r) =>
        r.orderId === orderId &&
        r.status !== 'Cancelled'
    );

  const createReturnRequest = ({
    orderId,
    itemIds,
    type,
    reason,
    details,
    refundMethod,
  }) => {
    const request = {
      id: `RET-${Date.now().toString(36).toUpperCase()}`,
      orderId,
      itemIds,
      type,
      reason,
      details,
      refundMethod: type === 'return' ? refundMethod : null,
      status: 'Pending Review',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setReturnRequests((prev) => [request, ...prev]);
    return request;
  };

  const cancelReturnRequest = (id) => {
    setReturnRequests((prev) =>
      prev.map((r) =>
        r.id === id
          ? { ...r, status: 'Cancelled', updatedAt: new Date().toISOString() }
          : r
      )
    );
  };

  const updateReturnRequestStatus = (id, status, rejectionReason = null) => {
    setReturnRequests((prev) =>
      prev.map((r) =>
        r.id === id
          ? {
              ...r,
              status,
              updatedAt: new Date().toISOString(),
              ...(rejectionReason !== null && { rejectionReason }),
            }
          : r
      )
    );
  };

  const getOrder = (id) => orders.find((o) => o.id === id);

  return (
    <OrderContext.Provider
      value={{
        orders,
        createOrder,
        getOrder,
        cancelOrder,
        markOrderDelivered,

        returnRequests,
        createReturnRequest,
        getReturnRequestForOrder,
        cancelReturnRequest,
        updateReturnRequestStatus,

        RETURN_WINDOW_DAYS,
        DELIVERY_STAGE_HOURS,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};
