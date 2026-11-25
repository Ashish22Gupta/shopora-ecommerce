import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useOrders } from '../context/OrderContext';
import { useToast } from '../context/ToastContext';
import OrderTimeline from '../components/OrderTimeline';
import Icon from '../components/Icon';

const OrderDetails = () => {
  const { id } = useParams();
  const {
    getOrder,
    cancelOrder,
    getReturnRequestForOrder,
    cancelReturnRequest,
    RETURN_WINDOW_DAYS,
  } = useOrders();
  const { addToast } = useToast();
  const order = getOrder(id);
  const returnRequest = getReturnRequestForOrder(id);

  const [now] = useState(() => Date.now());

  if (!order) {
    return (
      <div className="w-full max-w-2xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-4">
          Order not found
        </h1>
        <Link
          to="/orders"
          className="inline-flex items-center gap-1 text-blue-600 hover:underline"
        >
          View all orders
          <Icon name="arrow_forward" size={16} />
        </Link>
      </div>
    );
  }

  const isDelivered = order.status === 'Delivered' && order.deliveredAt;
  const deliveredDate = order.deliveredAt ? new Date(order.deliveredAt).getTime() : null;
  const daysSinceDelivery = deliveredDate ? (now - deliveredDate) / (1000 * 60 * 60 * 24) : 0;
  const isWithinReturnWindow = isDelivered && daysSinceDelivery <= RETURN_WINDOW_DAYS;
  const isReturnExpired = isDelivered && daysSinceDelivery > RETURN_WINDOW_DAYS;

  const canCancel = order.status !== 'Cancelled' && !isDelivered;

  const canReturn = isWithinReturnWindow && order.status !== 'Cancelled' && (!returnRequest || returnRequest.status === 'Rejected');

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-8">
      <Link
        to="/orders"
        className="inline-flex items-center gap-1 text-gray-500 hover:text-blue-600 mb-6 transition text-sm"
      >
        <Icon name="arrow_back" size={16} />
        Back to orders
      </Link>

      <div className="flex flex-wrap justify-between items-start gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100">
            Order Details
          </h1>
          <p className="font-mono text-sm text-gray-500 dark:text-gray-400 mt-1">
            {order.id}
          </p>
        </div>
        <span
          className={`text-sm font-bold px-4 py-2 rounded-full ${
            order.status === 'Cancelled'
              ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
              : order.status === 'Delivered'
              ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
              : 'bg-green-100 text-green-700 dark:text-green-400'
          }`}
        >
          {order.status}
        </span>
      </div>

      {returnRequest && (
        <div
          className={`rounded-xl p-4 mb-6 border ${
            returnRequest.status === 'Rejected'
              ? 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-900/40'
              : 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-900/40'
          }`}
        >
          <div className="flex items-center gap-2 mb-2">
            <Icon
              name={returnRequest.status === 'Rejected' ? 'error' : 'autorenew'}
              size={18}
              className={
                returnRequest.status === 'Rejected'
                  ? 'text-red-600 dark:text-red-400'
                  : 'text-blue-600 dark:text-blue-400'
              }
              filled={returnRequest.status === 'Rejected'}
            />
            <p
              className={`font-bold text-sm ${
                returnRequest.status === 'Rejected'
                  ? 'text-red-800 dark:text-red-300'
                  : 'text-blue-800 dark:text-blue-300'
              }`}
            >
              {returnRequest.status === 'Rejected'
                ? `${returnRequest.type === 'replacement' ? 'Replacement' : 'Return'} Request Rejected`
                : returnRequest.type === 'replacement'
                ? 'Replacement Requested'
                : 'Return Requested'}
            </p>
          </div>

          <p
            className={`text-xs mb-2 ${
              returnRequest.status === 'Rejected'
                ? 'text-red-700 dark:text-red-400'
                : 'text-blue-700 dark:text-blue-400'
            }`}
          >
            Status: <strong>{returnRequest.status}</strong> · Requested{' '}
            {new Date(returnRequest.createdAt).toLocaleDateString()}
          </p>

          {returnRequest.status === 'Rejected' && returnRequest.rejectionReason && (
            <div className="bg-white dark:bg-gray-800 rounded-lg p-3 mt-2 mb-2 border border-red-200 dark:border-red-900/40">
              <p className="text-xs font-bold text-red-700 dark:text-red-400 mb-1">
                Reason from admin:
              </p>
              <p className="text-sm text-gray-700 dark:text-gray-200">
                {returnRequest.rejectionReason}
              </p>
            </div>
          )}

          {returnRequest.status === 'Pending Review' && (
            <button
              onClick={() => {
                if (window.confirm('Cancel this return request?')) {
                  cancelReturnRequest(returnRequest.id);
                  addToast('Return request cancelled', 'info');
                }
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-600 dark:text-red-400 bg-white dark:bg-gray-800 border border-red-200 dark:border-red-900/50 px-3 py-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/30 hover:border-red-300 dark:hover:border-red-800 transition shadow-sm hover:shadow"
            >
              <Icon name="close" size={14} />
              Cancel request
            </button>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
            <h2 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-6">
              Order Status
            </h2>
            <OrderTimeline order={order} />
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
            <h2 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-4">
              Items ({order.items.length})
            </h2>
            <div className="space-y-4">
              {order.items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 items-start flex-col sm:flex-row sm:items-center py-4 border-b border-gray-100 dark:border-gray-700 last:border-0 last:pb-0"
                >
                  <Link to={`/products/${item.id}`} className="shrink-0 self-start">
                    <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover" />
                  </Link>

                  <div className="flex-grow min-w-0 w-full sm:w-auto">
                    <Link
                      to={`/products/${item.id}`}
                      className="font-semibold text-gray-800 dark:text-gray-100 hover:text-blue-600 line-clamp-1"
                    >
                      {item.name}
                    </Link>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Qty: {item.quantity} × ${item.price}
                    </p>
                  </div>

                  <div className="flex items-center justify-between w-full sm:w-auto sm:justify-end gap-4 shrink-0">
                    <span className="font-bold text-gray-800 dark:text-gray-100">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>

                    {canReturn && (
                      <Link
                        to={`/orders/${order.id}/return?itemId=${item.id}`}
                        className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:text-green-600 flex items-center gap-1 whitespace-nowrap"
                      >
                        <Icon name="autorenew" size={14} />
                        Return / Replace
                      </Link>
                    )}

                    {isReturnExpired && (
                      <span className="text-[10px] text-gray-400">Return window expired</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
            <h2 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-4">
              Shipping Address
            </h2>
            <div className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
              <p className="font-semibold text-gray-800 dark:text-gray-100">
                {order.address.fullName}
              </p>
              <p>{order.address.line1}</p>
              <p>{order.address.city}, {order.address.state} {order.address.zip}</p>
              <p>{order.address.country}</p>
              <p className="mt-3 flex items-center gap-1.5">
                <Icon name="mail" size={14} filled />
                {order.address.email}
              </p>
              <p className="flex items-center gap-1.5">
                <Icon name="call" size={14} filled />
                {order.address.phone}
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1 space-y-6">
          {canCancel && (
            <button
              onClick={() => {
                if (window.confirm('Cancel this order?')) {
                  cancelOrder(order.id);
                  addToast('Order cancelled', 'info');
                }
              }}
              className="w-full bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 font-bold py-2.5 rounded-xl hover:bg-red-100 dark:hover:bg-red-900/40 transition"
            >
              Cancel Order
            </button>
          )}

          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
            <h2 className="text-sm font-bold text-gray-800 dark:text-gray-100 uppercase tracking-wide mb-3">
              Timeline
            </h2>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-gray-500 dark:text-gray-400">Ordered</p>
                <p className="font-medium text-gray-800 dark:text-gray-100">
                  {new Date(order.createdAt).toLocaleString()}
                </p>
              </div>
              {order.deliveredAt && (
                <div>
                  <p className="text-gray-500 dark:text-gray-400">Delivered</p>
                  <p className="font-medium text-gray-800 dark:text-gray-100">
                    {new Date(order.deliveredAt).toLocaleString()}
                  </p>
                </div>
              )}
              <div>
                <p className="text-gray-500 dark:text-gray-400">Estimated delivery</p>
                <p className="font-medium text-gray-800 dark:text-gray-100">
                  {new Date(order.estimatedDelivery).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
            <h2 className="text-sm font-bold text-gray-800 dark:text-gray-100 uppercase tracking-wide mb-3">
              Payment
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-300 flex items-center gap-1.5">
              {order.payment.method === 'cod' ? (
                <>
                  <Icon name="payments" size={16} />
                  Cash on Delivery
                </>
              ) : (
                <>
                  <Icon name="credit_card" size={16} filled />
                  Card ending {order.payment.last4}
                </>
              )}
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
            <h2 className="text-sm font-bold text-gray-800 dark:text-gray-100 uppercase tracking-wide mb-3">
              Summary
            </h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Subtotal</span>
                <span>${order.subtotal.toFixed(2)}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-green-600 dark:text-green-400">
                  <span>Discount {order.coupon && `(${order.coupon})`}</span>
                  <span>−${order.discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Shipping</span>
                <span>{order.shipping === 0 ? 'FREE' : `$${order.shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Tax</span>
                <span>${order.tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center border-t border-gray-100 dark:border-gray-700 pt-3 mt-3">
                <span className="font-bold text-gray-800 dark:text-gray-100">Total</span>
                <span className="font-bold text-xl text-blue-600 dark:text-blue-400">
                  ${order.total.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;