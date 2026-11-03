import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useOrders } from '../context/OrderContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import Icon from '../components/Icon';

const Profile = () => {
  const { user, logout } = useAuth();
  const { orders } = useOrders();
  const { wishlistIds } = useWishlist();
  const { addToast } = useToast();
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="w-full max-w-md mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-4">
          Please sign in
        </h1>
        <Link
          to="/login"
          className="inline-block bg-blue-600 text-white font-bold px-6 py-3 rounded-xl hover:bg-blue-700 transition"
        >
          Sign In
        </Link>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    addToast('Logged out', 'info');
    navigate('/');
  };

  const stats = [
    { label: 'Orders', value: orders.length, icon: 'inventory_2', to: '/orders' },
    { label: 'Wishlist', value: wishlistIds.length, icon: 'favorite', to: '/wishlist' },
  ];

  const quickActions = [
    { label: 'My Orders', icon: 'inventory_2', to: '/orders' },
    { label: 'Wishlist', icon: 'favorite', to: '/wishlist' },
    { label: 'Cart', icon: 'shopping_cart', to: '/cart' },
    { label: 'Compare', icon: 'compare_arrows', to: '/compare' },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8">
      <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 p-8 mb-6">
        <div className="flex items-center gap-6 flex-wrap">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-3xl font-bold shadow-lg">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div className="flex-grow">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100">
              {user.name}
            </h1>
            <p className="text-gray-500 dark:text-gray-400 flex items-center gap-1.5">
              <Icon name="mail" size={16} />
              {user.email}
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 font-semibold px-5 py-2.5 rounded-xl hover:bg-red-100 dark:hover:bg-red-900/40 transition"
          >
            <Icon name="logout" size={18} />
            Logout
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        {stats.map((s) => (
          <Link
            key={s.label}
            to={s.to}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 hover:shadow-md transition"
          >
            <Icon
              name={s.icon}
              size={36}
              filled
              className="mb-2 text-blue-600 dark:text-blue-400"
            />
            <p className="text-gray-500 dark:text-gray-400 text-sm">{s.label}</p>
            <p className="text-3xl font-bold text-gray-800 dark:text-gray-100 mt-1">
              {s.value}
            </p>
          </Link>
        ))}
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
        <h2 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-4">
          Quick Actions
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {quickActions.map((a) => (
            <Link
              key={a.label}
              to={a.to}
              className="text-center py-4 rounded-xl bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition"
            >
              <Icon
                name={a.icon}
                size={28}
                filled
                className="mb-1 mx-auto text-blue-600 dark:text-blue-400"
              />
              <p className="text-xs font-medium text-gray-700 dark:text-gray-200">
                {a.label}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Profile;