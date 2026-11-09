import { Link } from 'react-router-dom';
import { useOrders } from '../context/OrderContext';
import Icon from '../components/Icon';

const Orders = () => {
  const { orders } = useOrders();

  if (orders.length === 0) {
    return (
      <div className="w-full max-w-2xl mx-auto px-4 py-20 text-center">
        <Icon name="inventory_2" size={72} className="mx-auto mb-6 text-gray-300 dark:text-gray-600" filled/>
        <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-3">
          No orders yet
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mb-8">
          Start shopping to see your orders here
        </p>
        <Link
          to="/products"
          className="inline-block bg-blue-600 text-white font-bold px-8 py-3 rounded-xl hover:bg-blue-700 transition"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-8">
        My Orders
      </h1>

      <div className="space-y-4">
        {orders.map((order) => (
          <Link
            key={order.id}
            to={`/orders/${order.id}`}
            className="block bg-white dark:bg-gray-800 rounded-2xl shadow-sm hover:shadow-md transition border border-gray-100 dark:border-gray-700 p-5"
          >
            <div className="flex flex-wrap justify-between items-start gap-3 mb-3 pb-3 border-b border-gray-100 dark:border-gray-700">
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">Order ID</p>
                <p className="font-mono font-bold text-gray-800 dark:text-gray-100 text-sm">{order.id}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-500 dark:text-gray-400">Placed</p>
                <p className="text-sm font-medium text-gray-800 dark:text-gray-100">
                  {new Date(order.createdAt).toLocaleDateString()}
                </p>
              </div>
              <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-bold px-3 py-1 rounded-full self-start">
                {order.status}
              </span>
            </div>

            <div className="flex items-center gap-3 mb-3">
              <div className="flex -space-x-3">
                {order.items.slice(0, 4).map((item) => (
                  <img
                    key={item.id}
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-white dark:border-gray-800"
                  />
                ))}
                {order.items.length > 4 && (
                  <div className="w-12 h-12 rounded-full bg-gray-200 dark:bg-gray-700 border-2 border-white dark:border-gray-800 flex items-center justify-center text-xs font-bold text-gray-600 dark:text-gray-300">
                    +{order.items.length - 4}
                  </div>
                )}
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {order.items.length} {order.items.length === 1 ? 'item' : 'items'}
              </p>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500 dark:text-gray-400">Total</span>
              <span className="font-bold text-lg text-blue-600 dark:text-blue-400">
                ${order.total.toFixed(2)}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Orders;