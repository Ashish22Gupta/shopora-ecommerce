import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Icon from '../components/Icon';
import ReturnEligibleItems from '../components/ReturnEligibleItems';

gsap.registerPlugin(ScrollTrigger);

const Returns = () => {
  const [openFaq, setOpenFaq] = useState(0);

  const heroRef = useRef(null);
  const stepsRef = useRef(null);
  const policyRef = useRef(null);
  const faqRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (heroRef.current) {
        gsap.fromTo(
          heroRef.current.children,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.1, duration: 0.6, ease: 'power3.out', clearProps: 'transform,opacity' }
        );
      }

      if (stepsRef.current) {
        const cards = stepsRef.current.querySelectorAll('[data-step-card]');
        const line = stepsRef.current.querySelector('[data-steps-line]');

        if (line) {
          gsap.fromTo(
            line,
            { scaleX: 0, transformOrigin: 'left center' },
            {
              scaleX: 1,
              duration: 0.8,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: stepsRef.current,
                start: 'top 75%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }

        cards.forEach((card, i) => {
          const numCircle = card.querySelector('[data-step-num]');
          const iconBox = card.querySelector('[data-step-icon]');

          gsap.fromTo(
            card,
            { y: 60, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              ease: 'power3.out',
              delay: i * 0.15,
              scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none reverse',
              },
            }
          );

          if (numCircle) {
            gsap.fromTo(
              numCircle,
              { scale: 0, rotate: -90 },
              {
                scale: 1,
                rotate: 0,
                duration: 0.5,
                ease: 'back.out(2)',
                delay: i * 0.15 + 0.2,
                scrollTrigger: {
                  trigger: card,
                  start: 'top 85%',
                  toggleActions: 'play none none reverse',
                },
              }
            );
          }

          if (iconBox) {
            gsap.fromTo(
              iconBox,
              { scale: 0.4, opacity: 0 },
              {
                scale: 1,
                opacity: 1,
                duration: 0.45,
                ease: 'back.out(1.7)',
                delay: i * 0.15 + 0.35,
                scrollTrigger: {
                  trigger: card,
                  start: 'top 85%',
                  toggleActions: 'play none none reverse',
                },
              }
            );
          }
        });
      }

      if (policyRef.current) {
        gsap.fromTo(
          policyRef.current,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: policyRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
      if (faqRef.current) {
        gsap.fromTo(
          faqRef.current,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: faqRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    });

    return () => {
      ctx.revert();
    };
  }, []);

  const steps = [
    {
      num: '1',
      title: 'Start Your Return',
      desc: 'Go to your Orders page and click "Return Item" on the order you want to return. Choose a reason and print the prepaid shipping label.',
      icon: 'description',
    },
    {
      num: '2',
      title: 'Pack & Ship',
      desc: 'Place the item(s) in the original packaging (or any sturdy box). Attach the prepaid label and drop it at any authorized carrier location.',
      icon: 'inventory_2',
    },
    {
      num: '3',
      title: 'Get Refunded',
      desc: 'Once we receive and inspect your return, your refund will be processed to the original payment method within 3-5 business days.',
      icon: 'payments',
    },
  ];

  const policyItems = [
    {
      title: '30-Day Return Window',
      desc: 'Return any item within 30 days of delivery for a full refund.',
      icon: 'event',
    },
    {
      title: 'Free Return Shipping',
      desc: 'We provide a prepaid shipping label for all eligible returns.',
      icon: 'local_shipping',
    },
    {
      title: 'Full Refund',
      desc: 'Refunds issued to your original payment method within 3-5 business days.',
      icon: 'payments',
    },
    {
      title: 'Original Condition',
      desc: 'Items must be unused, unworn, with tags attached and in original packaging.',
      icon: 'inventory_2',
    },
    {
      title: 'Non-Returnable Items',
      desc: 'Gift cards, downloadable software, and personal care items cannot be returned.',
      icon: 'block',
    },
    {
      title: 'Damaged on Arrival',
      desc: 'If your item arrives damaged, contact us within 48 hours for a replacement.',
      icon: 'warning',
    },
  ];

  const faqs = [
    {
      q: 'How long do I have to return an item?',
      a: 'You have 30 calendar days from the delivery date to initiate a return. After 30 days, we unfortunately cannot accept returns or offer refunds.',
    },
    {
      q: 'How long will it take to receive my refund?',
      a: 'Once we receive your return at our warehouse, inspection takes 1-2 business days. The refund itself takes 3-5 business days to appear on your bank statement, depending on your card issuer.',
    },
    {
      q: 'Do I have to pay for return shipping?',
      a: 'No! We cover the cost of return shipping on all eligible returns within the US. For international returns, a $9.99 flat fee is deducted from your refund.',
    },
    {
      q: 'Can I exchange an item instead of returning it?',
      a: 'Yes! Instead of a refund, you can choose an exchange for a different size, color, or variant at no extra cost. Select "Exchange" during the return process.',
    },
    {
      q: 'What if my item was damaged during shipping?',
      a: "Please contact us within 48 hours of delivery at support@shopora.com with photos of the damaged item and packaging. We'll send a replacement immediately at no cost.",
    },
    {
      q: 'Are sale items returnable?',
      a: 'Yes, items purchased during sales (including Black Friday and seasonal events) are returnable under the same 30-day policy. The refund is issued for the price you actually paid.',
    },
    {
      q: 'Can I return an item bought as a gift?',
      a: 'Gift returns are eligible for store credit equal to the purchase price. The refund cannot go back to the original payment method unless you have the receipt.',
    },
    {
      q: 'Where do I check the status of my return?',
      a: 'Go to Orders → click the relevant order → scroll to the Returns section to see live tracking of your return package and refund status.',
    },
  ];

  return (
    <div className="w-full pb-16">
      <section className="bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-600 text-white">
        <div className="max-w-7xl mx-auto px-4 py-16 text-center">
          <div ref={heroRef}>
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-1.5 rounded-full text-sm font-medium mb-4">
              <Icon name="autorenew" size={16} />
              <span>30-Day Hassle-Free Returns</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Returns & Refunds
            </h1>
            <p className="text-lg text-white/90 max-w-2xl mx-auto">
              Not satisfied with your purchase? Return it within 30 days for
              a full refund — no questions asked.
            </p>
          </div>
        </div>
      </section>

      <ReturnEligibleItems />

      <section className="max-w-7xl mx-auto px-4 mt-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-2">
            How Returns Work
          </h2>
          <p className="text-gray-500 dark:text-gray-400">
            Three simple steps to get your money back
          </p>
        </div>

        <div ref={stepsRef} className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          <div
            data-steps-line
            className="hidden md:block absolute top-14 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-blue-200 via-blue-400 to-blue-200 dark:from-blue-900 dark:via-blue-600 dark:to-blue-900 z-0 origin-left"
          />

          {steps.map((step) => (
            <div
              key={step.num}
              data-step-card
              className="relative bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 text-center hover:shadow-lg transition-shadow z-10"
            >
              <div
                data-step-num
                className="w-14 h-14 mx-auto mb-4 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xl shadow-lg"
              >
                {step.num}
              </div>
              <div
                data-step-icon
                className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 mb-4"
              >
                <Icon name={step.icon} size={26} filled />
              </div>
              <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
            Already have an order?
          </p>
          <Link
            to="/orders"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-xl transition shadow-md hover:shadow-lg"
          >
            <Icon name="autorenew" size={20} />
            Start Return or Replacement
          </Link>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 mt-20">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-2">
            Return Policy
          </h2>
          <p className="text-gray-500 dark:text-gray-400">
            Everything you need to know before you send it back
          </p>
        </div>

        <div
          ref={policyRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {policyItems.map((item, i) => (
            <div
              key={i}
              className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md hover:-translate-y-1 transition-all"
            >
              <Icon
                name={item.icon}
                size={32}
                filled
                className="mb-3 text-blue-600 dark:text-blue-400"
              />
              <h3 className="font-bold text-gray-800 dark:text-gray-100 mb-1">
                {item.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 mt-16">
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-900/40 rounded-2xl p-6 md:p-8">
          <div className="flex items-start gap-4">
            <div className="shrink-0 w-12 h-12 rounded-full bg-yellow-400 dark:bg-yellow-600 flex items-center justify-center text-white">
              <Icon name="warning" size={26} filled />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-3">
                Important Exceptions
              </h3>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                <li className="flex gap-2">
                  <span className="text-yellow-600 dark:text-yellow-400">•</span>
                  <span>Items marked as <strong>"Final Sale"</strong> cannot be returned or exchanged.</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-yellow-600 dark:text-yellow-400">•</span>
                  <span>Returned items must be in <strong>original condition</strong> — unused, unwashed, with all tags and packaging intact.</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-yellow-600 dark:text-yellow-400">•</span>
                  <span>Custom or personalized products are <strong>non-refundable</strong> unless defective.</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-yellow-600 dark:text-yellow-400">•</span>
                  <span>We reserve the right to refuse returns that don't meet our quality standards.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 mt-20">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-2">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-500 dark:text-gray-400">
            Can't find your answer? <Link to="/contact" className="text-blue-600 dark:text-blue-400 font-medium hover:underline">Contact us</Link>
          </p>
        </div>

        <div ref={faqRef} className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = openFaq === i;
            return (
              <div
                key={i}
                className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden transition-shadow hover:shadow-md"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? -1 : i)}
                  className="w-full flex items-center justify-between gap-4 p-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-semibold text-gray-800 dark:text-gray-100 pr-4">
                    {faq.q}
                  </span>
                  <span
                    className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300 ${
                      isOpen
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
                    }`}
                  >
                    <Icon name={isOpen ? 'remove' : 'add'} size={18} />
                  </span>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <p className="px-5 pb-5 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 mt-16">
        <div className="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 rounded-3xl p-8 md:p-12 text-center text-white shadow-xl">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">
            Still have questions?
          </h2>
          <p className="text-white/90 mb-6 max-w-xl mx-auto">
            Our friendly support team is here to help you with your return,
            exchange, or refund.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/contact"
              className="bg-white text-blue-600 font-bold px-6 py-3 rounded-xl hover:bg-gray-100 transition shadow-md"
            >
              Contact Support
            </Link>
            <Link
              to="/orders"
              className="bg-white/10 backdrop-blur-sm border-2 border-white/40 text-white font-bold px-6 py-3 rounded-xl hover:bg-white/20 transition"
            >
              View My Orders
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Returns;