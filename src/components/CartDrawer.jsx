// import { useEffect, useRef, useLayoutEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useCart } from '../context/CartContext';
// import gsap from 'gsap';

// const CartDrawer = () => {
//   const { cartItems, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, cartTotal } = useCart();
//   const navigate = useNavigate();
//   const drawerRef = useRef(null);
//   const backdropRef = useRef(null);
//   const hasMounted = useRef(false);

//   useLayoutEffect(() => {
//     if (drawerRef.current) {
//       gsap.set(drawerRef.current, { xPercent: 100 });
//     }
//     if (backdropRef.current) {
//       gsap.set(backdropRef.current, { opacity: 0, pointerEvents: 'none' });
//     }
//   }, []);

//   useEffect(() => {
//     document.body.style.overflow = isCartOpen ? 'hidden' : '';
//     return () => {
//       document.body.style.overflow = '';
//     };
//   }, [isCartOpen]);

//   useEffect(() => {
//     if (!drawerRef.current || !backdropRef.current) return;

//     if (!hasMounted.current) {
//       hasMounted.current = true;
//       return;
//     }

//     const tl = gsap.timeline();

//     if (isCartOpen) {
//       gsap.set(backdropRef.current, { pointerEvents: 'all' });
//       tl.to(
//         backdropRef.current,
//         { opacity: 1, duration: 0.3, ease: 'power2.out' },
//         0
//       );
//       tl.to(
//         drawerRef.current,
//         { xPercent: 0, duration: 0.45, ease: 'power3.out' },
//         0
//       );
//     } else {
//       tl.to(
//         backdropRef.current,
//         {
//           opacity: 0,
//           duration: 0.3,
//           ease: 'power2.in',
//           onComplete: () => {
//             if (backdropRef.current) {
//               gsap.set(backdropRef.current, { pointerEvents: 'none' });
//             }
//           },
//         },
//         0
//       );
//       tl.to(
//         drawerRef.current,
//         { xPercent: 100, duration: 0.4, ease: 'power3.in' },
//         0
//       );
//     }

//     return () => tl.kill();
//   }, [isCartOpen]);

//   return (
//     <>
//       <div
//         ref={backdropRef}
//         className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
//         onClick={() => setIsCartOpen(false)}
//       />

//       <div
//         ref={drawerRef}
//         className="fixed top-0 right-0 h-full w-full max-w-md bg-white dark:bg-gray-800 shadow-2xl z-50 flex flex-col"
//       >
//         <div className="p-6 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
//           <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
//             Your Cart
//           </h2>
//           <button
//             onClick={() => setIsCartOpen(false)}
//             className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 text-2xl leading-none"
//             aria-label="Close cart"
//           >
//             &times;
//           </button>
//         </div>

//         <div className="flex-grow overflow-y-auto p-6 space-y-4">
//           {cartItems.length === 0 ? (
//             <div className="text-center text-gray-400 mt-20">
//               <div className="text-6xl mb-4">🛒</div>
//               <p className="text-xl">Your cart is empty</p>
//             </div>
//           ) : (
//             cartItems.map((item) => (
//               <div
//                 key={item.id}
//                 className="flex gap-4 bg-gray-50 dark:bg-gray-700 p-3 rounded-xl"
//               >
//                 <img
//                   src={item.image}
//                   alt={item.name}
//                   className="w-20 h-20 object-cover rounded-lg"
//                 />
//                 <div className="flex-grow">
//                   <h3 className="font-bold text-gray-800 dark:text-gray-100 text-sm">
//                     {item.name}
//                   </h3>
//                   <p className="text-blue-600 dark:text-blue-400 font-semibold">
//                     ${item.price}
//                   </p>
//                   <div className="flex items-center gap-3 mt-2">
//                     <button
//                       onClick={() => updateQuantity(item.id, item.quantity - 1)}
//                       className="w-7 h-7 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-100"
//                     >
//                       −
//                     </button>
//                     <span className="font-medium text-gray-800 dark:text-gray-100">
//                       {item.quantity}
//                     </span>
//                     <button
//                       onClick={() => updateQuantity(item.id, item.quantity + 1)}
//                       className="w-7 h-7 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-100"
//                     >
//                       +
//                     </button>
//                   </div>
//                 </div>
//                 <button
//                   onClick={() => removeFromCart(item.id)}
//                   className="text-red-400 hover:text-red-600 self-start"
//                   aria-label="Remove"
//                 >
//                   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
//                     <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
//                   </svg>
//                 </button>
//               </div>
//             ))
//           )}
//         </div>
//         {cartItems.length > 0 && (
//           <div className="p-6 border-t border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 space-y-2">
//             <div className="flex justify-between items-center mb-4">
//               <span className="text-gray-600 dark:text-gray-300 font-medium">Total</span>
//               <span className="text-2xl font-bold text-gray-900 dark:text-gray-100">
//                 ${cartTotal.toFixed(2)}
//               </span>
//             </div>
//             <button
//               onClick={() => {
//                 setIsCartOpen(false);
//                 navigate('/checkout');
//               }}
//               className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition shadow-lg"
//             >
//               Checkout →
//             </button>
//             <button
//               onClick={() => {
//                 setIsCartOpen(false);
//                 navigate('/cart');
//               }}
//               className="w-full bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-100 font-semibold py-2.5 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition"
//             >
//               View Full Cart
//             </button>
//           </div>
//         )}
//       </div>
//     </>
//   );
// };

