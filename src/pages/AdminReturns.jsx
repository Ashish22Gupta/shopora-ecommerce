import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useOrders } from '../context/OrderContext';
import { useToast } from '../context/ToastContext';
import Icon from '../components/Icon';

const STATUS_FLOW = {
  'Pending Review': ['Approved', 'Rejected'],
  Approved: ['Received', 'Rejected'],
  Received: ['Completed'],
  Completed: [],
  Rejected: [],
  Cancelled: [],
};

const STATUS_STYLE = {
  'Pending Review': 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  Approved: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  Received: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400',
  Completed: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  Rejected: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  Cancelled: 'bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-400',
};

const AdminReturns = () => {
  const { returnRequests, updateReturnRequestStatus, orders } = useOrders();
  const { addToast } = useToast();
  const [filter, setFilter] = useState('All');

  const filtered = filter === 'All'
    ? returnRequests
    : returnRequests.filter((r) => r.status === filter);

  const statuses = ['All', 'Pending Review', 'Approved', 'Received', 'Completed', 'Rejected', 'Cancelled'];

  const handleAdvance = (request, nextStatus) => {
    if (nextStatus === 'Rejected') {
      setRejectTarget(request);
      setRejectReason('');
      return;
    }
    if (!window.confirm(`Mark this request as "${nextStatus}"?`)) return;
    updateReturnRequestStatus(request.id, nextStatus);
    addToast(`Request marked as ${nextStatus}`, 'success');
  };

  const submitRejection = () => {
    if (!rejectReason.trim()) {
      addToast('Please provide a reason for rejection', 'error');
      return;
    }
    updateReturnRequestStatus(rejectTarget.id, 'Rejected', rejectReason.trim());
    addToast('Request rejected', 'info');
    setRejectTarget(null);
    setRejectReason('');
  };

  const [rejectTarget, setRejectTarget] = useState(null);
  const [rejectReason, setRejectReason] = useState('');

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-2">
          Return Requests
        </h1>
        <p className="text-gray-500 dark:text-gray-400">
          Review, approve, and complete customer return/replacement requests.
        </p>
      </div>

      <div className="flex gap-2 overflow-x-auto mb-6 pb-1">
        {statuses.map((s) => {
          const count = s === 'All' ? returnRequests.length : returnRequests.filter((r) => r.status === s).length;
          return (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition ${
                filter === s
                  ? 'bg-blue-600 text-white'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-600 hover:border-blue-400'
              }`}
            >
              {s} <span className="ml-1 text-xs opacity-70">({count})</span>
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-12 text-center border border-gray-100 dark:border-gray-700">
          <Icon name="inventory_2" size={64} className="mx-auto mb-4 text-gray-300 dark:text-gray-600" />
          <h3 className="text-xl font-bold text-gray-500 dark:text-gray-400 mb-2">No requests</h3>
          <p className="text-gray-400 dark:text-gray-500">Nothing to show here yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((req) => {
            const order = orders.find((o) => o.id === req.orderId);
            const nextStates = STATUS_FLOW[req.status] || [];
            return (
              <div
                key={req.id}
                className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                  <div>
                    <p className="font-mono text-xs text-gray-500 dark:text-gray-400">{req.id}</p>
                    <Link
                      to={`/orders/${req.orderId}`}
                      className="font-mono text-sm font-bold text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      {req.orderId}
                    </Link>
                  </div>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${STATUS_STYLE[req.status]}`}>
                    {req.status}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm mb-4">
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Type</p>
                    <p className="font-semibold text-gray-800 dark:text-gray-100 capitalize">{req.type}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Reason</p>
                    <p className="font-semibold text-gray-800 dark:text-gray-100">{req.reason}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Requested</p>
                    <p className="font-semibold text-gray-800 dark:text-gray-100">
                      {new Date(req.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                {order && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {order.items
                      .filter((it) => req.itemIds.includes(String(it.id)))
                      .map((it) => (
                        <div
                          key={it.id}
                          className="flex items-center gap-2 bg-gray-50 dark:bg-gray-700 rounded-lg px-2 py-1"
                        >
                          <img src={it.image} alt={it.name} className="w-8 h-8 rounded object-cover" />
                          <span className="text-xs font-medium text-gray-700 dark:text-gray-200 line-clamp-1 max-w-[150px]">
                            {it.name}
                          </span>
                        </div>
                      ))}
                  </div>
                )}

                {req.details && (
                  <p className="text-xs text-gray-500 dark:text-gray-400 italic mb-4">
                    "{req.details}"
                  </p>
                )}

                {nextStates.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-3 border-t border-gray-100 dark:border-gray-700">
                    <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 self-center">
                      Actions:
                    </p>
                    {nextStates.map((next) => (
                      <button
                        key={next}
                        onClick={() => handleAdvance(req, next)}
                        className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition ${
                          next === 'Rejected'
                            ? 'bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/40'
                            : 'bg-blue-50 text-blue-600 hover:bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400 dark:hover:bg-blue-900/40'
                        }`}
                      >
                        Mark as {next}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {rejectTarget && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[90] flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setRejectTarget(null);
          }}
        >
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-md p-6">
            <div className="flex items-center gap-2 mb-4">
              <Icon name="error" size={24} className="text-red-600 dark:text-red-400" filled />
              <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100">
                Reject this request?
              </h3>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
              The customer will see this reason on their order page. Please be clear and polite.
            </p>
            <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">
              Reason for rejection <span className="text-red-500">*</span>
            </label>
            <textarea
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              rows="3"
              placeholder="e.g. Item was not in original condition / Return window has expired / Item is non-returnable"
              className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl outline-none focus:ring-2 focus:ring-red-500 resize-none text-gray-800 dark:text-gray-100 mb-4"
            />
            <div className="flex gap-3">
              <button
                onClick={() => setRejectTarget(null)}
                className="flex-1 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-100 font-bold py-2.5 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition"
              >
                Cancel
              </button>
              <button
                onClick={submitRejection}
                disabled={!rejectReason.trim()}
                className="flex-1 bg-red-600 text-white font-bold py-2.5 rounded-xl hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                Reject Request
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminReturns;