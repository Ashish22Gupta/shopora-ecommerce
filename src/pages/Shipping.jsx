import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import Icon from '../components/Icon';

const Shipping = () => {
  const [postalCode, setPostalCode] = useState('');
  const [estimate, setEstimate] = useState(null);
  const [isEstimating, setIsEstimating] = useState(false);

  const heroRef = useRef(null);
  const optionsRef = useRef(null);
  const tableRef = useRef(null);
  const intlRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const fadeUp = (el, delay = 0) => {
        if (!el) return;
        gsap.fromTo(
          el.children,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.1,
            duration: 0.6,
            ease: 'power3.out',
            delay,
            clearProps: 'transform,opacity',
          }
        );
      };

      fadeUp(heroRef.current, 0);
      fadeUp(optionsRef.current, 0.2);
      fadeUp(tableRef.current, 0.35);
      fadeUp(intlRef.current, 0.5);
    });
    return () => ctx.revert();
  }, []);

  const handleEstimate = (e) => {
    e.preventDefault();
    if (!postalCode.trim()) return;

    setIsEstimating(true);
    setEstimate(null);

    setTimeout(() => {
      const zip = postalCode.replace(/\D/g, '');
      const lastDigit = parseInt(zip.slice(-1)) || 5;

      let zone = 'standard';
      let days = 5;
      let label = 'Standard Shipping';

      if (lastDigit >= 8) {
        zone = 'express';
        days = 2;
        label = 'Express Delivery Available';
      } else if (lastDigit >= 5) {
        zone = 'fast';
        days = 3;
        label = 'Fast Delivery Available';
      }

      const deliveryDate = new Date();
      deliveryDate.setDate(deliveryDate.getDate() + days);

      setEstimate({
        days,
        label,
        date: deliveryDate.toLocaleDateString('en-US', {
          weekday: 'long',
          month: 'short',
          day: 'numeric',
        }),
        zone,
      });
      setIsEstimating(false);
    }, 700);
  };

  const shippingOptions = [
    {
      name: 'Standard Shipping',
      price: 'FREE',
      priceNote: 'on orders over $50',
      time: '5-7 business days',
      tracking: true,
      icon: 'inventory_2',
      highlight: false,
      features: [
        'Free on orders over $50',
        'Full tracking included',
        'Delivery to residential + commercial',
      ],
    },
    {
      name: 'Fast Shipping',
      price: '$9.99',
      priceNote: 'or FREE over $150',
      time: '2-3 business days',
      tracking: true,
      icon: 'bolt',
      highlight: true,
      badge: 'Most Popular',
      features: [
        'Priority processing',
        'Real-time tracking',
        'Insurance up to $200',
      ],
    },
    {
      name: 'Express Overnight',
      price: '$24.99',
      priceNote: 'flat rate',
      time: 'Next business day',
      tracking: true,
      icon: 'rocket_launch',
      highlight: false,
      features: [
        'Order by 2PM EST for same-day dispatch',
        'Insured up to $500',
        'Signature required',
      ],
    },
  ];

  const rateTable = [
    { region: 'United States (Domestic)', standard: '$5.99', fast: '$9.99', express: '$24.99' },
    { region: 'Canada', standard: '$12.99', fast: '$19.99', express: '$39.99' },
    { region: 'Mexico', standard: '$14.99', fast: '$24.99', express: '$49.99' },
    { region: 'United Kingdom', standard: '$16.99', fast: '$29.99', express: '$59.99' },
    { region: 'European Union', standard: '$18.99', fast: '$34.99', express: '$69.99' },
    { region: 'Australia / NZ', standard: '$19.99', fast: '$39.99', express: '$79.99' },
    { region: 'Asia (Japan, Korea, SG)', standard: '$17.99', fast: '$34.99', express: '$69.99' },
    { region: 'Rest of World', standard: '$22.99', fast: '$44.99', express: '$89.99' },
  ];

  const countries = [
    { code: 'us', region: 'United States', time: '2-5 days' },
    { code: 'ca', region: 'Canada', time: '4-7 days' },
    { code: 'gb', region: 'United Kingdom', time: '5-8 days' },
    { code: 'de', region: 'Germany', time: '6-9 days' },
    { code: 'au', region: 'Australia', time: '7-12 days' },
    { code: 'jp', region: 'Japan', time: '6-10 days' },
    { code: 'in', region: 'India', time: '8-14 days' },
  ];

  return (
    <div className="w-full pb-16">
      <section className="bg-gradient-to-br from-orange-500 via-amber-500 to-yellow-500 text-white">
        <div className="max-w-7xl mx-auto px-4 py-16 text-center">
          <div ref={heroRef}>
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-1.5 rounded-full text-sm font-medium mb-4">
              <Icon name="local_shipping" size={16} filled/>
              <span>Free Shipping Over $50</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Shipping Information
            </h1>
            <p className="text-lg text-white/90 max-w-2xl mx-auto mb-8">
              Fast, tracked, and reliable delivery — worldwide. See our
              options, rates, and delivery times.
            </p>

            <form
              onSubmit={handleEstimate}
              className="max-w-md mx-auto flex gap-2 bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm rounded-2xl p-2 shadow-xl"
            >
              <input
                type="text"
                value={postalCode}
                onChange={(e) => setPostalCode(e.target.value)}
                placeholder="Enter your postal code"
                className="flex-grow px-4 py-2.5 bg-transparent text-gray-800 dark:text-gray-100 outline-none placeholder-gray-500"
              />
              <button
                type="submit"
                disabled={isEstimating}
                className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-bold px-5 py-2.5 rounded-xl transition whitespace-nowrap text-sm"
              >
                {isEstimating ? 'Checking...' : 'Estimate'}
              </button>
            </form>

            {estimate && (
              <div className="max-w-md mx-auto mt-4 bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-lg border-2 border-white/20 text-left">
                <p className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400 font-bold mb-1">
                  Estimated Delivery
                </p>
                <p className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-1">
                  {estimate.date}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  <span className="font-semibold text-blue-600 dark:text-blue-400">
                    {estimate.label}
                  </span>{' '}
                  · {estimate.days} business days
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 mt-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-2">
            Choose Your Speed
          </h2>
          <p className="text-gray-500 dark:text-gray-400">
            Three options. Pick the one that fits your schedule.
          </p>
        </div>

        <div
          ref={optionsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {shippingOptions.map((opt, i) => (
            <div
              key={i}
              className={`relative rounded-2xl p-6 transition-all hover:-translate-y-1 ${
                opt.highlight
                  ? 'bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-xl border-2 border-blue-400'
                  : 'bg-white dark:bg-gray-800 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-lg'
              }`}
            >
              {opt.badge && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md whitespace-nowrap">
                  {opt.badge}
                </span>
              )}

              <div
                className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 ${
                  opt.highlight
                    ? 'bg-white/20 text-white'
                    : 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                }`}
              >
                <Icon name={opt.icon} size={28} filled />
              </div>

              <h3
                className={`text-xl font-bold mb-1 ${
                  opt.highlight
                    ? 'text-white'
                    : 'text-gray-800 dark:text-gray-100'
                }`}
              >
                {opt.name}
              </h3>

              <div className="flex items-baseline gap-2 mb-1">
                <span
                  className={`text-3xl font-bold ${
                    opt.highlight
                      ? 'text-white'
                      : opt.price === 'FREE'
                      ? 'text-green-600 dark:text-green-400'
                      : 'text-blue-600 dark:text-blue-400'
                  }`}
                >
                  {opt.price}
                </span>
              </div>
              <p
                className={`text-xs mb-4 ${
                  opt.highlight
                    ? 'text-white/80'
                    : 'text-gray-500 dark:text-gray-400'
                }`}
              >
                {opt.priceNote}
              </p>

              <div
                className={`flex items-center gap-1.5 text-sm font-semibold mb-4 pb-4 border-b ${
                  opt.highlight
                    ? 'text-white border-white/20'
                    : 'text-gray-800 dark:text-gray-100 border-gray-100 dark:border-gray-700'
                }`}
              >
                <Icon name="schedule" size={16} />
                {opt.time}
              </div>

              <ul className="space-y-2 mb-2">
                {opt.features.map((f, idx) => (
                  <li
                    key={idx}
                    className={`flex gap-2 text-sm ${
                      opt.highlight
                        ? 'text-white/90'
                        : 'text-gray-600 dark:text-gray-400'
                    }`}
                  >
                    <Icon
                      name="check"
                      size={16}
                      className={`shrink-0 ${opt.highlight ? 'text-white' : 'text-green-500'}`}
                    />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 mt-20">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-2">
            Shipping Rates by Region
          </h2>
          <p className="text-gray-500 dark:text-gray-400">
            Rates shown are for orders under the free-shipping threshold
          </p>
        </div>

        <div ref={tableRef}>
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden overflow-x-auto">
            <table className="w-full min-w-[600px]">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr className="text-left text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">
                  <th className="px-6 py-4">Region</th>
                  <th className="px-6 py-4">Standard (5-7 days)</th>
                  <th className="px-6 py-4">Fast (2-3 days)</th>
                  <th className="px-6 py-4">Express (1 day)</th>
                </tr>
              </thead>
              <tbody>
                {rateTable.map((row, i) => (
                  <tr
                    key={i}
                    className={`border-t border-gray-100 dark:border-gray-700 text-sm transition-colors hover:bg-blue-50/40 dark:hover:bg-blue-900/10 ${
                      i % 2 === 0 ? '' : 'bg-gray-50/50 dark:bg-gray-700/20'
                    }`}
                  >
                    <td className="px-6 py-4 font-semibold text-gray-800 dark:text-gray-100">
                      {row.region}
                    </td>
                    <td className="px-6 py-4 text-gray-700 dark:text-gray-300">
                      {row.standard}
                    </td>
                    <td className="px-6 py-4 text-gray-700 dark:text-gray-300">
                      {row.fast}
                    </td>
                    <td className="px-6 py-4 text-gray-700 dark:text-gray-300">
                      {row.express}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-xs text-gray-500 dark:text-gray-400 mt-4 text-center">
            All prices in USD. Duties and taxes may apply on international
            shipments and are the responsibility of the customer.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div ref={intlRef}>
            <span className="inline-flex items-center gap-1.5 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-xs font-bold px-3 py-1 rounded-full mb-4">
              <Icon name="public" size={14} />
              GLOBAL SHIPPING
            </span>
            <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-4">
              We Ship Worldwide
            </h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
              Shopora delivers to over <strong>50 countries</strong> across
              North America, Europe, Asia-Pacific, and beyond. Every
              international shipment comes with:
            </p>

            <ul className="space-y-4">
              {[
                {
                  icon: 'shield',
                  title: 'Full Insurance',
                  desc: 'Coverage up to $500 on every international parcel.',
                },
                {
                  icon: 'location_on',
                  title: 'Real-Time Tracking',
                  desc: 'Track your package door-to-door with a single link.',
                },
                {
                  icon: 'currency_exchange',
                  title: 'Auto Currency Conversion',
                  desc: 'Prices shown in your local currency at checkout.',
                },
                {
                  icon: 'call',
                  title: 'Dedicated Support',
                  desc: 'Multilingual support via email and live chat.',
                },
              ].map((item, i) => (
                <li key={i} className="flex gap-4">
                  <div className="shrink-0 w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                    <Icon name={item.icon} size={22} filled />
                  </div>
                  <div>
                    <p className="font-bold text-gray-800 dark:text-gray-100">
                      {item.title}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {item.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-3xl p-8 border border-blue-100 dark:border-blue-900/40">
            <div className="space-y-4">
              {countries.map((c, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between bg-white dark:bg-gray-800 rounded-xl px-4 py-3 shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={`https://flagcdn.com/w40/${c.code}.png`}
                      srcSet={`https://flagcdn.com/w80/${c.code}.png 2x`}
                      alt={c.region}
                      className="w-7 h-5 object-cover rounded-sm shadow-sm"
                      loading="lazy"
                    />
                    <span className="font-medium text-gray-800 dark:text-gray-100 text-sm">
                      {c.region}
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-3 py-1 rounded-full">
                    {c.time}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 mt-20">
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 p-8 md:p-10">
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 mb-4">
              <Icon name="inventory_2" size={28} filled />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2">
              Track Your Order
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm max-w-md mx-auto">
              Already placed an order? Check real-time updates from dispatch
              to delivery.
            </p>
          </div>
          <div className="text-center">
            <Link
              to="/orders"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-xl transition shadow-md hover:shadow-lg"
            >
              Go to My Orders
              <Icon name="arrow_forward" size={20} />
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 mt-16">
        <div className="bg-gradient-to-br from-orange-500 via-amber-500 to-yellow-500 rounded-3xl p-8 md:p-12 text-center text-white shadow-xl">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">
            Questions about shipping?
          </h2>
          <p className="text-white/90 mb-6 max-w-xl mx-auto">
            Our support team is available 24/7 to help with anything from
            tracking to customs paperwork.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/contact"
              className="bg-white text-orange-600 font-bold px-6 py-3 rounded-xl hover:bg-gray-100 transition shadow-md"
            >
              Contact Support
            </Link>
            <Link
              to="/returns"
              className="bg-white/10 backdrop-blur-sm border-2 border-white/40 text-white font-bold px-6 py-3 rounded-xl hover:bg-white/20 transition"
            >
              View Return Policy
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Shipping;