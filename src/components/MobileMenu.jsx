import { useEffect, useRef } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import Icon from './Icon';
import { useTheme } from '../context/ThemeContext';

const MobileMenu = ({ isOpen, onClose }) => {
  const drawerRef = useRef(null);
  const backdropRef = useRef(null);
  const hasMounted = useRef(false);
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { wishlistIds } = useWishlist();
  const { cartCount, setIsCartOpen } = useCart();
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    if (!drawerRef.current || !backdropRef.current) return;
    if (!hasMounted.current) {
      hasMounted.current = true;
      gsap.set(drawerRef.current, { xPercent: -100 });
      gsap.set(backdropRef.current, { opacity: 0, pointerEvents: 'none' });
      return;
    }

    const tl = gsap.timeline();
    if (isOpen) {
      gsap.set(backdropRef.current, { pointerEvents: 'all' });
      tl.to(backdropRef.current, { opacity: 1, duration: 0.25 }, 0);
      tl.to(drawerRef.current, { xPercent: 0, duration: 0.35, ease: 'power3.out' }, 0);
    } else {
      tl.to(
        backdropRef.current,
        {
          opacity: 0,
          duration: 0.25,
          onComplete: () => {
            if (backdropRef.current) gsap.set(backdropRef.current, { pointerEvents: 'none' });
          },
        },
        0
      );
      tl.to(drawerRef.current, { xPercent: -100, duration: 0.3, ease: 'power3.in' }, 0);
    }
    return () => tl.kill();
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.width = '100%';
    } else {
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
    }

    return () => {
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
    };
  }, [isOpen]);

  const handleNavigate = (path) => {
    onClose();
    navigate(path);
  };

  const handleLogout = () => {
    logout();
    onClose();
    navigate('/');
  };

  const linkClass =
    'flex items-center gap-3 px-5 py-3 rounded-xl text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 transition font-medium';

  const menuItems = [
    { label: 'Home', path: '/', icon: 'home' },
    { label: 'All Products', path: '/products', icon: 'shopping_cart' },
    { label: 'My Orders', path: '/orders', icon: 'inventory_2' },
    {
      label: 'Wishlist',
      path: '/wishlist',
      icon: 'favorite',
      badge: wishlistIds.length,
      badgeColor: 'bg-red-500',
    },
    { label: 'Compare', path: '/compare', icon: 'compare_arrows' },
    {
      label: 'Cart',
      icon: 'shopping_bag',
      onClick: () => {
        onClose();
        setIsCartOpen(true);
      },
      badge: cartCount,
      badgeColor: 'bg-red-500',
    },
  ];

  const categoryIcons = {
    Electronics: 'headphones',
    Accessories: 'backpack',
    Clothing: 'checkroom',
    'Home & Kitchen': 'chair',
  };

  return (
    <>
      <div
        ref={backdropRef}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[55] md:hidden"
        onClick={onClose}
      />

      <div
        ref={drawerRef}
        className="fixed top-0 left-0 h-full w-72 max-w-[85vw] bg-white dark:bg-gray-800 shadow-2xl z-[56] flex flex-col md:hidden"
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-2">
            <Icon name="shopping_bag" size={24} className="text-blue-600 dark:text-blue-400" filled/>
            <span className="text-lg font-bold text-blue-600 dark:text-blue-400">
              Shopora
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-300 leading-none"
            aria-label="Close menu"
          >
            <Icon name="close" size={24} />
          </button>
        </div>

        <div className="grow overflow-y-auto p-3 space-y-1">
          {user ? (
            <div className="flex items-center gap-3 px-4 py-3 mb-2 bg-gray-50 dark:bg-gray-700 rounded-xl">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-gray-800 dark:text-gray-100 truncate">
                  {user.name}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                  {user.email}
                </p>
              </div>
            </div>
          ) : (
            <NavLink
              to="/login"
              onClick={onClose}
              className="flex items-center gap-3 px-4 py-3 mb-2 bg-blue-50 dark:bg-blue-900/20 rounded-xl text-blue-600 dark:text-blue-400 font-semibold"
            >
              <Icon name="login" size={20} />
              Sign In / Register
            </NavLink>
          )}

          {menuItems.map((item) =>
            item.onClick ? (
              <button
                key={item.label}
                onClick={item.onClick}
                className={linkClass}
              >
                <Icon name={item.icon} size={20} filled/>
                <span>{item.label}</span>
                {item.badge > 0 && (
                  <span
                    className={`ml-auto ${item.badgeColor} text-white text-xs font-bold px-2 py-0.5 rounded-full`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            ) : (
              <button
                key={item.label}
                onClick={() => handleNavigate(item.path)}
                className={linkClass}
              >
                <Icon name={item.icon} size={20} filled/>
                <span>{item.label}</span>
                {item.badge > 0 && (
                  <span
                    className={`ml-auto ${item.badgeColor} text-white text-xs font-bold px-2 py-0.5 rounded-full`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            )
          )}

          {user && (
            <button
              onClick={() => handleNavigate('/profile')}
              className={linkClass}
            >
              <Icon name="person" size={20} filled/>
              <span>My Profile</span>
            </button>
          )}

          <div className="pt-3 mt-3 border-t border-gray-100 dark:border-gray-700">
            <button
              onClick={toggleTheme}
              className="w-full flex items-center justify-between gap-3 px-5 py-3 rounded-xl text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 transition font-medium"
            >
              <span className="flex items-center gap-3">
                <Icon name={isDark ? 'light_mode' : 'dark_mode'} size={20} filled/>
                <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
              </span>
              <span
                className={`relative w-10 h-5 rounded-full transition-colors ${
                  isDark ? 'bg-blue-600' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${
                    isDark ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </span>
            </button>
          </div>

          <div className="pt-3 mt-3 border-t border-gray-100 dark:border-gray-700">
            <p className="px-5 py-2 text-xs uppercase tracking-wider text-gray-400 font-bold">
              Shop by Category
            </p>
            {Object.keys(categoryIcons).map((cat) => (
              <button
                key={cat}
                onClick={() =>
                  handleNavigate(`/products?cat=${encodeURIComponent(cat)}`)
                }
                className={linkClass}
              >
                <Icon
                  name={categoryIcons[cat] || 'label'}
                  size={20}
                  className="text-gray-400 dark:text-gray-500"
                  filled
                />
                <span>{cat}</span>
              </button>
            ))}
          </div>
        </div>

        {user && (
          <div className="p-4 border-t border-gray-100 dark:border-gray-700">
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 font-semibold py-3 rounded-xl hover:bg-red-100 dark:hover:bg-red-900/40 transition"
            >
              <Icon name="logout" size={20} />
              Logout
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default MobileMenu;