import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import gsap from 'gsap';

const CATEGORIES = ['All', 'Electronics', 'Accessories', 'Clothing', 'Home & Kitchen'];

const SearchBar = () => {
  const { products } = useProducts();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [isFocused, setIsFocused] = useState(false);
  const [highlight, setHighlight] = useState(-1);
  const wrapperRef = useRef(null);
  const dropdownRef = useRef(null);
  const inputRef = useRef(null);

  const suggestions = (() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const pool = category === 'All'
      ? products
      : products.filter((p) => p.category === category);

    const names = pool
      .filter((p) => (p.name || '').toLowerCase().includes(q))
      .slice(0, 5);

    const cats = Array.from(
      new Set(
        products
          .filter((p) => (p.category || '').toLowerCase().includes(q))
          .map((p) => p.category)
      )
    ).slice(0, 3);

    return [
      ...names.map((p) => ({
        type: 'product',
        id: p.id,
        label: p.name,
        image: p.image,
        meta: `${p.category} • $${p.price}`,
      })),
      ...cats.map((c) => ({
        type: 'category',
        label: c,
        meta: 'Category',
      })),
    ];
  })();

  useEffect(() => {
    const handleClick = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setIsFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlight((h) => Math.min(h + 1, suggestions.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlight((h) => Math.max(h - 1, -1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (highlight >= 0 && suggestions[highlight]) {
        handleSelect(suggestions[highlight]);
      } else {
        handleSubmit(e);
      }
    } else if (e.key === 'Escape') {
      setIsFocused(false);
      inputRef.current?.blur();
    }
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (category !== 'All') params.set('cat', category);
    const qs = params.toString();
    if (qs) {
      navigate(`/products?${qs}`);
      setIsFocused(false);
      setQuery('');
    }
  };

  const handleSelect = (suggestion) => {
    setIsFocused(false);
    setQuery('');
    if (suggestion.type === 'product') {
      navigate(`/products/${suggestion.id}`);
    } else {
      navigate(`/products?cat=${encodeURIComponent(suggestion.label)}`);
    }
  };

  useEffect(() => {
    if (isFocused && suggestions.length > 0 && dropdownRef.current) {
      gsap.fromTo(
        dropdownRef.current,
        { opacity: 0, y: -8 },
        { opacity: 1, y: 0, duration: 0.2, ease: 'power2.out', clearProps: 'transform,opacity' }
      );
    }
  }, [isFocused, suggestions.length]);

  const showDropdown = isFocused && suggestions.length > 0;

  return (
    <div ref={wrapperRef} className="relative grow max-w-2xl">
      <form onSubmit={handleSubmit}>
        <div
          className={`flex items-stretch bg-gray-100 dark:bg-gray-700 rounded-xl overflow-hidden border-2 transition-all ${
            isFocused
              ? 'border-blue-500 bg-white dark:bg-gray-800 shadow-lg ring-4 ring-blue-500/10'
              : 'border-transparent hover:border-gray-200 dark:hover:border-gray-600'
          }`}
        >
          <div className="hidden sm:flex items-center pl-3 pr-2 border-r border-gray-200 dark:border-gray-600">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="bg-transparent text-sm font-medium text-gray-600 dark:text-gray-300 outline-none cursor-pointer py-2 pr-1 max-w-27.5"
              aria-label="Category"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c} className="bg-white dark:bg-gray-800">
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="relative grow flex items-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className={`h-5 w-5 ml-3 transition-colors hidden sm:block ${
                isFocused ? 'text-blue-500' : 'text-gray-400'
              }`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setHighlight(-1);
              }}
              onFocus={() => setIsFocused(true)}
              onKeyDown={handleKeyDown}
              placeholder="Search for products, brands and more..."
              className="w-full pl-2 pr-3 py-2.5 bg-transparent outline-none text-gray-800 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 text-sm"
            />
          </div>

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white px-3 sm:px-4 md:px-6 flex items-center justify-center transition"
            aria-label="Search"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </button>
        </div>
      </form>

      {showDropdown && (
        <div
          ref={dropdownRef}
          className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-700 overflow-hidden z-50"
        >
          {suggestions.map((s, i) => (
            <button
              key={`${s.type}-${i}`}
              onMouseEnter={() => setHighlight(i)}
              onClick={() => handleSelect(s)}
              className={`w-full flex items-center gap-3 p-3 text-left transition ${
                highlight === i
                  ? 'bg-blue-50 dark:bg-blue-900/20'
                  : 'hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}
            >
              {s.type === 'product' ? (
                <img
                  src={s.image}
                  alt={s.label}
                  className="w-10 h-10 rounded-lg object-cover"
                />
              ) : (
                <div className="w-10 h-10 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center text-purple-600 dark:text-purple-400">
                  🏷
                </div>
              )}
              <div className="grow min-w-0">
                <p className="text-sm font-medium text-gray-800 dark:text-gray-100 line-clamp-1">
                  {s.label}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{s.meta}</p>
              </div>
              {s.type === 'product' && (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-gray-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              )}
            </button>
          ))}

          <button
            onClick={handleSubmit}
            className="w-full text-center py-2.5 text-xs font-semibold text-blue-600 dark:text-blue-400 bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition border-t border-gray-100 dark:border-gray-600"
          >
            See all results for "{query}"
          </button>
        </div>
      )}
    </div>
  );
};

export default SearchBar;