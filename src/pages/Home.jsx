import { useEffect, useRef, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { useProducts } from '../context/ProductContext';
import { useRecentlyViewed } from '../context/RecentlyViewedContext';
import { getDiscount } from '../data/products';
import { useCoupons } from '../context/CouponContext';
import Icon from '../components/Icon';

const slides = [
  {
    title: 'Mega Electronics Sale',
    subtitle: 'Up to 70% OFF on headphones, watches & more',
    cta: 'Shop Electronics',
    to: '/products?cat=Electronics',
    bg: 'from-blue-600 via-indigo-600 to-purple-700',
    image: '/images/hero-electronics.png',
  },
  {
    title: 'Fashion Fiesta',
    subtitle: 'Trendy styles starting at just $19.99',
    cta: 'Explore Fashion',
    to: '/products?cat=Clothing',
    bg: 'from-pink-500 via-rose-500 to-orange-500',
    image: '/images/hero-fashion.png',
  },
  {
    title: 'Home Essentials',
    subtitle: 'Cozy up your space — flat 40% OFF',
    cta: 'Shop Home',
    to: `/products?cat=${encodeURIComponent('Home & Kitchen')}`,
    bg: 'from-emerald-500 via-teal-500 to-cyan-600',
    image: '/images/hero-home.png',
  },
];

const SLIDE_DURATION = 5000;
const ANIM_DURATION = 0.7;

const HeroCarousel = () => {
  const [current, setCurrent] = useState(0);
  const [displayed, setDisplayed] = useState(0);
  const isAnimating = useRef(false);
  const slideRef = useRef(null);
  const bgRef = useRef(null);
  const timerRef = useRef(null);

  const goToSlide = useCallback(
    (next) => {
      if (isAnimating.current || next === displayed) return;
      isAnimating.current = true;

      const content = slideRef.current?.querySelectorAll('[data-anim]');
      const tl = gsap.timeline({
        onComplete: () => {
          isAnimating.current = false;
        },
      });

      if (content?.length) {
        tl.to(content, {
          y: -20,
          opacity: 0,
          duration: 0.35,
          stagger: 0.05,
          ease: 'power2.in',
        });
      }

      if (bgRef.current) {
        tl.to(
          bgRef.current,
          { opacity: 0.4, duration: 0.35, ease: 'power2.inOut' },
          '<'
        );
      }

      tl.add(() => {
        setDisplayed(next);
      });

      tl.add(() => {
        const newContent = slideRef.current?.querySelectorAll('[data-anim]');
        if (newContent?.length) {
          gsap.fromTo(
            newContent,
            { y: 30, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: ANIM_DURATION,
              stagger: 0.08,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            }
          );
        }
        if (bgRef.current) {
          gsap.to(bgRef.current, {
            opacity: 1,
            duration: ANIM_DURATION,
            ease: 'power2.out',
          });
        }
      });
    },
    [displayed]
  );

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length);
    }, SLIDE_DURATION);
    return () => clearInterval(timerRef.current);
  }, []);

  useEffect(() => {
    if (current === displayed) return;
    goToSlide(current);
  }, [current, displayed, goToSlide]);

  useEffect(() => {
    const content = slideRef.current?.querySelectorAll('[data-anim]');
    if (content?.length) {
      gsap.fromTo(
        content,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          delay: 0.15,
          clearProps: 'transform,opacity',
        }
      );
    }
  }, []);

  useEffect(() => {
    if (!bgRef.current) return;
    const img = bgRef.current.querySelector('img');
    if (!img) return;
    const tween = gsap.to(img, {
      y: -12,
      duration: 2.2,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
    });
    return () => tween.kill();
  }, [displayed]);

  const slide = slides[displayed];

  return (
    <div className="relative w-full max-w-7xl mx-auto px-4 mt-6">
      <div
        ref={bgRef}
        className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${slide.bg} text-white p-8 md:p-14 min-h-[280px] md:min-h-[340px] flex items-center transition-colors duration-500`}
      >
        <div ref={slideRef} className="relative z-10 max-w-lg">
          <h1
            data-anim
            className="text-3xl md:text-5xl font-bold mb-3 leading-tight"
          >
            {slide.title}
          </h1>
          <p
            data-anim
            className="text-base md:text-lg text-white/90 mb-6"
          >
            {slide.subtitle}
          </p>
          <Link
            data-anim
            to={slide.to}
            className="inline-block bg-white text-gray-900 font-bold px-6 py-3 rounded-xl hover:bg-gray-100 hover:scale-105 active:scale-95 transition shadow-lg"
          >
            {slide.cta} →
          </Link>
        </div>

        <div data-anim className="absolute right-2 md:right-8 top-1/2 -translate-y-1/2 hidden sm:block pointer-events-none">
          <img
            src={slide.image}
            alt={slide.title}
            className="h-40 md:h-64 w-auto object-contain drop-shadow-2xl"
            loading="eager"
          />
        </div>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === current
                  ? 'w-8 bg-white'
                  : 'w-2 bg-white/50 hover:bg-white/70'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

const categoryIcons = {
  Electronics: 'headphones',
  Accessories: 'backpack',
  Clothing: 'checkroom',
  'Home & Kitchen': 'chair',
  Uncategorized: 'inventory_2',
};

const CategoryTiles = () => {
  const { products } = useProducts();
  const ref = useRef(null);

  const categories = Array.from(
    new Set(products.map((p) => p.category).filter(Boolean))
  ).slice(0, 6);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current.children,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          duration: 0.5,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }
      );
    }, ref);
    return () => ctx.revert();
  }, [categories.length]);

  return (
    <section className="w-full max-w-7xl mx-auto px-4 mt-12">
      <div className="flex items-end justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
          Shop by Category
        </h2>
        <Link
          to="/products"
          className="text-blue-600 dark:text-blue-400 text-sm font-medium hover:underline"
        >
          See all →
        </Link>
      </div>

      <div
        ref={ref}
        className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 md:gap-4"
      >
        {categories.map((cat) => (
          <Link
            key={cat}
            to={`/products?cat=${encodeURIComponent(cat)}`}
            className="bg-white dark:bg-gray-800 rounded-2xl p-4 text-center hover:shadow-lg hover:-translate-y-1 transition-all border border-gray-100 dark:border-gray-700"
          >
            <Icon
              name={categoryIcons[cat] || 'inventory_2'}
              size={36}
              className="mx-auto mb-2 text-blue-600 dark:text-blue-400"
              filled
            />
            <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">
              {cat}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
};

const MiniProductCard = ({ product }) => {
  const discount = getDiscount(product);
  return (
    <Link
      to={`/products/${product.id}`}
      className="group bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all border border-gray-100 dark:border-gray-700 flex flex-col"
    >
      <div className="relative h-40 bg-gray-100 dark:bg-gray-700 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {discount > 0 && (
          <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
            -{discount}%
          </span>
        )}
      </div>
      <div className="p-3 flex flex-col flex-grow">
        <p className="text-sm font-medium text-gray-800 dark:text-gray-100 line-clamp-2 mb-1 min-h-[2.5rem]">
          {product.name}
        </p>
        <div className="flex items-baseline gap-1.5 mt-auto">
          <span className="text-base font-bold text-gray-900 dark:text-gray-100">
            ${product.price}
          </span>
          {discount > 0 && (
            <span className="text-xs text-gray-400 line-through">
              ${product.originalPrice}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
};

const DealsRow = () => {
  const { products } = useProducts();
  const innerRef = useRef(null);

  const deals = products
    .filter((p) => getDiscount(p) > 0)
    .sort((a, b) => getDiscount(b) - getDiscount(a))
    .slice(0, 8);

  useEffect(() => {
    if (!innerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        innerRef.current.children,
        { x: 40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          stagger: 0.06,
          duration: 0.5,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }
      );
    }, innerRef);
    return () => ctx.revert();
  }, [deals.length]);

  if (deals.length === 0) return null;

  return (
    <section className="w-full max-w-7xl mx-auto px-4 mt-12">
      <div className="flex items-end justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
          <Icon name="local_fire_department" size={24} className="inline mr-1 text-orange-500" /> Deals of the Day
        </h2>
        <Link
          to="/products"
          className="text-blue-600 dark:text-blue-400 text-sm font-medium hover:underline"
        >
          See all →
        </Link>
      </div>

      <ScrollRow innerRef={innerRef}>
        {deals.map((p) => (
          <div key={p.id} className="shrink-0 w-44 md:w-52 snap-start">
            <MiniProductCard product={p} />
          </div>
        ))}
      </ScrollRow>
    </section>
  );
};

const FeaturedGrid = () => {
  const { products } = useProducts();
  const ref = useRef(null);

  const featured = [...products]
    .sort((a, b) => (b.rating || 0) - (a.rating || 0))
    .slice(0, 8);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current.children,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          duration: 0.5,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }
      );
    }, ref);
    return () => ctx.revert();
  }, [featured.length]);

  return (
    <section className="w-full max-w-7xl mx-auto px-4 mt-12">
      <div className="flex items-end justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
          <Icon name="star" size={24} filled className="inline mr-1 text-yellow-500" /> Featured Products
        </h2>
        <Link
          to="/products"
          className="text-blue-600 dark:text-blue-400 text-sm font-medium hover:underline"
        >
          See all →
        </Link>
      </div>
      <div ref={ref} className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {featured.map((p) => (
          <MiniProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
};

const ScrollRow = ({ children, innerRef }) => {
  const scrollerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateArrows = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const overflow = el.scrollWidth > el.clientWidth + 4;
    const atLeft = el.scrollLeft <= 4;
    const atRight = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    setCanScrollLeft(overflow && !atLeft);
    setCanScrollRight(overflow && !atRight);
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    updateArrows();
    el.addEventListener('scroll', updateArrows, { passive: true });

    const ro = new ResizeObserver(updateArrows);
    ro.observe(el);

    return () => {
      el.removeEventListener('scroll', updateArrows);
      ro.disconnect();
    };
  }, [updateArrows, children]);

  const scrollByAmount = (dir) => {
    if (!scrollerRef.current) return;
    const amount = scrollerRef.current.clientWidth * 0.8;
    scrollerRef.current.scrollBy({ left: dir * amount, behavior: 'smooth' });
  };

  return (
    <div className="relative group/row">
      {canScrollLeft && (
        <button
          onClick={() => scrollByAmount(-1)}
          aria-label="Scroll left"
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 z-10 w-10 h-10 rounded-full bg-white dark:bg-gray-800 shadow-lg border border-gray-100 dark:border-gray-700 items-center justify-center text-gray-700 dark:text-gray-200 flex hover:bg-gray-50 dark:hover:bg-gray-700 transition cursor-pointer"
        >
          <Icon name="chevron_left" size={20} />
        </button>
      )}

      <div
        ref={scrollerRef}
        className="flex gap-4 overflow-x-auto pb-3 scroll-smooth snap-x snap-mandatory no-scrollbar"
      >
        <div ref={innerRef} className="flex gap-4">
          {children}
        </div>
      </div>

      {canScrollRight && (
        <button
          onClick={() => scrollByAmount(1)}
          aria-label="Scroll right"
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 z-10 w-10 h-10 rounded-full bg-white dark:bg-gray-800 shadow-lg border border-gray-100 dark:border-gray-700 items-center justify-center text-gray-700 dark:text-gray-200 flex hover:bg-gray-50 dark:hover:bg-gray-700 transition cursor-pointer"
        >
          <Icon name="chevron_right" size={20} />
        </button>
      )}
    </div>
  );
};

const RecentlyViewed = () => {
  const { products } = useProducts();
  const { recentIds } = useRecentlyViewed();
  const innerRef = useRef(null);

  const recent = recentIds
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean)
    .slice(0, 12);

  useEffect(() => {
    if (!innerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        innerRef.current.children,
        { x: 40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          stagger: 0.06,
          duration: 0.5,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }
      );
    }, innerRef);
    return () => ctx.revert();
  }, [recent.length]);

  if (recent.length === 0) return null;

  return (
    <section className="w-full max-w-7xl mx-auto px-4 mt-12">
      <div className="flex items-end justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
          <Icon name="history" size={24} className="inline mr-1 text-gray-500 dark:text-gray-400" /> Recently Viewed
        </h2>
        <Link
          to="/products"
          className="text-blue-600 dark:text-blue-400 text-sm font-medium hover:underline"
        >
          See all →
        </Link>
      </div>

      <ScrollRow innerRef={innerRef}>
        {recent.map((p) => (
          <div key={p.id} className="shrink-0 w-44 md:w-52 lg:w-59 snap-start">
            <MiniProductCard product={p} />
          </div>
        ))}
      </ScrollRow>
    </section>
  );
};

const ActiveOffers = () => {
  const { coupons } = useCoupons();
  const activeCoupons = Object.values(coupons).filter((c) => c.active);

  if (activeCoupons.length === 0) return null;

  return (
    <section className="w-full max-w-7xl mx-auto px-4 mt-12">
      <div className="flex items-end justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
          <Icon name="redeem" size={24} className="inline mr-1 text-purple-500" /> Active Offers
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {activeCoupons.map((c) => (
          <div
            key={c.code}
            className="relative overflow-hidden bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-700 text-white rounded-2xl p-5 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all"
          >
            <div className="absolute -top-8 -right-8 w-24 h-24 bg-white/10 rounded-full" />
            <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-white/10 rounded-full" />

            <div className="relative">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">
                  <Icon
                    name={c.type === 'shipping' ? 'local_shipping' : c.type === 'flat' ? 'sell' : 'celebration'}
                    size={24}
                    filled
                  />
                </span>
                <span className="text-xs uppercase tracking-wider font-bold bg-white/20 px-2 py-0.5 rounded">
                  {c.type === 'shipping'
                    ? 'Free Shipping'
                    : c.type === 'flat'
                    ? `$${c.value} Off`
                    : `${c.value}% Off`}
                </span>
              </div>

              <p className="text-sm text-white/90 mb-3">{c.label}</p>

              <div className="flex items-center gap-2 bg-white/15 backdrop-blur-sm rounded-lg p-2 border border-white/20 border-dashed">
                <span className="font-mono font-bold text-lg tracking-wider flex-grow text-center">
                  {c.code}
                </span>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(c.code);
                  }}
                  className="bg-white text-blue-600 text-xs font-bold px-3 py-1.5 rounded-md hover:bg-gray-100 transition"
                  title="Copy code"
                >
                  Copy
                </button>
              </div>

              <p className="text-[10px] text-white/70 mt-2 text-center">
                Apply at checkout
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const Home = () => {
  return (
    <div className="pb-16">
      <HeroCarousel />
      <CategoryTiles />
      <DealsRow />
      <FeaturedGrid />
      <RecentlyViewed />
      <ActiveOffers />
    </div>
  );
};

export default Home;