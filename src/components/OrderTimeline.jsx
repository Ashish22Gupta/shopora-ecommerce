import { useEffect } from 'react';
import { useOrders } from '../context/OrderContext';
import Icon from './Icon';

const STAGES = ['Confirmed', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered'];

const getCurrentStageIndex = (order) => {
  if (order.status === 'Cancelled') return 0;

  const created = new Date(order.createdAt).getTime();
  const hoursSince = (Date.now() - created) / (1000 * 60 * 60);
  if (hoursSince < 0.01) return 0;
  if (hoursSince < 0.1) return 1;
  if (hoursSince < 0.5) return 2;
  if (hoursSince < 1) return 3;
  return 4;
};

const OrderTimeline = ({ order }) => {
  const { markOrderDelivered } = useOrders();
  const currentIdx = getCurrentStageIndex(order);
  const isCancelled = order.status === 'Cancelled';

  useEffect(() => {
    if (
      !isCancelled &&
      currentIdx === 4 &&
      order.status !== 'Delivered'
    ) {
      markOrderDelivered(order.id);
    }
  }, [currentIdx, order.status, order.id, markOrderDelivered, isCancelled]);

  return (
    <div className="flex items-start justify-between gap-1">
      {STAGES.map((stage, i) => {
        const done = isCancelled ? i === 0 : i <= currentIdx;
        const active = !isCancelled && i === currentIdx;

        return (
          <div key={stage} className="flex flex-col items-center flex-1 relative">
            {i < STAGES.length - 1 && (
              <div
                className={`absolute top-4 left-1/2 w-full h-0.5 ${
                  !isCancelled && i < currentIdx
                    ? 'bg-green-500'
                    : isCancelled && i === 0
                    ? 'bg-red-300 dark:bg-red-900/50'
                    : 'bg-gray-200 dark:bg-gray-700'
                }`}
              />
            )}

            <div className="relative flex items-center justify-center z-10">
              {active && done && (
                <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping" />
              )}

              <div
                className={`relative w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition ${
                  done
                    ? isCancelled && i === 0
                      ? 'bg-red-500 text-white ring-4 ring-red-200 dark:ring-red-900/40'
                      : 'bg-green-500 text-white ring-4 ring-green-200 dark:ring-green-900/40'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
                }`}
              >
                {done ? (
                  isCancelled && i === 0 ? (
                    <Icon name="close" size={16} filled />
                  ) : (
                    <Icon name="check" size={16} filled />
                  )
                ) : (
                  i + 1
                )}
              </div>
            </div>

            <span
              className={`mt-2 text-[10px] md:text-xs text-center font-medium ${
                done
                  ? isCancelled && i === 0
                    ? 'text-red-600 dark:text-red-400 font-bold'
                    : 'text-gray-800 dark:text-gray-100'
                  : 'text-gray-400 dark:text-gray-500'
              } ${isCancelled && i > 0 ? 'line-through opacity-60' : ''}`}
            >
              {stage}
            </span>
          </div>
        );
      })}
    </div>
  );
};

export default OrderTimeline;
