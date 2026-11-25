import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrderContext';
import { useToast } from '../context/ToastContext';
import Icon from '../components/Icon';

const STEPS = ['Shipping', 'Payment', 'Review'];

const COUNTRY_CODES = [
  { iso: 'United States', code: 'US', flag: '🇺🇸', dial: '+1', phoneLength: 10, zipLength: 5 },
  { iso: 'United Kingdom', code: 'GB', flag: '🇬🇧', dial: '+44', phoneLength: 10, zipLength: 8 },
  { iso: 'Canada', code: 'CA', flag: '🇨🇦', dial: '+1', phoneLength: 10, zipLength: 6 },
  { iso: 'Australia', code: 'AU', flag: '🇦🇺', dial: '+61', phoneLength: 9, zipLength: 4 },
  { iso: 'Germany', code: 'DE', flag: '🇩🇪', dial: '+49', phoneLength: 11, zipLength: 5 },
  { iso: 'France', code: 'FR', flag: '🇫🇷', dial: '+33', phoneLength: 9, zipLength: 5 },
  { iso: 'India', code: 'IN', flag: '🇮🇳', dial: '+91', phoneLength: 10, zipLength: 6 },
  { iso: 'Japan', code: 'JP', flag: '🇯🇵', dial: '+81', phoneLength: 10, zipLength: 7 },
  { iso: 'China', code: 'CN', flag: '🇨🇳', dial: '+86', phoneLength: 11, zipLength: 6 },
  { iso: 'Brazil', code: 'BR', flag: '🇧🇷', dial: '+55', phoneLength: 10, zipLength: 8 },
  { iso: 'Mexico', code: 'MX', flag: '🇲🇽', dial: '+52', phoneLength: 10, zipLength: 5 },
  { iso: 'Spain', code: 'ES', flag: '🇪🇸', dial: '+34', phoneLength: 9, zipLength: 5 },
  { iso: 'Italy', code: 'IT', flag: '🇮🇹', dial: '+39', phoneLength: 10, zipLength: 5 },
  { iso: 'Netherlands', code: 'NL', flag: '🇳🇱', dial: '+31', phoneLength: 9, zipLength: 7 },
  { iso: 'Singapore', code: 'SG', flag: '🇸🇬', dial: '+65', phoneLength: 8, zipLength: 6 },
  { iso: 'UAE', code: 'AE', flag: '🇦🇪', dial: '+971', phoneLength: 9, zipLength: 5 },
  { iso: 'South Africa', code: 'ZA', flag: '🇿🇦', dial: '+27', phoneLength: 9, zipLength: 4 },
  { iso: 'Russia', code: 'RU', flag: '🇷🇺', dial: '+7', phoneLength: 10, zipLength: 6 },
  { iso: 'Argentina', code: 'AR', flag: '🇦🇷', dial: '+54', phoneLength: 10, zipLength: 4 },
];

const getCountryMeta = (dial) =>
  COUNTRY_CODES.find((c) => c.dial === dial) || COUNTRY_CODES[0];

const sanitizeText = (value) =>
  value.replace(/[0-9]/g, '').replace(/\s+/g, ' ');

const sanitizeDigits = (value) => value.replace(/\D/g, '');

const formatCard = (value) =>
  sanitizeDigits(value).slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 ');

const formatExpiry = (value) => {
  const digits = sanitizeDigits(value).slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
};

