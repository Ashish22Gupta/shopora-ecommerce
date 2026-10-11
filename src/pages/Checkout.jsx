// import { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { useCart } from '../context/CartContext';
// import { useOrders } from '../context/OrderContext';
// import { useToast } from '../context/ToastContext';

// const STEPS = ['Shipping', 'Payment', 'Review'];

// const Checkout = () => {
//   const { cartItems, pricing, clearCart, coupon } = useCart();
//   const { createOrder } = useOrders();
//   const { addToast } = useToast();
//   const navigate = useNavigate();

//   const [step, setStep] = useState(0);
//   const [address, setAddress] = useState({
//     fullName: '',
//     email: '',
//     phone: '',
//     line1: '',
//     city: '',
//     state: '',
//     zip: '',
//     country: 'United States',
//   });
//   const [payment, setPayment] = useState({
//     method: 'card',
//     cardNumber: '',
//     cardName: '',
//     expiry: '',
//     cvv: '',
//   });

//   if (cartItems.length === 0) {
//     return (
//       <div className="w-full max-w-xl mx-auto px-4 py-20 text-center">
//         <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-4">
//           Your cart is empty
//         </h1>
//         <Link to="/products" className="text-blue-600 hover:underline">
//           Browse products →
//         </Link>
//       </div>
//     );
//   }

//   const handleAddressChange = (e) =>
//     setAddress((prev) => ({ ...prev, [e.target.name]: e.target.value }));
//   const handlePaymentChange = (e) =>
//     setPayment((prev) => ({ ...prev, [e.target.name]: e.target.value }));

//   const validateAddress = () =>
//     address.fullName && address.email && address.phone && address.line1 &&
//     address.city && address.state && address.zip;

//   const validatePayment = () => {
//     if (payment.method === 'cod') return true;
//     return payment.cardNumber && payment.cardName && payment.expiry && payment.cvv;
//   };

//   const handleNext = () => {
//     if (step === 0 && !validateAddress()) {
//       addToast('Please fill all shipping fields', 'error');
//       return;
//     }
//     if (step === 1 && !validatePayment()) {
//       addToast('Please fill all payment fields', 'error');
//       return;
//     }
//     setStep((s) => s + 1);
//   };

//   const handlePlaceOrder = () => {
//     const order = createOrder({
//       items: cartItems,
//       subtotal: pricing.subtotal,
//       tax: pricing.tax,
//       shipping: pricing.shipping,
//       total: pricing.total,
//       address,
//       payment: {
//         method: payment.method,
//         last4: payment.cardNumber ? payment.cardNumber.slice(-4) : 'N/A',
//       },
//     });
//     clearCart();
//     addToast('Order placed successfully!', 'success');
//     navigate(`/order-success/${order.id}`);
//   };

//   return (
//     <div className="w-full max-w-6xl mx-auto px-4 py-8">
//       <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-8">
//         Checkout
//       </h1>

//       <div className="flex items-center justify-center mb-10">
//         {STEPS.map((label, i) => (
//           <div key={label} className="flex items-center">
//             <div
//               className={`flex items-center justify-center w-9 h-9 rounded-full font-bold text-sm transition ${
//                 i <= step
//                   ? 'bg-blue-600 text-white'
//                   : 'bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
//               }`}
//             >
//               {i < step ? '✓' : i + 1}
//             </div>
//             <span
//               className={`ml-2 text-sm font-medium ${
//                 i <= step
//                   ? 'text-blue-600 dark:text-blue-400'
//                   : 'text-gray-400 dark:text-gray-500'
//               }`}
//             >
//               {label}
//             </span>
//             {i < STEPS.length - 1 && (
//               <div
//                 className={`w-12 sm:w-20 h-0.5 mx-3 ${
//                   i < step ? 'bg-blue-600' : 'bg-gray-200 dark:bg-gray-700'
//                 }`}
//               />
//             )}
//           </div>
//         ))}
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//         <div className="lg:col-span-2">
//           <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
//             {step === 0 && (
//               <div className="space-y-4">
//                 <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-4">
//                   Shipping Address
//                 </h2>
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                   <Input label="Full Name" name="fullName" value={address.fullName} onChange={handleAddressChange} required />
//                   <Input label="Email" name="email" type="email" value={address.email} onChange={handleAddressChange} required />
//                   <Input label="Phone" name="phone" type="tel" value={address.phone} onChange={handleAddressChange} required />
//                   <Input label="Country" name="country" value={address.country} onChange={handleAddressChange} />
//                 </div>
//                 <Input label="Address Line" name="line1" value={address.line1} onChange={handleAddressChange} required />
//                 <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//                   <Input label="City" name="city" value={address.city} onChange={handleAddressChange} required />
//                   <Input label="State" name="state" value={address.state} onChange={handleAddressChange} required />
//                   <Input label="ZIP" name="zip" value={address.zip} onChange={handleAddressChange} required />
//                 </div>
//               </div>
//             )}

