/*import Icon from './Icon';

const STAGES = ['Confirmed', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered'];
const getCurrentStageIndex = (order) => {
  const created = new Date(order.createdAt).getTime();
  const hoursSince = (Date.now() - created) / (1000 * 60 * 60);
  if (hoursSince < 0.01) return 0;
  if (hoursSince < 0.1) return 1;
  if (hoursSince < 0.5) return 2;
  if (hoursSince < 1) return 3;
  return 4;
};

const OrderTimeline = ({ order }) => {
  const currentIdx = getCurrentStageIndex(order);

  return (
    <div className="flex items-start justify-between gap-1">
      {STAGES.map((stage, i) => {
        const done = i <= currentIdx;
        const active = i === currentIdx;
        return (
          <div key={stage} className="flex flex-col items-center flex-1 relative">
            {i < STAGES.length - 1 && (
              <div
                className={`absolute top-4 left-1/2 w-full h-0.5 ${
                  i < currentIdx ? 'bg-green-500' : 'bg-gray-200 dark:bg-gray-700'
                }`}
              />
            )}

            <div className="relative flex items-center justify-center z-10">
              {active && done && (
                <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping"></span>
              )}
              
              <div
                className={`relative w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition ${
                  done
                    ? 'bg-green-500 text-white ring-4 ring-green-200 dark:ring-green-900/40'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
                }`}
              >
                {done ? <Icon name="check" size={16} /> : i + 1}
              </div>
            </div>

            <span
              className={`mt-2 text-[10px] md:text-xs text-center font-medium ${
                done
                  ? 'text-gray-800 dark:text-gray-100'
                  : 'text-gray-400 dark:text-gray-500'
              }`}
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
*/



import Icon from './Icon';

const STAGES = ['Confirmed', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered'];
const getCurrentStageIndex = (order) => {
  const created = new Date(order.createdAt).getTime();
  const hoursSince = (Date.now() - created) / (1000 * 60 * 60);
  if (hoursSince < 0.01) return 0;
  if (hoursSince < 0.1) return 1;
  if (hoursSince < 0.5) return 2;
  if (hoursSince < 1) return 3;
  return 4;
};

const OrderTimeline = ({ order }) => {
  const currentIdx = getCurrentStageIndex(order);

  return (
    <div className="flex items-start justify-between gap-1">
      {STAGES.map((stage, i) => {
        const done = i <= currentIdx;
        const active = i === currentIdx;
        return (
          <div key={stage} className="flex flex-col items-center flex-1 relative">
            {i < STAGES.length - 1 && (
              <div
                className={`absolute top-4 left-1/2 w-full h-0.5 ${i < currentIdx ? 'bg-green-500' : 'bg-gray-200 dark:bg-gray-700'
                  }`}
              />
            )}

            <div className="relative flex items-center justify-center z-10">
              {active && done && (
                <span 
                  className="absolute inline-flex h-full w-full rounded-full bg-green-500 ring-4 ring-green-400/60 animate-[custom-pulse_2s_ease-in-out_infinite]" 
                />
              )}
              
              <div
                className={`relative w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition ${
                  done
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
                }`}
              >
                {done ? <Icon name="check" size={16} /> : i + 1}
              </div>
            </div>

            <span
              className={`mt-2 text-[10px] md:text-xs text-center font-medium ${done
                  ? 'text-gray-800 dark:text-gray-100'
                  : 'text-gray-400 dark:text-gray-500'
                }`}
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