// export default CartDrawer;





import { useEffect, useRef, useLayoutEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import gsap from 'gsap';

const CartDrawer = () => {
  const { cartItems, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, cartTotal } = useCart();
  const navigate = useNavigate();
  const drawerRef = useRef(null);
  const backdropRef = useRef(null);
  const hasMounted = useRef(false);

  useLayoutEffect(() => {
    if (drawerRef.current) {
      gsap.set(drawerRef.current, { xPercent: 100 });
    }
    if (backdropRef.current) {
      gsap.set(backdropRef.current, { opacity: 0, pointerEvents: 'none' });
    }
  }, []);

  useEffect(() => {
    if (!isCartOpen) return;

    const scrollY = window.scrollY;
    document.body.style.top = `-${scrollY}px`;
    document.body.classList.add('no-scroll');

    return () => {
      document.body.classList.remove('no-scroll');
      document.body.style.top = '';
      window.scrollTo(0, scrollY);
    };
  }, [isCartOpen]);

  useEffect(() => {
    if (!drawerRef.current || !backdropRef.current) return;

    if (!hasMounted.current) {
      hasMounted.current = true;
      return;
    }

    const tl = gsap.timeline();

    if (isCartOpen) {
      gsap.set(backdropRef.current, { pointerEvents: 'all' });
      tl.to(backdropRef.current, { opacity: 1, duration: 0.3, ease: 'power2.out' }, 0);
      tl.to(drawerRef.current, { xPercent: 0, duration: 0.45, ease: 'power3.out' }, 0);
    } else {
      tl.to(
        backdropRef.current,
        {
          opacity: 0,
          duration: 0.3,
          ease: 'power2.in',
          onComplete: () => {
            if (backdropRef.current) {
              gsap.set(backdropRef.current, { pointerEvents: 'none' });
            }
          },
        },
        0
      );
      tl.to(drawerRef.current, { xPercent: 100, duration: 0.4, ease: 'power3.in' }, 0);
    }

    return () => tl.kill();
  }, [isCartOpen]);

  return (
    <>
      <div
        ref={backdropRef}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
        onClick={() => setIsCartOpen(false)}
      />

      <div
        ref={drawerRef}
        className="fixed top-0 right-0 h-full w-full max-w-md bg-white dark:bg-gray-800 shadow-2xl z-50 flex flex-col"
      >
        <div className="p-6 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
            Your Cart
          </h2>
          <button
            onClick={() => setIsCartOpen(false)}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 text-2xl leading-none"
            aria-label="Close cart"
          >
            &times;
          </button>
        </div>

        <div className="grow overflow-y-auto p-6 space-y-4">
          {cartItems.length === 0 ? (
            <div className="text-center text-gray-400 mt-20">
              <div className="text-6xl mb-4">🛒</div>
              <p className="text-xl">Your cart is empty</p>
            </div>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 bg-gray-50 dark:bg-gray-700 p-3 rounded-xl"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-lg"
                />
                <div className="grow">
                  <h3 className="font-bold text-gray-800 dark:text-gray-100 text-sm">
                    {item.name}
                  </h3>
                  <p className="text-blue-600 dark:text-blue-400 font-semibold">
                    ${item.price}
                  </p>
                  <div className="flex items-center gap-3 mt-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-7 h-7 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-100"
                    >
                      −
                    </button>
                    <span className="font-medium text-gray-800 dark:text-gray-100">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-7 h-7 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-100"
                    >
                      +
                    </button>
                  </div>
                </div>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-400 hover:text-red-600 self-start"
                  aria-label="Remove"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="p-6 border-t border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 space-y-2">
            <div className="flex justify-between items-center mb-4">
              <span className="text-gray-600 dark:text-gray-300 font-medium">Total</span>
              <span className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                ${cartTotal.toFixed(2)}
              </span>
            </div>
            <button
              onClick={() => {
                setIsCartOpen(false);
                navigate('/checkout');
              }}
              className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition shadow-lg"
            >
              Checkout →
            </button>
            <button
              onClick={() => {
                setIsCartOpen(false);
                navigate('/cart');
              }}
              className="w-full bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-100 font-semibold py-2.5 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition"
            >
              View Full Cart
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