//             {step === 1 && (
//               <div className="space-y-4">
//                 <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-4">
//                   Payment Method
//                 </h2>

//                 <div className="flex gap-3">
//                   {[
//                     { id: 'card', label: '💳 Card' },
//                     { id: 'cod', label: '💵 Cash on Delivery' },
//                   ].map((m) => (
//                     <button
//                       key={m.id}
//                       onClick={() => setPayment((p) => ({ ...p, method: m.id }))}
//                       className={`flex-1 py-3 rounded-xl border-2 font-semibold transition ${
//                         payment.method === m.id
//                           ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
//                           : 'border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300 hover:border-blue-300'
//                       }`}
//                     >
//                       {m.label}
//                     </button>
//                   ))}
//                 </div>

//                 {payment.method === 'card' && (
//                   <div className="space-y-4 mt-4">
//                     <Input label="Card Number" name="cardNumber" value={payment.cardNumber} onChange={handlePaymentChange} placeholder="1234 5678 9012 3456" maxLength={19} />
//                     <Input label="Name on Card" name="cardName" value={payment.cardName} onChange={handlePaymentChange} />
//                     <div className="grid grid-cols-2 gap-4">
//                       <Input label="Expiry (MM/YY)" name="expiry" value={payment.expiry} onChange={handlePaymentChange} placeholder="12/26" maxLength={5} />
//                       <Input label="CVV" name="cvv" type="password" value={payment.cvv} onChange={handlePaymentChange} placeholder="123" maxLength={4} />
//                     </div>
//                     <p className="text-xs text-gray-500 dark:text-gray-400">
//                       🔒 Demo only — no real payment is processed
//                     </p>
//                   </div>
//                 )}

//                 {payment.method === 'cod' && (
//                   <p className="text-sm text-gray-600 dark:text-gray-300 mt-4 bg-gray-50 dark:bg-gray-700 p-4 rounded-xl">
//                     Pay in cash when your order is delivered. Please have exact change ready.
//                   </p>
//                 )}
//               </div>
//             )}

//             {step === 2 && (
//               <div className="space-y-6">
//                 <div>
//                   <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-3">
//                     Shipping To
//                   </h2>
//                   <div className="text-sm text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-gray-700 p-4 rounded-xl">
//                     <p className="font-semibold text-gray-800 dark:text-gray-100">{address.fullName}</p>
//                     <p>{address.line1}</p>
//                     <p>{address.city}, {address.state} {address.zip}</p>
//                     <p>{address.country}</p>
//                     <p className="mt-2">📧 {address.email}</p>
//                     <p>📞 {address.phone}</p>
//                   </div>
//                 </div>

//                 <div>
//                   <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-3">
//                     Payment
//                   </h2>
//                   <div className="text-sm text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-gray-700 p-4 rounded-xl">
//                     {payment.method === 'cod'
//                       ? '💵 Cash on Delivery'
//                       : `💳 Card ending in ${payment.cardNumber.slice(-4) || '••••'}`}
//                   </div>
//                 </div>

