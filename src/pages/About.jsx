import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';

const About = () => {
  const heroRef = useRef(null);
  const storyRef = useRef(null);
  const statsRef = useRef(null);
  const valuesRef = useRef(null);
  const teamRef = useRef(null);
  const timelineRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const fadeUp = (el, delay = 0, stagger = 0.1) => {
        if (!el) return;
        gsap.fromTo(
          el.children,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger,
            duration: 0.6,
            ease: 'power3.out',
            delay,
            clearProps: 'transform,opacity',
          }
        );
      };

      fadeUp(heroRef.current, 0);
      fadeUp(storyRef.current, 0.1);
      fadeUp(statsRef.current, 0.2, 0.08);
      fadeUp(valuesRef.current, 0.3);
      fadeUp(timelineRef.current, 0.4, 0.12);
      fadeUp(teamRef.current, 0.5);
    });
    return () => ctx.revert();
  }, []);

  const stats = [
    { value: '50K+', label: 'Happy Customers', icon: '😊' },
    { value: '50+', label: 'Countries Served', icon: '🌍' },
    { value: '10K+', label: 'Products Available', icon: '📦' },
    { value: '4.9', label: 'Average Rating', icon: '⭐' },
  ];

  const values = [
    {
      title: 'Customer First',
      desc: 'Every decision starts with one question: does this make our customer\'s life better?',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
      color: 'from-red-500 to-pink-600',
    },
    {
      title: 'Radical Transparency',
      desc: 'No hidden fees, no fine print. What you see is exactly what you get.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
      ),
      color: 'from-blue-500 to-indigo-600',
    },
    {
      title: 'Sustainability',
      desc: 'Eco-friendly packaging, carbon-neutral shipping, and a tree planted with every order.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: 'from-emerald-500 to-teal-600',
    },
    {
      title: 'Obsessive Quality',
      desc: 'We personally test every product before it reaches your doorstep.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      color: 'from-purple-500 to-violet-600',
    },
  ];

  const milestones = [
    {
      year: '2019',
      title: 'The Idea',
      desc: 'Founded in a small San Francisco apartment with one laptop and a big dream.',
    },
    {
      year: '2020',
      title: 'First 1,000 Customers',
      desc: 'Word of mouth grew our tiny store into a real business.',
    },
    {
      year: '2021',
      title: 'Went International',
      desc: 'Started shipping to Canada, UK, and Australia.',
    },
    {
      year: '2022',
      title: '10,000 Products',
      desc: 'Expanded our catalog across every major category.',
    },
    {
      year: '2023',
      title: 'Carbon Neutral',
      desc: 'Offset 100% of shipping emissions and switched to eco-packaging.',
    },
    {
      year: '2024',
      title: '50,000 Customers',
      desc: 'Reached 50K happy customers across 50+ countries.',
    },
  ];

  const team = [
    {
      name: 'Ashish Gupta',
      role: 'Founder & CEO',
      bio: 'Former product lead at a Fortune 500. Believes great shopping should feel like a conversation, not a transaction.',
      initials: 'SC',
      color: 'from-blue-500 to-indigo-600',
    },
    {
      name: 'Marcus Rivera',
      role: 'Head of Operations',
      bio: 'Logistics wizard. Ensures every package arrives on time, in perfect condition.',
      initials: 'MR',
      color: 'from-emerald-500 to-teal-600',
    },
    {
      name: 'Priya Sharma',
      role: 'Head of Customer Experience',
      bio: 'Leads our 24/7 support team. Obsessed with turning every problem into a happy ending.',
      initials: 'PS',
      color: 'from-pink-500 to-rose-600',
    },
    {
      name: 'David Kim',
      role: 'Head of Product',
      bio: 'Curates every item we sell. If it doesn\'t pass his test, it doesn\'t make the catalog.',
      initials: 'DK',
      color: 'from-purple-500 to-violet-600',
    },
  ];

  return (
    <div className="w-full pb-16">
      <section className="relative overflow-hidden bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-700 text-white">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-pink-400/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

        <div className="relative max-w-7xl mx-auto px-4 py-20 text-center">
          <div ref={heroRef}>
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-1.5 rounded-full text-sm font-medium mb-4">
              <span>✨</span>
              <span>Since 2019</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-5 leading-tight">
              Shopping, Reimagined.
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
              We started Shopora to prove that online shopping could be
              <strong className="text-white"> beautiful, honest, and human</strong> — all at once.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 mt-20">
        <div ref={storyRef} className="grid grid-cols-1 md:grid-cols-5 gap-8 items-center">
          <div className="md:col-span-2">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-3xl rotate-3" />
              <div className="relative bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-lg">
                <div className="text-6xl mb-4">💡</div>
                <p className="text-sm text-gray-500 dark:text-gray-400 italic">
                  "The best shopping experiences feel like a friend
                  recommending something they love."
                </p>
                <p className="mt-4 font-bold text-gray-800 dark:text-gray-100">
                  — Ashish Gupta, Founder
                </p>
              </div>
            </div>
          </div>

          <div className="md:col-span-3">
            <span className="inline-block bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 text-xs font-bold px-3 py-1 rounded-full mb-4">
              OUR STORY
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-gray-100 mb-5">
              From a tiny apartment to 50 countries
            </h2>
            <div className="space-y-4 text-gray-600 dark:text-gray-400 leading-relaxed">
              <p>
                In 2019, Ashish Gupta was tired of shopping online. Every site
                felt the same: cluttered, impersonal, and more focused on ads
                than on the actual products.
              </p>
              <p>
                So she built the store she wanted to shop at — one that feels
                <strong className="text-gray-800 dark:text-gray-100"> curated, honest, and delightful</strong>.
                Starting with just 12 products and a lot of late nights,
                Shopora was born.
              </p>
              <p>
                Five years later, we've shipped over <strong className="text-gray-800 dark:text-gray-100">2 million orders</strong>{' '}
                to 50+ countries. But we're still the same small team with the
                same obsession: making every purchase feel special.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 mt-20">
        <div
          ref={statsRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
        >
          {stats.map((stat, i) => (
            <div
              key={i}
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 text-center shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-lg hover:-translate-y-1 transition-all"
            >
              <div className="text-4xl mb-2">{stat.icon}</div>
              <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {stat.value}
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 mt-20">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-gray-100 mb-2">
            What We Stand For
          </h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
            Four principles that guide every decision we make
          </p>
        </div>

        <div
          ref={valuesRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {values.map((v, i) => (
            <div
              key={i}
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-lg hover:-translate-y-1 transition-all"
            >
              <div
                className={`w-14 h-14 rounded-xl bg-gradient-to-br ${v.color} text-white flex items-center justify-center mb-4 shadow-md`}
              >
                {v.icon}
              </div>
              <h3 className="font-bold text-gray-800 dark:text-gray-100 mb-2">
                {v.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                {v.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 mt-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-gray-100 mb-2">
            Our Journey
          </h2>
          <p className="text-gray-500 dark:text-gray-400">
            Milestones that shaped Shopora
          </p>
        </div>

        <div ref={timelineRef} className="relative">
          <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-2 bottom-2 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 dark:opacity-50" />

          <div className="space-y-8 md:space-y-12">
            {milestones.map((m, i) => {
              const isLeft = i % 2 === 0;
              return (
                <div
                  key={i}
                  className={`relative flex items-start gap-6 md:gap-0 ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className={`flex-1 pl-12 md:pl-0 ${isLeft ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                    <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 inline-block text-left max-w-sm hover:shadow-md transition-shadow">
                      <span className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs font-bold px-3 py-1 rounded-full mb-2">
                        {m.year}
                      </span>
                      <h3 className="font-bold text-gray-800 dark:text-gray-100 mb-1">
                        {m.title}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                        {m.desc}
                      </p>
                    </div>
                  </div>

                  <div className="absolute left-4 md:static md:left-auto md:translate-x-0 -translate-x-1/2 md:-translate-x-0 top-6 md:top-0 md:flex md:items-center md:justify-center">
                    <div className="relative w-5 h-5 md:w-6 md:h-6 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 border-4 border-white dark:border-gray-900 shadow-md z-10 md:absolute md:left-1/2 md:-translate-x-1/2" />
                  </div>

                  <div className="hidden md:block flex-1" />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 mt-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-gray-100 mb-2">
            Meet the Team
          </h2>
          <p className="text-gray-500 dark:text-gray-400">
            Real humans behind every order
          </p>
        </div>

        <div
          ref={teamRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {team.map((member, i) => (
            <div
              key={i}
              className="group bg-white dark:bg-gray-800 rounded-2xl p-6 text-center shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-lg hover:-translate-y-1 transition-all"
            >
              <div
                className={`w-20 h-20 mx-auto rounded-full bg-gradient-to-br ${member.color} text-white flex items-center justify-center text-2xl font-bold mb-4 shadow-lg group-hover:scale-110 transition-transform`}
              >
                {member.initials}
              </div>
              <h3 className="font-bold text-gray-800 dark:text-gray-100 text-lg">
                {member.name}
              </h3>
              <p className="text-sm text-blue-600 dark:text-blue-400 font-medium mb-3">
                {member.role}
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                {member.bio}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 mt-20">
        <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 rounded-3xl p-8 md:p-12 text-center text-white shadow-xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="relative">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">
              Ready to shop with us?
            </h2>
            <p className="text-white/90 mb-6 max-w-xl mx-auto">
              Join 50,000+ happy customers who trust Shopora for honest
              prices, fast shipping, and delightful surprises.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                to="/products"
                className="bg-white text-blue-600 font-bold px-6 py-3 rounded-xl hover:bg-gray-100 transition shadow-md"
              >
                Browse Products
              </Link>
              <Link
                to="/contact"
                className="bg-white/10 backdrop-blur-sm border-2 border-white/40 text-white font-bold px-6 py-3 rounded-xl hover:bg-white/20 transition"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;