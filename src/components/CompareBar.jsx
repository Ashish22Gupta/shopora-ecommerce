import { Link } from 'react-router-dom';
import { useCompare } from '../context/CompareContext';
import { useProducts } from '../context/ProductContext';
import Icon from './Icon';

const CompareBar = () => {
  const { compareIds, removeCompare } = useCompare();
  const { products } = useProducts();

  if (compareIds.length === 0) return null;

  const items = compareIds
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);

  const visibleMobile = items.slice(0, 2);
  const visibleDesktop = items.slice(0, 3);
  const remainingMobile = items.length - visibleMobile.length;
  const remainingDesktop = items.length - visibleDesktop.length;

  const RemainingBadge = ({ count }) =>
    count > 0 ? (
      <div
        className="w-12 h-12 rounded-full bg-gray-100 dark:bg-gray-700 border-2 border-white dark:border-gray-800 flex items-center justify-center text-xs font-bold text-gray-600 dark:text-gray-300"
        title={`+${count} more in compare`}
      >
        +{count}
      </div>
    ) : null;

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-white dark:bg-gray-800 shadow-2xl rounded-2xl border border-gray-100 dark:border-gray-700 px-4 py-3 flex items-center gap-3 z-40 max-w-2xl">
      <div className="flex -space-x-3 sm:hidden">
        {visibleMobile.map((p) => (
          <div key={p.id} className="relative">
            <img
              src={p.image}
              alt={p.name}
              className="w-12 h-12 min-w-12 rounded-full object-cover border-2 border-white dark:border-gray-800"
            />
            <button
              onClick={() => removeCompare(p.id)}
              className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
              aria-label={`Remove ${p.name} from compare`}
            >
              <Icon name="close" size={14} />
            </button>
          </div>
        ))}
        <RemainingBadge count={remainingMobile} />
      </div>

      <div className="hidden sm:flex -space-x-3">
        {visibleDesktop.map((p) => (
          <div key={p.id} className="relative">
            <img
              src={p.image}
              alt={p.name}
              className="w-12 h-12 rounded-full object-cover border-2 border-white dark:border-gray-800"
            />
            <button
              onClick={() => removeCompare(p.id)}
              className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
              aria-label={`Remove ${p.name} from compare`}
            >
              <Icon name="close" size={14} />
            </button>
          </div>
        ))}
        <RemainingBadge count={remainingDesktop} />
      </div>

      <Link
        to="/compare"
        className="bg-blue-600 text-white font-bold px-5 py-2 rounded-xl hover:bg-blue-700 transition text-sm whitespace-nowrap"
      >
        Compare ({items.length}) →
      </Link>
    </div>
  );
};

export default CompareBar;