//                 <div>
//                   <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-3">
//                     Items ({cartItems.length})
//                   </h2>
//                   <div className="space-y-2">
//                     {cartItems.map((item) => (
//                       <div key={item.id} className="flex items-center gap-3 text-sm">
//                         <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover" />
//                         <span className="flex-grow text-gray-800 dark:text-gray-100 line-clamp-1">
//                           {item.name} × {item.quantity}
//                         </span>
//                         <span className="font-semibold text-gray-800 dark:text-gray-100">
//                           ${(item.price * item.quantity).toFixed(2)}
//                         </span>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             )}

//             <div className="flex justify-between mt-8 pt-6 border-t border-gray-100 dark:border-gray-700">
//               <button
//                 onClick={() => setStep((s) => Math.max(0, s - 1))}
//                 disabled={step === 0}
//                 className="px-6 py-2 rounded-xl font-semibold text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition disabled:opacity-40"
//               >
//                 ← Back
//               </button>
//               {step < STEPS.length - 1 ? (
//                 <button
//                   onClick={handleNext}
//                   className="bg-blue-600 text-white px-8 py-2.5 rounded-xl font-bold hover:bg-blue-700 transition shadow-md"
//                 >
//                   Continue →
//                 </button>
//               ) : (
//                 <button
//                   onClick={handlePlaceOrder}
//                   className="bg-green-600 text-white px-8 py-2.5 rounded-xl font-bold hover:bg-green-700 transition shadow-md"
//                 >
//                   Place Order ✓
//                 </button>
//               )}
//             </div>
//           </div>
//         </div>

//         <div className="lg:col-span-1">
//           <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 sticky top-30">
//             <h2 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-4">
//               Order Summary
//             </h2>
//             <div className="space-y-2 text-sm border-t border-gray-100 dark:border-gray-700 pt-4">
//               <div className="flex justify-between text-gray-600 dark:text-gray-400">
//                 <span>Subtotal ({cartItems.length} items)</span>
//                 <span className="font-semibold">${pricing.subtotal.toFixed(2)}</span>
//               </div>
//               {pricing.discount > 0 && (
//                 <div className="flex justify-between text-green-600">
//                   <span>Discount {coupon && `(${coupon.code})`}</span>
//                   <span className="font-semibold">−${pricing.discount.toFixed(2)}</span>
//                 </div>
//               )}
//               <div className="flex justify-between text-gray-600 dark:text-gray-400">
//                 <span>Shipping</span>
//                 <span className="font-semibold">
//                   {pricing.shipping === 0 ? 'FREE' : `$${pricing.shipping.toFixed(2)}`}
//                 </span>
//               </div>
//               <div className="flex justify-between text-gray-600 dark:text-gray-400">
//                 <span>Tax</span>
//                 <span className="font-semibold">${pricing.tax.toFixed(2)}</span>
//               </div>
//             </div>
//             <div className="flex justify-between items-center border-t border-gray-100 dark:border-gray-700 pt-4 mt-4">
//               <span className="font-bold text-gray-800 dark:text-gray-100">Total</span>
//               <span className="font-bold text-2xl text-blue-600 dark:text-blue-400">
//                 ${pricing.total.toFixed(2)}
//               </span>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// const Input = ({ label, ...props }) => (
//   <div>
//     <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
//       {label}
//     </label>
//     <input
//       {...props}
//       className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg outline-none text-gray-800 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//     />
//   </div>
// );

// export default Checkout;





import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrderContext';
import { useToast } from '../context/ToastContext';

const STEPS = ['Shipping', 'Payment', 'Review'];

