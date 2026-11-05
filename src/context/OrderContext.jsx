import { createContext, useContext, useState, useEffect } from 'react';

const OrderContext = createContext();
export const useOrders = () => useContext(OrderContext);

const generateOrderId = () => {
  const ts = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `ORD-${ts}-${rand}`;
};

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('orders') || '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders));
  }, [orders]);

  const [returnRequests, setReturnRequests] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('returnRequests') || '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('returnRequests', JSON.stringify(returnRequests));
  }, [returnRequests]);

  const createOrder = ({ items, subtotal, discount = 0, tax, shipping, total, coupon = null, address, payment }) => {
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
     deliveredAt: new Date().toISOString(), 
   };
   setOrders((prev) => [order, ...prev]);
   return order;
  };

  const cancelOrder = (id) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status: 'Cancelled' } : o))
    );
  };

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
    };
    setReturnRequests((prev) => [request, ...prev]);
    return request;
  };

  const getReturnRequestForOrder = (orderId) =>
    returnRequests.find(
      (r) => r.orderId === orderId && r.status !== 'Cancelled'
    );

  const cancelReturnRequest = (id) => {
    setReturnRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: 'Cancelled' } : r))
    );
  };

  const getOrder = (id) => orders.find((o) => o.id === id);

  return (
    <OrderContext.Provider
      value={{orders, createOrder, getOrder, cancelOrder, returnRequests, createReturnRequest, getReturnRequestForOrder, cancelReturnRequest,}}>
      {children}
    </OrderContext.Provider>
  );
};
