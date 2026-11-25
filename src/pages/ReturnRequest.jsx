import { useState } from 'react';
import { Link, useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { useOrders } from '../context/OrderContext';
import { useToast } from '../context/ToastContext';
import Icon from '../components/Icon';

const REASONS = {
  return: [
    'Does not fit',
    'Wrong item received',
    'Item is damaged / defective',
    'Not as described',
    'Changed my mind',
    'Arrived late',
    'Other',
  ],
  replacement: [
    'Item arrived damaged',
    'Item is defective',
    'Wrong color / size received',
    'Missing parts',
    'Wrong item received',
    'Other',
  ],
};

const ReturnRequest = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { getOrder, createReturnRequest, getReturnRequestForOrder, RETURN_WINDOW_DAYS } = useOrders();
  const { addToast } = useToast();

  const order = getOrder(id);
  const preselectedItemId = searchParams.get('itemId');
  const existingRequest = getReturnRequestForOrder(id);
  const hasActiveRequest = existingRequest && existingRequest.status !== 'Rejected';

  const [now] = useState(() => Date.now());

  const initialItems = preselectedItemId
    ? [preselectedItemId]
    : order?.items.length === 1
    ? [String(order.items[0].id)]
    : [];

  const [type, setType] = useState('return');
  const [selectedItems, setSelectedItems] = useState(initialItems);
  const [reason, setReason] = useState('');
  const [details, setDetails] = useState('');
  const [refundMethod, setRefundMethod] = useState('original');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!order) {
    return (
      <div className="w-full max-w-xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-100">Order not found</h1>
        <Link to="/orders" className="text-blue-600 hover:underline">View all orders →</Link>
      </div>
    );
  }

  if (order.status === 'Cancelled') {
    return (
      <div className="w-full max-w-xl mx-auto px-4 py-20 text-center">
        <Icon name="info" size={64} className="mx-auto mb-4 text-red-500" />
        <h1 className="text-2xl font-bold mb-3 text-gray-800 dark:text-gray-100">Order was cancelled</h1>
        <Link to={`/orders/${order.id}`} className="inline-block bg-blue-600 text-white font-bold px-6 py-3 rounded-xl hover:bg-blue-700 transition">
          Back to Order
        </Link>
      </div>
    );
  }

  const isDelivered = order.status === 'Delivered' && order.deliveredAt;
  if (!isDelivered) {
    return (
      <div className="w-full max-w-xl mx-auto px-4 py-20 text-center">
        <Icon name="local_shipping" size={64} className="mx-auto mb-4 text-blue-500" />
        <h1 className="text-2xl font-bold mb-3 text-gray-800 dark:text-gray-100">Product Not Delivered Yet</h1>
        <p className="text-gray-500 dark:text-gray-400 mb-6">
          You can request a return or replacement only after the product has been delivered.
        </p>
        <Link to={`/orders/${order.id}`} className="inline-block bg-blue-600 text-white font-bold px-6 py-3 rounded-xl hover:bg-blue-700 transition">
          Back to Order
        </Link>
      </div>
    );
  }

  const deliveredAt = new Date(order.deliveredAt).getTime();
  const daysSinceDelivery = (now - deliveredAt) / (1000 * 60 * 60 * 24);
  const isWithinReturnWindow = daysSinceDelivery <= RETURN_WINDOW_DAYS;
  if (!isWithinReturnWindow) {
    return (
      <div className="w-full max-w-xl mx-auto px-4 py-20 text-center">
        <Icon name="event_busy" size={64} className="mx-auto mb-4 text-red-500" />
        <h1 className="text-2xl font-bold mb-3 text-gray-800 dark:text-gray-100">Return Window Expired</h1>
        <p className="text-gray-500 dark:text-gray-400 mb-6">
          The {RETURN_WINDOW_DAYS}-day return window has passed. Please contact support if you have a special case.
        </p>
        <div className="flex gap-3 justify-center">
          <Link to={`/orders/${order.id}`} className="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-100 font-bold px-6 py-3 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition">
            Back to Order
          </Link>
          <Link to="/contact" className="bg-blue-600 text-white font-bold px-6 py-3 rounded-xl hover:bg-blue-700 transition">
            Contact Support
          </Link>
        </div>
      </div>
    );
  }

  if (hasActiveRequest) {
    return (
      <div className="w-full max-w-xl mx-auto px-4 py-20 text-center">
        <Icon name="info" size={64} className="mx-auto mb-4 text-blue-500" />
        <h1 className="text-2xl font-bold mb-3 text-gray-800 dark:text-gray-100">
          A request already exists
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mb-6">
          You have a <strong>{existingRequest.status.toLowerCase()}</strong>{' '}
          {existingRequest.type} request for this order.
        </p>
        <Link
          to={`/orders/${order.id}`}
          className="inline-block bg-blue-600 text-white font-bold px-6 py-3 rounded-xl hover:bg-blue-700 transition"
        >
          Back to Order
        </Link>
      </div>
    );
  }

  const toggleItem = (itemId) => {
    if (order.items.length === 1) return;
    setSelectedItems((prev) =>
      prev.includes(itemId)
        ? prev.filter((i) => i !== itemId)
        : [...prev, itemId]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedItems.length === 0) {
      addToast('Please select at least one item', 'error');
      return;
    }
    if (!reason) {
      addToast('Please choose a reason', 'error');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      createReturnRequest({
        orderId: order.id,
        itemIds: selectedItems,
        type,
        reason,
        details,
        refundMethod: type === 'return' ? refundMethod : null,
      });
      addToast(
        type === 'replacement'
          ? 'Replacement request submitted!'
          : 'Return request submitted!',
        'success'
      );
      navigate(`/orders/${order.id}`);
      setIsSubmitting(false);
    }, 600);
  };

  const isFormActive = selectedItems.length > 0;

  return (
    <div className="w-full max-w-3xl mx-auto px-4 py-8">
      <Link to={`/orders/${order.id}`} className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-blue-600 mb-6 transition">
        <Icon name="arrow_back" size={16} /> Back to order
      </Link>

      <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-2">Return or Replace</h1>
      <p className="text-gray-500 dark:text-gray-400 mb-8 text-sm">
        Order <span className="font-mono bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded">{order.id}</span>
        <span className="ml-3 text-xs text-orange-600 dark:text-orange-400 font-semibold">
          {Math.max(0, Math.ceil(RETURN_WINDOW_DAYS - daysSinceDelivery))} days left
        </span>
      </p>

      {existingRequest && existingRequest.status === 'Rejected' && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-900/40 rounded-xl p-4 mb-6">
          <div className="flex items-center gap-2 mb-2">
            <Icon name="error" size={18} className="text-red-600 dark:text-red-400" filled />
            <p className="font-bold text-red-800 dark:text-red-300 text-sm">
              Your previous request was rejected
            </p>
          </div>
          {existingRequest.rejectionReason && (
            <p className="text-sm text-red-700 dark:text-red-400">
              Reason: <strong>{existingRequest.rejectionReason}</strong>
            </p>
          )}
          <p className="text-xs text-red-600 dark:text-red-400 mt-2">
            You can submit a new request that addresses the issue above.
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-bold text-gray-800 dark:text-gray-100 mb-2">
            What would you like to do?
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { id: 'return', title: 'Return & Refund', desc: 'Send the item back and get your money refunded.', icon: 'payments' },
              { id: 'replacement', title: 'Get a Replacement', desc: 'We send you a new version of the same item.', icon: 'autorenew' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => { setType(opt.id); setReason(''); }}
                className={`text-left p-4 rounded-xl border-2 transition ${
                  type === opt.id
                    ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20'
                    : 'border-gray-200 dark:border-gray-600 hover:border-blue-300'
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <Icon name={opt.icon} size={20} className={type === opt.id ? 'text-blue-600' : 'text-gray-500'} />
                  <span className="font-bold text-gray-800 dark:text-gray-100">{opt.title}</span>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400">{opt.desc}</p>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-800 dark:text-gray-100 mb-2">
            Which items? <span className="text-red-500">*</span>
          </label>
          <div className="space-y-2">
            {order.items.map((item) => {
              const itemIdStr = String(item.id);
              const isSelected = selectedItems.includes(itemIdStr);
              const isSingleItem = order.items.length === 1;
              return (
                <label
                  key={item.id}
                  className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition ${
                    isSelected
                      ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20'
                      : 'border-gray-200 dark:border-gray-600 hover:border-blue-300'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => toggleItem(itemIdStr)}
                    disabled={isSingleItem}
                    className={`accent-blue-600 w-4 h-4 ${isSingleItem ? 'cursor-not-allowed' : ''}`}
                  />
                  <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover bg-gray-100 dark:bg-gray-700" />
                  <div className="flex-grow min-w-0">
                    <p className="font-semibold text-sm text-gray-800 dark:text-gray-100 line-clamp-1">{item.name}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Qty ordered: {item.quantity} · ${item.price}
                    </p>
                  </div>
                </label>
              );
            })}
          </div>
          {!isFormActive && (
            <p className="text-sm text-red-500 mt-2 flex items-center gap-1">
              <Icon name="warning" size={14} />
              Please select at least one item to continue.
            </p>
          )}
        </div>

        <div className={!isFormActive ? 'opacity-50 pointer-events-none' : ''}>
          <div className="mb-6">
            <label className="block text-sm font-bold text-gray-800 dark:text-gray-100 mb-2">
              Reason <span className="text-red-500">*</span>
            </label>
            <select
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 dark:text-gray-100"
            >
              <option value="">Choose a reason…</option>
              {REASONS[type].map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-bold text-gray-800 dark:text-gray-100 mb-2">
              More details <span className="text-gray-400 font-normal">(optional)</span>
            </label>
            <textarea
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              rows="3"
              placeholder="Tell us what went wrong…"
              className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 resize-none text-gray-800 dark:text-gray-100"
            />
          </div>

          {type === 'return' && (
            <div className="mb-6">
              <label className="block text-sm font-bold text-gray-800 dark:text-gray-100 mb-2">
                Refund to
              </label>
              <div className="space-y-2">
                {[
                  { id: 'original', label: 'Original payment method', desc: 'Refund in 3-5 business days (for Card or COD)' },
                  { id: 'store_credit', label: 'Store credit', desc: 'Instant credit + 5% bonus' },
                ].map((opt) => (
                  <label
                    key={opt.id}
                    className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition ${
                      refundMethod === opt.id
                        ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20'
                        : 'border-gray-200 dark:border-gray-600 hover:border-blue-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="refundMethod"
                      checked={refundMethod === opt.id}
                      onChange={() => setRefundMethod(opt.id)}
                      className="mt-0.5 accent-blue-600 w-4 h-4"
                    />
                    <div>
                      <p className="text-sm font-semibold text-gray-800 dark:text-gray-100">{opt.label}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{opt.desc}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting || !isFormActive}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl disabled:opacity-60 disabled:cursor-not-allowed transition shadow-md"
        >
          {isSubmitting
            ? 'Submitting…'
            : type === 'replacement'
            ? 'Request Replacement'
            : 'Request Return & Refund'}
        </button>
      </form>
    </div>
  );
};

export default ReturnRequest;