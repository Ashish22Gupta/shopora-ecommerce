import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { useToast } from '../context/ToastContext';
import Icon from '../components/Icon';

const Contact = () => {
  const { addToast } = useToast();
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const heroRef = useRef(null);
  const cardsRef = useRef(null);
  const formRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (heroRef.current) {
        gsap.fromTo(
          heroRef.current.children,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.1,
            duration: 0.6,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        );
      }

      if (cardsRef.current) {
        gsap.fromTo(
          cardsRef.current.children,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.1,
            duration: 0.6,
            ease: 'power3.out',
            delay: 0.2,
            clearProps: 'transform,opacity',
          }
        );
      }

      if (formRef.current) {
        gsap.fromTo(
          formRef.current,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power3.out',
            delay: 0.4,
            clearProps: 'transform,opacity',
          }
        );
      }
    });
    return () => ctx.revert();
  }, []);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      addToast('Please fill in all required fields', 'error');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      addToast('Please enter a valid email address', 'error');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      addToast("Message sent! We'll get back to you within 24 hours.", 'success');
      setForm({ name: '', email: '', subject: '', message: '' });
      setIsSubmitting(false);
    }, 800);
  };

  const contactMethods = [
    {
      icon: <Icon name="mail" size={24} filled/>,
      title: 'Email Us',
      value: 'support@shopora.com',
      subtitle: 'We reply within 24 hours',
      href: 'mailto:support@shopora.com',
      color: 'from-blue-500 to-blue-600',
      hover: 'hover:border-blue-400 dark:hover:border-blue-500',
    },
    {
      icon: <Icon name="call" size={24} filled/>,
      title: 'Call Us',
      value: '+1 (555) 123-4567',
      subtitle: 'Mon-Fri, 9AM-6PM EST',
      href: 'tel:+15551234567',
      color: 'from-green-500 to-emerald-600',
      hover: 'hover:border-green-400 dark:hover:border-green-500',
    },
    {
      icon: <Icon name="chat" size={24} filled />,
      title: 'WhatsApp',
      value: 'Chat with us',
      subtitle: 'Instant replies',
      href: 'https://wa.me/15551234567',
      color: 'from-emerald-500 to-green-600',
      hover: 'hover:border-emerald-400 dark:hover:border-emerald-500',
    },
  ];

  const faqs = [
    {
      q: 'How long does shipping take?',
      a: 'Standard shipping takes 5-7 business days. Express shipping is 2-3 business days.',
    },
    {
      q: 'What is your return policy?',
      a: 'We offer a 30-day return policy on all unused items in original packaging.',
    },
    {
      q: 'Do you ship internationally?',
      a: 'Yes, we ship to over 50 countries worldwide. Shipping cost calculated at checkout.',
    },
  ];

  return (
    <div className="w-full pb-16">
      <section className="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 text-white">
        <div className="max-w-7xl mx-auto px-4 py-16 text-center">
          <div ref={heroRef}>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Get in Touch
            </h1>
            <p className="text-lg text-white/90 max-w-2xl mx-auto">
              Have a question, feedback, or need help with an order? Our team
              is here to help you 24/7.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 -mt-10">
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {contactMethods.map((m, i) => (
            <a
              key={i}
              href={m.href}
              target={m.href.startsWith('http') ? '_blank' : undefined}
              rel={m.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className={`bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border-2 border-transparent ${m.hover} transition-all hover:-translate-y-1 hover:shadow-xl group`}
            >
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${m.color} text-white flex items-center justify-center mb-4 shadow-md group-hover:scale-110 transition-transform`}
              >
                {m.icon}
              </div>
              <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-1">
                {m.title}
              </h3>
              <p className="text-gray-700 dark:text-gray-300 font-medium mb-1">
                {m.value}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {m.subtitle}
              </p>
            </a>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div ref={formRef} className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 md:p-8">
              <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2">
                Send us a Message
              </h2>
              <p className="text-gray-500 dark:text-gray-400 mb-6 text-sm">
                Fill out the form and we'll respond within 24 hours.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Your Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Enter Your Name"
                      required
                      className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl outline-none text-gray-800 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      required
                      className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl outline-none text-gray-800 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Subject
                  </label>
                  <select
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl outline-none text-gray-800 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition cursor-pointer"
                  >
                    <option value="">Choose a topic...</option>
                    <option value="order">Order Issue</option>
                    <option value="return">Return & Refund</option>
                    <option value="shipping">Shipping Question</option>
                    <option value="product">Product Inquiry</option>
                    <option value="feedback">Feedback</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows="6"
                    placeholder="Tell us how we can help..."
                    required
                    className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl outline-none text-gray-800 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-3 rounded-xl transition shadow-md hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <Icon name="progress_activity" size={20} className="animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Icon name="send" size={20} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
              <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-4 flex items-center gap-2">
                <Icon name="location_on" size={20} className="text-blue-500" filled/>
                Our Office
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                Shopora HQ
                <br />
                123 Market Street
                <br />
                Suite 400
                <br />
                San Francisco, CA 94103
                <br />
                United States
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
              <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-4 flex items-center gap-2">
                <Icon name="schedule" size={20} className="text-blue-500" filled/>
                Business Hours
              </h3>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                <li className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span className="font-semibold">9AM - 6PM</span>
                </li>
                <li className="flex justify-between">
                  <span>Saturday</span>
                  <span className="font-semibold">10AM - 4PM</span>
                </li>
                <li className="flex justify-between">
                  <span>Sunday</span>
                  <span className="font-semibold text-red-500">Closed</span>
                </li>
              </ul>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                All times in Eastern Standard Time (EST)
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl border border-blue-100 dark:border-blue-900/40 p-6">
              <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-4">
                Quick Answers
              </h3>
              <div className="space-y-4">
                {faqs.map((faq, i) => (
                  <div key={i} className="border-b border-blue-100 dark:border-blue-900/40 pb-3 last:border-0 last:pb-0">
                    <p className="font-semibold text-sm text-gray-800 dark:text-gray-100 mb-1">
                      {faq.q}
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
              <Link
                to="/returns"
                className="inline-flex items-center gap-1 mt-4 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline"
              >
                See all FAQs
                <Icon name="arrow_forward" size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
