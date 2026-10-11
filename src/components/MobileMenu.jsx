// import { useEffect, useRef } from 'react';
// import { NavLink, useNavigate } from 'react-router-dom';
// import gsap from 'gsap';
// import { useAuth } from '../context/AuthContext';
// import { useWishlist } from '../context/WishlistContext';
// import { useCart } from '../context/CartContext';

// const MobileMenu = ({ isOpen, onClose }) => {
//   const drawerRef = useRef(null);
//   const backdropRef = useRef(null);
//   const hasMounted = useRef(false);
//   const navigate = useNavigate();
//   const { user, logout } = useAuth();
//   const { wishlistIds } = useWishlist();
//   const { cartCount, setIsCartOpen } = useCart();

//   useEffect(() => {
//     if (!drawerRef.current || !backdropRef.current) return;
//     if (!hasMounted.current) {
//       hasMounted.current = true;
//       gsap.set(drawerRef.current, { xPercent: -100 });
//       gsap.set(backdropRef.current, { opacity: 0, pointerEvents: 'none' });
//       return;
//     }

//     const tl = gsap.timeline();
//     if (isOpen) {
//       gsap.set(backdropRef.current, { pointerEvents: 'all' });
//       tl.to(backdropRef.current, { opacity: 1, duration: 0.25 }, 0);
//       tl.to(drawerRef.current, { xPercent: 0, duration: 0.35, ease: 'power3.out' }, 0);
//     } else {
//       tl.to(
//         backdropRef.current,
//         {
//           opacity: 0,
//           duration: 0.25,
//           onComplete: () => {
//             if (backdropRef.current) gsap.set(backdropRef.current, { pointerEvents: 'none' });
//           },
//         },
//         0
//       );
//       tl.to(drawerRef.current, { xPercent: -100, duration: 0.3, ease: 'power3.in' }, 0);
//     }
//     return () => tl.kill();
//   }, [isOpen]);

//   const handleNavigate = (path) => {
//     onClose();
//     navigate(path);
//   };

//   const handleLogout = () => {
//     logout();
//     onClose();
//     navigate('/');
//   };

//   const linkClass =
//     'flex items-center gap-3 px-5 py-3 rounded-xl text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 transition font-medium';

//   return (
//     <>
//       <div
//         ref={backdropRef}
//         className="fixed inset-0 bg-black/50 backdrop-blur-sm z-55 md:hidden"
//         onClick={onClose}
//       />

//       <div
//         ref={drawerRef}
//         className="fixed top-0 left-0 h-full w-72 max-w-[85vw] bg-white dark:bg-gray-800 shadow-2xl z-56 flex flex-col md:hidden"
//       >
//         <div className="flex items-center justify-between p-4 border-b border-gray-100 dark:border-gray-700">
//           <div className="flex items-center gap-2">
//             <span className="text-2xl">🛍️</span>
//             <span className="text-lg font-bold text-blue-600 dark:text-blue-400">
//               Shopora
//             </span>
//           </div>
//           <button
//             onClick={onClose}
//             className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-300 text-2xl leading-none"
//             aria-label="Close menu"
//           >
//             &times;
//           </button>
//         </div>

//         <div className="grow overflow-y-auto p-3 space-y-1">
//           {user ? (
//             <div className="flex items-center gap-3 px-4 py-3 mb-2 bg-gray-50 dark:bg-gray-700 rounded-xl">
//               <div className="w-10 h-10 rounded-full bg-linear-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold">
//                 {user.name.charAt(0).toUpperCase()}
//               </div>
//               <div className="min-w-0">
//                 <p className="font-semibold text-gray-800 dark:text-gray-100 truncate">
//                   {user.name}
//                 </p>
//                 <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
//                   {user.email}
//                 </p>
//               </div>
//             </div>
//           ) : (
//             <NavLink
//               to="/login"
//               onClick={onClose}
//               className="flex items-center gap-3 px-4 py-3 mb-2 bg-blue-50 dark:bg-blue-900/20 rounded-xl text-blue-600 dark:text-blue-400 font-semibold"
//             >
//               <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
//               </svg>
//               Sign In / Register
//             </NavLink>
//           )}