const Checkout = () => {
  const { cartItems, pricing, clearCart, coupon } = useCart();
  const { createOrder } = useOrders();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [step, setStep] = useState(0);
  const [address, setAddress] = useState({
    fullName: '',
    email: '',
    phone: '',
    line1: '',
    city: '',
    state: '',
    zip: '',
    country: 'United States',
  });
  const [payment, setPayment] = useState({
    method: 'card',
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: '',
  });

  if (cartItems.length === 0) {
    return (
      <div className="w-full max-w-xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-4">
          Your cart is empty
        </h1>
        <Link to="/products" className="text-blue-600 hover:underline">
          Browse products →
        </Link>
      </div>
    );
  }

  const handleAddressChange = (e) =>
    setAddress((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  const handlePaymentChange = (e) =>
    setPayment((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const validateAddress = () =>
    address.fullName && address.email && address.phone && address.line1 &&
    address.city && address.state && address.zip;

  const validatePayment = () => {
    if (payment.method === 'cod') return true;
    return payment.cardNumber && payment.cardName && payment.expiry && payment.cvv;
  };

  const handleNext = () => {
    if (step === 0 && !validateAddress()) {
      addToast('Please fill all shipping fields', 'error');
      return;
    }
    if (step === 1 && !validatePayment()) {
      addToast('Please fill all payment fields', 'error');
      return;
    }
    setStep((s) => s + 1);
  };

  const handlePlaceOrder = () => {
    const order = createOrder({
      items: cartItems,
      subtotal: pricing.subtotal,
      tax: pricing.tax,
      shipping: pricing.shipping,
      total: pricing.total,
      address,
      payment: {
        method: payment.method,
        last4: payment.cardNumber ? payment.cardNumber.slice(-4) : 'N/A',
      },
    });
    clearCart();
    addToast('Order placed successfully!', 'success');
    navigate(`/order-success/${order.id}`);
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-8">
        Checkout
      </h1>

      <div className="flex items-center justify-center mb-8 sm:mb-10">
        {STEPS.map((label, i) => (
          <div key={label} className="flex items-center">
            <div
              className={`flex items-center justify-center w-9 h-9 rounded-full font-bold text-sm transition shrink-0 ${
                i <= step
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
              }`}
            >
              {i < step ? '✓' : i + 1}
            </div>

            <span
              className={`ml-2 text-sm font-medium hidden sm:inline ${
                i <= step
                  ? 'text-blue-600 dark:text-blue-400'
                  : 'text-gray-400 dark:text-gray-500'
              }`}
            >
              {label}
            </span>

            {i < STEPS.length - 1 && (
              <div
                className={`w-8 sm:w-16 md:w-20 h-0.5 mx-2 sm:mx-3 shrink-0 ${
                  i < step ? 'bg-blue-600' : 'bg-gray-200 dark:bg-gray-700'
                }`}
              />
            )}
          </div>
        ))}
      </div>


      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
            {step === 0 && (
              <div className="space-y-4">
                <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-4">
                  Shipping Address
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input label="Full Name" name="fullName" value={address.fullName} onChange={handleAddressChange} required />
                  <Input label="Email" name="email" type="email" value={address.email} onChange={handleAddressChange} required />
                  <Input label="Phone" name="phone" type="tel" value={address.phone} onChange={handleAddressChange} required />
                  <Input label="Country" name="country" value={address.country} onChange={handleAddressChange} />
                </div>
                <Input label="Address Line" name="line1" value={address.line1} onChange={handleAddressChange} required />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <Input label="City" name="city" value={address.city} onChange={handleAddressChange} required />
                  <Input label="State" name="state" value={address.state} onChange={handleAddressChange} required />
                  <Input label="ZIP" name="zip" value={address.zip} onChange={handleAddressChange} required />
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-4">
                <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-4">
                  Payment Method
                </h2>

                <div className="flex gap-3">
                  {[
                    { id: 'card', label: '💳 Card' },
                    { id: 'cod', label: '💵 Cash on Delivery' },
                  ].map((m) => (
                    <button
                      key={m.id}
                      onClick={() => setPayment((p) => ({ ...p, method: m.id }))}
                      className={`flex-1 py-3 rounded-xl border-2 font-semibold transition ${
                        payment.method === m.id
                          ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                          : 'border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300 hover:border-blue-300'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>

                {payment.method === 'card' && (
                  <div className="space-y-4 mt-4">
                    <Input label="Card Number" name="cardNumber" value={payment.cardNumber} onChange={handlePaymentChange} placeholder="1234 5678 9012 3456" maxLength={19} />
                    <Input label="Name on Card" name="cardName" value={payment.cardName} onChange={handlePaymentChange} />
                    <div className="grid grid-cols-2 gap-4">
                      <Input label="Expiry (MM/YY)" name="expiry" value={payment.expiry} onChange={handlePaymentChange} placeholder="12/26" maxLength={5} />
                      <Input label="CVV" name="cvv" type="password" value={payment.cvv} onChange={handlePaymentChange} placeholder="123" maxLength={4} />
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      🔒 Demo only — no real payment is processed
                    </p>
                  </div>
                )}

                {payment.method === 'cod' && (
                  <p className="text-sm text-gray-600 dark:text-gray-300 mt-4 bg-gray-50 dark:bg-gray-700 p-4 rounded-xl">
                    Pay in cash when your order is delivered. Please have exact change ready.
                  </p>
                )}
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-3">
                    Shipping To
                  </h2>
                  <div className="text-sm text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-gray-700 p-4 rounded-xl">
                    <p className="font-semibold text-gray-800 dark:text-gray-100">{address.fullName}</p>
                    <p>{address.line1}</p>
                    <p>{address.city}, {address.state} {address.zip}</p>
                    <p>{address.country}</p>
                    <p className="mt-2">📧 {address.email}</p>
                    <p>📞 {address.phone}</p>
                  </div>
                </div>

                <div>
                  <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-3">
                    Payment
                  </h2>
                  <div className="text-sm text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-gray-700 p-4 rounded-xl">
                    {payment.method === 'cod'
                      ? '💵 Cash on Delivery'
                      : `💳 Card ending in ${payment.cardNumber.slice(-4) || '••••'}`}
                  </div>
                </div>

                <div>
                  <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-3">
                    Items ({cartItems.length})
                  </h2>
                  <div className="space-y-2">
                    {cartItems.map((item) => (
                      <div key={item.id} className="flex items-center gap-3 text-sm">
                        <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover" />
                        <span className="flex-grow text-gray-800 dark:text-gray-100 line-clamp-1">
                          {item.name} × {item.quantity}
                        </span>
                        <span className="font-semibold text-gray-800 dark:text-gray-100">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div className="flex justify-between mt-8 pt-6 border-t border-gray-100 dark:border-gray-700">
              <button
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                disabled={step === 0}
                className="px-6 py-2 rounded-xl font-semibold text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition disabled:opacity-40"
              >
                ← Back
              </button>
              {step < STEPS.length - 1 ? (
                <button
                  onClick={handleNext}
                  className="bg-blue-600 text-white px-8 py-2.5 rounded-xl font-bold hover:bg-blue-700 transition shadow-md"
                >
                  Continue →
                </button>
              ) : (
                <button
                  onClick={handlePlaceOrder}
                  className="bg-green-600 text-white px-8 py-2.5 rounded-xl font-bold hover:bg-green-700 transition shadow-md"
                >
                  Place Order ✓
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 sticky top-30">
            <h2 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-4">
              Order Summary
            </h2>
            <div className="space-y-2 text-sm border-t border-gray-100 dark:border-gray-700 pt-4">
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Subtotal ({cartItems.length} items)</span>
                <span className="font-semibold">${pricing.subtotal.toFixed(2)}</span>
              </div>
              {pricing.discount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Discount {coupon && `(${coupon.code})`}</span>
                  <span className="font-semibold">−${pricing.discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Shipping</span>
                <span className="font-semibold">
                  {pricing.shipping === 0 ? 'FREE' : `$${pricing.shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Tax</span>
                <span className="font-semibold">${pricing.tax.toFixed(2)}</span>
              </div>
            </div>
            <div className="flex justify-between items-center border-t border-gray-100 dark:border-gray-700 pt-4 mt-4">
              <span className="font-bold text-gray-800 dark:text-gray-100">Total</span>
              <span className="font-bold text-2xl text-blue-600 dark:text-blue-400">
                ${pricing.total.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Input = ({ label, ...props }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
      {label}
    </label>
    <input
      {...props}
      className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg outline-none text-gray-800 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
    />
  </div>
);

export default Checkout;
