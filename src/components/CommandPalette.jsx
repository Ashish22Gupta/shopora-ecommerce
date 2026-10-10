import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';

const CommandPalette = ({ isOpen, onClose, products = [] }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const paletteRef = useRef(null);
  const backdropRef = useRef(null);
  const navigate = useNavigate();

  const filteredProducts = products
    .filter((p) =>
      (p.name || '').toLowerCase().includes(query.toLowerCase().trim())
    )
    .slice(0, 20);

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');

    const ctx = gsap.context(() => {
      gsap.to(backdropRef.current, { opacity: 1, duration: 0.2 });
      gsap.fromTo(
        paletteRef.current,
        { scale: 0.95, opacity: 0, y: -20 },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 0.3,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }
      );
    });

    const focusTimer = setTimeout(() => inputRef.current?.focus(), 50);

    return () => {
      ctx.revert();
      clearTimeout(focusTimer);
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleSelect = (productId) => {
    onClose();
    navigate(`/products/${productId}`);
  };

  if (!isOpen) return null;

  return (
    <div
      ref={backdropRef}
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] flex items-start justify-center pt-[15vh] px-4 opacity-0"
      onClick={(e) => e.target === backdropRef.current && onClose()}
    >
      <div
        ref={paletteRef}
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[60vh]"
      >
        <div className="flex items-center border-b border-gray-100 dark:border-gray-700 px-4">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products..."
            className="w-full py-4 px-3 text-lg bg-transparent outline-none text-gray-800 dark:text-gray-100 placeholder-gray-400"
          />
          <kbd className="hidden sm:inline-block bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 text-xs font-mono px-2 py-1 rounded">
            ESC
          </kbd>
        </div>

        <div className="overflow-y-auto p-2 flex-grow">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <button
                key={product.id}
                onClick={() => handleSelect(product.id)}
                className="w-full flex items-center gap-4 p-3 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors text-left group"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-10 h-10 rounded-lg object-cover"
                />
                <div className="flex-grow">
                  <p className="font-semibold text-gray-800 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                    {product.name}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {product.category} • ${product.price}
                  </p>
                </div>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            ))
          ) : (
            <div className="text-center py-10 text-gray-400">
              {query ? `No products found for "${query}"` : 'Start typing to search…'}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;