//           <button onClick={() => handleNavigate('/')} className={linkClass}>
//             🏠 <span>Home</span>
//           </button>
//           <button onClick={() => handleNavigate('/products')} className={linkClass}>
//             🛒 <span>All Products</span>
//           </button>
//           <button onClick={() => handleNavigate('/orders')} className={linkClass}>
//             📦 <span>My Orders</span>
//           </button>
//           <button onClick={() => handleNavigate('/wishlist')} className={linkClass}>
//             ❤️ <span>Wishlist</span>
//             {wishlistIds.length > 0 && (
//               <span className="ml-auto bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
//                 {wishlistIds.length}
//               </span>
//             )}
//           </button>
//           <button onClick={() => handleNavigate('/compare')} className={linkClass}>
//             ⚖️ <span>Compare</span>
//           </button>
//           <button
//             onClick={() => {
//               onClose();
//               setIsCartOpen(true);
//             }}
//             className={linkClass}
//           >
//             🛍️ <span>Cart</span>
//             {cartCount > 0 && (
//               <span className="ml-auto bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
//                 {cartCount}
//               </span>
//             )}
//           </button>

//           {user && (
//             <button onClick={() => handleNavigate('/profile')} className={linkClass}>
//               👤 <span>My Profile</span>
//             </button>
//           )}

//           <div className="pt-3 mt-3 border-t border-gray-100 dark:border-gray-700">
//             <p className="px-5 py-2 text-xs uppercase tracking-wider text-gray-400 font-bold">
//               Shop by Category
//             </p>
//             {['Electronics', 'Accessories', 'Clothing', 'Home & Kitchen'].map((cat) => (
//               <button
//                 key={cat}
//                 onClick={() => handleNavigate(`/products?cat=${encodeURIComponent(cat)}`)}
//                 className={linkClass}
//               >
//                 <span>#{cat}</span>
//               </button>
//             ))}
//           </div>
//         </div>

//         {user && (
//           <div className="p-4 border-t border-gray-100 dark:border-gray-700">
//             <button
//               onClick={handleLogout}
//               className="w-full bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 font-semibold py-3 rounded-xl hover:bg-red-100 dark:hover:bg-red-900/40 transition"
//             >
//               Logout
//             </button>
//           </div>
//         )}
//       </div>
//     </>
//   );
// };

// export default MobileMenu;










import { useEffect, useRef } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';

const MobileMenu = ({ isOpen, onClose }) => {
  const drawerRef = useRef(null);
  const backdropRef = useRef(null);
  const hasMounted = useRef(false);
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { wishlistIds } = useWishlist();
  const { cartCount, setIsCartOpen } = useCart();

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

  return (
    <>
      <div
        ref={backdropRef}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-55 md:hidden"
        onClick={onClose}
      />

      <div
        ref={drawerRef}
        className="fixed top-0 left-0 h-full w-72 max-w-[85vw] bg-white dark:bg-gray-800 shadow-2xl z-56 flex flex-col md:hidden"
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🛍️</span>
            <span className="text-lg font-bold text-blue-600 dark:text-blue-400">
              Shopora
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-300 text-2xl leading-none"
            aria-label="Close menu"
          >
            &times;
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
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              Sign In / Register
            </NavLink>
          )}

          <button onClick={() => handleNavigate('/')} className={linkClass}>
            🏠 <span>Home</span>
          </button>
          <button onClick={() => handleNavigate('/products')} className={linkClass}>
            🛒 <span>All Products</span>
          </button>
          <button onClick={() => handleNavigate('/orders')} className={linkClass}>
            📦 <span>My Orders</span>
          </button>
          <button onClick={() => handleNavigate('/wishlist')} className={linkClass}>
            ❤️ <span>Wishlist</span>
            {wishlistIds.length > 0 && (
              <span className="ml-auto bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {wishlistIds.length}
              </span>
            )}
          </button>
          <button onClick={() => handleNavigate('/compare')} className={linkClass}>
            ⚖️ <span>Compare</span>
          </button>
          <button
            onClick={() => {
              onClose();
              setIsCartOpen(true);
            }}
            className={linkClass}
          >
            🛍️ <span>Cart</span>
            {cartCount > 0 && (
              <span className="ml-auto bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {cartCount}
              </span>
            )}
          </button>

          {user && (
            <button onClick={() => handleNavigate('/profile')} className={linkClass}>
              👤 <span>My Profile</span>
            </button>
          )}

          <div className="pt-3 mt-3 border-t border-gray-100 dark:border-gray-700">
            <p className="px-5 py-2 text-xs uppercase tracking-wider text-gray-400 font-bold">
              Shop by Category
            </p>
            {['Electronics', 'Accessories', 'Clothing', 'Home & Kitchen'].map((cat) => (
              <button
                key={cat}
                onClick={() => handleNavigate(`/products?cat=${encodeURIComponent(cat)}`)}
                className={linkClass}
              >
                <span>#{cat}</span>
              </button>
            ))}
          </div>
        </div>

        {user && (
          <div className="p-4 border-t border-gray-100 dark:border-gray-700">
            <button
              onClick={handleLogout}
              className="w-full bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 font-semibold py-3 rounded-xl hover:bg-red-100 dark:hover:bg-red-900/40 transition"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default MobileMenu;