const isValidExpiry = (value) => {
  const m = value.match(/^(\d{2})\/(\d{2})$/);
  if (!m) return false;
  const month = parseInt(m[1], 10);
  return month >= 1 && month <= 12;
};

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
    phoneCode: '+1',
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
        <Link
          to="/products"
          className="inline-flex items-center gap-1 text-blue-600 hover:underline"
        >
          Browse products
          <Icon name="arrow_forward" size={16} />
        </Link>
      </div>
    );
  }

  const activeCountry = getCountryMeta(address.phoneCode);

  const handleAddressChange = (e) => {
    const { name, value } = e.target;

    if (name === 'phoneCode') {
      const meta = getCountryMeta(value);
      setAddress((prev) => ({
        ...prev,
        phoneCode: value,
        country: meta.iso,
        phone: prev.phone.slice(0, meta.phoneLength),
        zip: prev.zip.slice(0, meta.zipLength),
      }));
      return;
    }

    let sanitized = value;
    if (name === 'fullName' || name === 'city' || name === 'state') {
      sanitized = sanitizeText(value);
    } else if (name === 'phone') {
      sanitized = sanitizeDigits(value).slice(0, activeCountry.phoneLength);
    } else if (name === 'zip') {
      sanitized = sanitizeDigits(value).slice(0, activeCountry.zipLength);
    }

    setAddress((prev) => ({ ...prev, [name]: sanitized }));
  };

  const handlePhoneCodeChange = (dialCode) => {
    const meta = getCountryMeta(dialCode);
    setAddress((prev) => ({
      ...prev,
      phoneCode: dialCode,
      country: meta.iso,
      phone: prev.phone.slice(0, meta.phoneLength),
      zip: prev.zip.slice(0, meta.zipLength),
    }));
  };

  const handlePaymentChange = (e) => {
    const { name, value } = e.target;

    let sanitized = value;
    if (name === 'cardName') {
      sanitized = sanitizeText(value);
    } else if (name === 'cardNumber') {
      sanitized = formatCard(value);
    } else if (name === 'expiry') {
      sanitized = formatExpiry(value);
    } else if (name === 'cvv') {
      sanitized = sanitizeDigits(value).slice(0, 4);
    }

    setPayment((prev) => ({ ...prev, [name]: sanitized }));
  };

  const validateAddress = () => {
    if (!address.fullName || !address.email) return false;
    if (!address.phone || address.phone.length !== activeCountry.phoneLength) return false;
    if (!address.line1 || !address.city || !address.state) return false;
    if (!address.zip || address.zip.length !== activeCountry.zipLength) return false;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(address.email)) return false;
    return true;
  };

  const validatePayment = () => {
    if (payment.method === 'cod') return true;
    if (sanitizeDigits(payment.cardNumber).length !== 16) return false;
    if (!payment.cardName) return false;
    if (!isValidExpiry(payment.expiry)) return false;
    if (sanitizeDigits(payment.cvv).length < 3) return false;
    return true;
  };

  const handleNext = () => {
    if (step === 0 && !validateAddress()) {
      addToast(
        `Please fill all shipping fields — phone must be ${activeCountry.phoneLength} digits, ZIP must be ${activeCountry.zipLength} digits`,
        'error'
      );
      return;
    }
    if (step === 1 && !validatePayment()) {
      addToast(
        payment.method === 'cod'
          ? 'Please complete your payment selection'
          : 'Please fill all payment fields with valid values',
        'error'
      );
      return;
    }
    setStep((s) => s + 1);
  };

  const handlePlaceOrder = () => {
    const order = createOrder({
      items: cartItems,
      subtotal: pricing.subtotal,
      discount: pricing.discount,
      tax: pricing.tax,
      shipping: pricing.shipping,
      total: pricing.total,
      coupon: coupon?.code || null,
      address: {
        ...address,
        phone: `${address.phoneCode} ${address.phone}`,
      },
      payment: {
        method: payment.method,
        last4: payment.cardNumber
          ? sanitizeDigits(payment.cardNumber).slice(-4)
          : 'N/A',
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
              {i < step ? <Icon name="check" size={16} /> : i + 1}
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
                  <Input
                    label="Full Name"
                    name="fullName"
                    value={address.fullName}
                    onChange={handleAddressChange}
                    placeholder="Enter Your Name"
                    inputMode="text"
                    autoComplete="name"
                    required
                  />
                  <Input
                    label="Email"
                    name="email"
                    type="email"
                    value={address.email}
                    onChange={handleAddressChange}
                    placeholder="you@example.com"
                    inputMode="email"
                    autoComplete="email"
                    required
                  />

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Phone
                    </label>
                    <div className="flex gap-2">
                      <CountryCodePicker
                        countries={COUNTRY_CODES}
                        value={address.phoneCode}
                        onChange={handlePhoneCodeChange}
                      />
                      <input
                        type="tel"
                        name="phone"
                        value={address.phone}
                        onChange={handleAddressChange}
                        placeholder={'0'.repeat(activeCountry.phoneLength)}
                        inputMode="tel"
                        pattern="[0-9]*"
                        maxLength={activeCountry.phoneLength}
                        required
                        className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg outline-none text-gray-800 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      {activeCountry.phoneLength} digits required for {activeCountry.iso}
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Country
                    </label>
                    <input
                      type="text"
                      value={address.country}
                      readOnly
                      tabIndex={-1}
                      aria-readonly="true"
                      className="w-full px-4 py-2 bg-gray-100 dark:bg-gray-600 border border-gray-200 dark:border-gray-600 rounded-lg outline-none text-gray-600 dark:text-gray-300 cursor-not-allowed"
                    />
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      Auto-set from the phone country code
                    </p>
                  </div>
                </div>

                <Input
                  label="Address Line"
                  name="line1"
                  value={address.line1}
                  onChange={handleAddressChange}
                  placeholder="123 Main St, Apt 4B"
                  autoComplete="address-line1"
                  required
                />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <Input
                    label="City"
                    name="city"
                    value={address.city}
                    onChange={handleAddressChange}
                    placeholder="New York"
                    inputMode="text"
                    autoComplete="address-level2"
                    required
                  />
                  <Input
                    label="State"
                    name="state"
                    value={address.state}
                    onChange={handleAddressChange}
                    placeholder="NY"
                    inputMode="text"
                    autoComplete="address-level1"
                    required
                  />
                  <Input
                    label="ZIP"
                    name="zip"
                    value={address.zip}
                    onChange={handleAddressChange}
                    placeholder={'0'.repeat(activeCountry.zipLength)}
                    inputMode="numeric"
                    pattern="[0-9]*"
                    autoComplete="postal-code"
                    maxLength={activeCountry.zipLength}
                    required
                  />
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
                    { id: 'card', label: 'Card', icon: 'credit_card' },
                    { id: 'cod', label: 'Cash', icon: 'payments' },
                  ].map((m) => (
                    <button
                      key={m.id}
                      onClick={() => setPayment((p) => ({ ...p, method: m.id }))}
                      className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border-2 font-semibold transition ${
                        payment.method === m.id
                          ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                          : 'border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300 hover:border-blue-300'
                      }`}
                    >
                      <Icon name={m.icon} size={18} />
                      {m.label}
                    </button>
                  ))}
                </div>

                {payment.method === 'card' && (
                  <div className="space-y-4 mt-4">
                    <Input
                      label="Card Number"
                      name="cardNumber"
                      value={payment.cardNumber}
                      onChange={handlePaymentChange}
                      placeholder="1234 5678 9012 3456"
                      inputMode="numeric"
                      autoComplete="cc-number"
                      maxLength={19}
                      required
                    />
                    <Input
                      label="Name on Card"
                      name="cardName"
                      value={payment.cardName}
                      onChange={handlePaymentChange}
                      placeholder="Enter Name on Card"
                      inputMode="text"
                      autoComplete="cc-name"
                      required
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <Input
                        label="Expiry (MM/YY)"
                        name="expiry"
                        value={payment.expiry}
                        onChange={handlePaymentChange}
                        placeholder="12/26"
                        inputMode="numeric"
                        autoComplete="cc-exp"
                        maxLength={5}
                        required
                      />
                      <Input
                        label="CVV"
                        name="cvv"
                        type="password"
                        value={payment.cvv}
                        onChange={handlePaymentChange}
                        placeholder="123"
                        inputMode="numeric"
                        autoComplete="cc-csc"
                        maxLength={4}
                        required
                      />
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                      <Icon name="lock" size={14} />
                      Demo only — no real payment is processed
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
                    <p className="mt-2 flex items-center gap-1.5">
                      <Icon name="mail" size={14} filled/>
                      {address.email}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Icon name="call" size={14} filled/>
                      {address.phoneCode} {address.phone}
                    </p>
                  </div>
                </div>

                <div>
                  <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-3">
                    Payment
                  </h2>
                  <div className="text-sm text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-gray-700 p-4 rounded-xl flex items-center gap-2">
                    {payment.method === 'cod' ? (
                      <>
                        <Icon name="payments" size={18} />
                        Cash on Delivery
                      </>
                    ) : (
                      <>
                        <Icon name="credit_card" size={18} />
                        Card ending in {sanitizeDigits(payment.cardNumber).slice(-4) || '••••'}
                      </>
                    )}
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
                className="inline-flex items-center gap-1 px-6 py-2 rounded-xl font-semibold text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition disabled:opacity-40"
              >
                <Icon name="arrow_back" size={18} />
                Back
              </button>
              {step < STEPS.length - 1 ? (
                <button
                  onClick={handleNext}
                  className="inline-flex items-center gap-1 bg-blue-600 text-white px-8 py-2.5 rounded-xl font-bold hover:bg-blue-700 transition shadow-md"
                >
                  Continue
                  <Icon name="arrow_forward" size={18} />
                </button>
              ) : (
                <button
                  onClick={handlePlaceOrder}
                  className="inline-flex items-center gap-1 bg-green-600 text-white px-8 py-2.5 rounded-xl font-bold hover:bg-green-700 transition shadow-md"
                >
                  Place Order
                  <Icon name="check_circle" size={18} filled/>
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

const CountryCodePicker = ({ countries, value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [highlight, setHighlight] = useState(0);
  const wrapperRef = useRef(null);
  const searchRef = useRef(null);

  const selected =
    countries.find((c) => c.dial === value) || countries[0];

  const filtered = countries.filter((c) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      c.iso.toLowerCase().includes(q) ||
      c.code.toLowerCase().includes(q) ||
      c.dial.replace('+', '').includes(q)
    );
  });

  const [wasOpen, setWasOpen] = useState(isOpen);
  if (isOpen !== wasOpen) {
    setWasOpen(isOpen);
    if (isOpen) {
      setQuery('');
      setHighlight(0);
    }
  }

  useEffect(() => {
    if (!isOpen) return;
    const t = setTimeout(() => searchRef.current?.focus(), 30);
    return () => clearTimeout(t);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onDocClick = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, [isOpen]);

  const select = (country) => {
    onChange(country.dial);
    setIsOpen(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlight((h) => Math.min(h + 1, filtered.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlight((h) => Math.max(h - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filtered[highlight]) select(filtered[highlight]);
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  return (
    <div ref={wrapperRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        className="flex items-center gap-1.5 h-full px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg outline-none text-gray-800 dark:text-gray-100 hover:border-gray-300 dark:hover:border-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition cursor-pointer"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label="Select country code"
      >
        <span className="text-base leading-none">{selected.flag}</span>
        <span className="text-sm font-medium">{selected.dial}</span>
        <Icon name={isOpen ? 'expand_less' : 'expand_more'} size={16} className="text-gray-400" />
      </button>

      {isOpen && (
        <div className="absolute left-0 top-full mt-1 w-72 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-2xl z-50 overflow-hidden">
          <div className="flex items-center gap-2 px-3 py-2 border-b border-gray-100 dark:border-gray-700">
            <Icon name="search" size={16} className="text-gray-400" />
            <input
              ref={searchRef}
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setHighlight(0);
              }}
              onKeyDown={handleKeyDown}
              placeholder="Search country..."
              className="w-full bg-transparent outline-none text-sm text-gray-800 dark:text-gray-100 placeholder-gray-400"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                aria-label="Clear search"
              >
                <Icon name="close" size={14} />
              </button>
            )}
          </div>

          <ul role="listbox" className="max-h-64 overflow-y-auto py-1">
            {filtered.length === 0 ? (
              <li className="px-3 py-4 text-center text-sm text-gray-500 dark:text-gray-400">
                No countries found
              </li>
            ) : (
              filtered.map((c, idx) => {
                const isSelected = c.dial === value && c.iso === selected.iso;
                const isHighlighted = idx === highlight;
                return (
                  <li key={`${c.code}-${c.dial}`}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onMouseEnter={() => setHighlight(idx)}
                      onClick={() => select(c)}
                      className={`w-full flex items-center gap-3 px-3 py-2 text-left transition ${
                        isHighlighted
                          ? 'bg-blue-50 dark:bg-blue-900/20'
                          : 'hover:bg-gray-50 dark:hover:bg-gray-700'
                      }`}
                    >
                      <span className="text-xl leading-none shrink-0">{c.flag}</span>
                      <span className="flex-grow text-sm text-gray-800 dark:text-gray-100 truncate">
                        {c.iso}
                      </span>
                      <span className="text-xs font-mono text-gray-500 dark:text-gray-400 shrink-0">
                        {c.dial}
                      </span>
                      {isSelected && (
                        <Icon name="check" size={16} className="text-blue-600 dark:text-blue-400 shrink-0" />
                      )}
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Checkout;
