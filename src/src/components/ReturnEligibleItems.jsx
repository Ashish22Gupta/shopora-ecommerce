import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useOrders } from '../context/OrderContext';
import Icon from '../components/Icon';

const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;

const ReturnEligibleItems = () => {
  const { orders, getReturnRequestForOrder } = useOrders();

  const [now] = useState(() => Date.now());

  const eligible = useMemo(() => {
    return orders.flatMap((order) => {
      if (order.status === 'Cancelled') return [];
      if (now - new Date(order.createdAt).getTime() > THIRTY_DAYS_MS) return [];
      if (getReturnRequestForOrder(order.id)) return [];
      return order.items.map((item) => ({ order, item }));
    });
  }, [orders, getReturnRequestForOrder, now]);

  if (eligible.length === 0) return null;

  return (
    <div className="max-w-4xl mx-auto px-4 -mt-12 relative z-10">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Icon name="autorenew" size={22} className="text-blue-600 dark:text-blue-400" />
          <h2 className="text-lg font-bold text-gray-800 dark:text-gray-100">
            Items you can return
          </h2>
        </div>
        <div className="space-y-2">
          {eligible.slice(0, 5).map(({ order, item }) => (
            <div key={`${order.id}-${item.id}`} className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition">
              <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover" />
              <div className="flex-grow min-w-0">
                <p className="text-sm font-semibold text-gray-800 dark:text-gray-100 line-clamp-1">{item.name}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Order <span className="font-mono">{order.id}</span></p>
              </div>
              <Link
                to={`/orders/${order.id}/return?itemId=${item.id}`}
                className="shrink-0 bg-blue-600 text-white font-bold px-4 py-1.5 rounded-lg text-xs hover:bg-blue-700 transition"
              >
                Return / Replace
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ReturnEligibleItems;