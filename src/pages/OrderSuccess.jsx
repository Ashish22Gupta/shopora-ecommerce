import { useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import gsap from 'gsap';
import { useOrders } from '../context/OrderContext';

const OrderSuccess = () => {
  const { id } = useParams();
  const { getOrder } = useOrders();
  const order = getOrder(id);

  const checkRef = useRef(null);
  const cardRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (checkRef.current) {
        gsap.fromTo(
          checkRef.current,
          { scale: 0, rotation: -180 },
          {
            scale: 1,
            rotation: 0,
            duration: 0.7,
            ease: 'back.out(1.7)',
            clearProps: 'transform',
          }
        );
      }
      if (cardRef.current) {
        gsap.fromTo(
          cardRef.current,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, delay: 0.3, ease: 'power3.out', clearProps: 'transform,opacity' }
        );
      }
    });
    return () => ctx.revert();
  }, []);

  if (!order) {
    return (
      <div className="w-full max-w-2xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-4">
          Order not found
        </h1>
        <Link to="/" className="text-blue-600 hover:underline">
          Return home →
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-16 text-center">
      <div
        ref={checkRef}
        className="w-24 h-24 mx-auto mb-6 rounded-full bg-green-500 flex items-center justify-center text-white text-5xl font-bold shadow-lg"
      >
        ✓
      </div>

      <h1 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-gray-100 mb-2">
        Thank you for your order!
      </h1>
      <p className="text-gray-500 dark:text-gray-400 mb-8">
        Your order has been placed successfully
      </p>

      <div
        ref={cardRef}
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700 p-6 text-left"
      >
        <div className="flex justify-between items-start mb-4 pb-4 border-b border-gray-100 dark:border-gray-700">
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">Order ID</p>
            <p className="font-mono font-bold text-gray-800 dark:text-gray-100">{order.id}</p>
          </div>
          <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-bold px-3 py-1 rounded-full">
            {order.status}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4 pb-4 border-b border-gray-100 dark:border-gray-700 text-sm">
          <div>
            <p className="text-gray-500 dark:text-gray-400">Placed on</p>
            <p className="font-medium text-gray-800 dark:text-gray-100">
              {new Date(order.createdAt).toLocaleDateString()}
            </p>
          </div>
          <div>
            <p className="text-gray-500 dark:text-gray-400">Estimated delivery</p>
            <p className="font-medium text-gray-800 dark:text-gray-100">
              {new Date(order.estimatedDelivery).toLocaleDateString()}
            </p>
          </div>
        </div>

        <div className="space-y-2 mb-4 pb-4 border-b border-gray-100 dark:border-gray-700">
          {order.items.map((item) => (
            <div key={item.id} className="flex items-center gap-3 text-sm">
              <img src={item.image} alt={item.name} className="w-10 h-10 rounded-lg object-cover" />
              <span className="flex-grow text-gray-800 dark:text-gray-100 line-clamp-1">
                {item.name} × {item.quantity}
              </span>
              <span className="font-semibold text-gray-800 dark:text-gray-100">
                ${(item.price * item.quantity).toFixed(2)}
              </span>
            </div>
          ))}
        </div>

        <div className="flex justify-between items-center">
          <span className="font-bold text-gray-800 dark:text-gray-100">Total Paid</span>
          <span className="font-bold text-2xl text-blue-600 dark:text-blue-400">
            ${order.total.toFixed(2)}
          </span>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 justify-center mt-8">
        <Link
          to={`/orders/${order.id}`}
          className="bg-blue-600 text-white font-bold px-6 py-3 rounded-xl hover:bg-blue-700 transition"
        >
          View Order Details
        </Link>
        <Link
          to="/products"
          className="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-100 font-bold px-6 py-3 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
};

export default OrderSuccess;