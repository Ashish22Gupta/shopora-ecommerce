// import { useState, useEffect, useRef, useMemo } from 'react';
// import ProductCard from './ProductCard';
// import FilterPanel from './FilterPanel';
// import { useProducts } from '../context/ProductContext';
// import { getDiscount } from '../data/products';
// import gsap from 'gsap';

// const ProductGrid = ({ initialSearch = '', initialCategory = 'All' }) => {
//   const { products } = useProducts();

//   const [searchTerm, setSearchTerm] = useState(initialSearch);
//   const [selectedCategory, setSelectedCategory] = useState(initialCategory);
//   const [sortBy, setSortBy] = useState('newest');
//   const [showMobileFilters, setShowMobileFilters] = useState(false);

//   const maxProductPrice = Math.max(...products.map((p) => p.price), 100);

//   const [filters, setFilters] = useState({
//     minPrice: 0,
//     maxPrice: maxProductPrice,
//     minRating: 0,
//     inStockOnly: false,
//     onSaleOnly: false,
//   });

//   useEffect(() => { setSearchTerm(initialSearch); }, [initialSearch]);
//   useEffect(() => { setSelectedCategory(initialCategory); }, [initialCategory]);

//   const gridRef = useRef(null);

//   const categoriesWithCount = useMemo(() => {
//     const map = new Map();
//     products.forEach((p) => {
//       const c = p.category || 'Uncategorized';
//       map.set(c, (map.get(c) || 0) + 1);
//     });
//     return [
//       { name: 'All', count: products.length },
//       ...Array.from(map.entries())
//         .sort((a, b) => a[0].localeCompare(b[0]))
//         .map(([name, count]) => ({ name, count })),
//     ];
//   }, [products]);

//   const filteredProducts = useMemo(() => {
//     let list = products.filter((product) => {
//       const name = (product.name || '').toLowerCase();
//       const matchesSearch = name.includes(searchTerm.toLowerCase().trim());
//       const matchesCategory =
//         selectedCategory === 'All' || product.category === selectedCategory;
//       const matchesPrice =
//         product.price >= filters.minPrice && product.price <= filters.maxPrice;
//       const matchesRating = (product.rating || 0) >= filters.minRating;
//       const matchesStock = !filters.inStockOnly || product.stock > 0;
//       const matchesSale = !filters.onSaleOnly || getDiscount(product) > 0;

//       return (
//         matchesSearch &&
//         matchesCategory &&
//         matchesPrice &&
//         matchesRating &&
//         matchesStock &&
//         matchesSale
//       );
//     });

//     switch (sortBy) {
//       case 'price-low': list = [...list].sort((a, b) => a.price - b.price); break;
//       case 'price-high': list = [...list].sort((a, b) => b.price - a.price); break;
//       case 'rating': list = [...list].sort((a, b) => (b.rating || 0) - (a.rating || 0)); break;
//       case 'name': list = [...list].sort((a, b) => a.name.localeCompare(b.name)); break;
//       default: break;
//     }
//     return list;
//   }, [products, searchTerm, selectedCategory, sortBy, filters]);

//   useEffect(() => {
//     if (!gridRef.current) return;
//     const ctx = gsap.context(() => {
//       gsap.fromTo(
//         gridRef.current.children,
//         { opacity: 0, y: 20 },
//         {
//           opacity: 1,
//           y: 0,
//           stagger: 0.04,
//           duration: 0.4,
//           ease: 'power2.out',
//           clearProps: 'transform,opacity',
//         }
//       );
//     }, gridRef);
//     return () => ctx.revert();
//   }, [filteredProducts]);

//   return (
//     <div className="w-full max-w-7xl mx-auto px-4 py-8">
//       <div className="mb-6">
//         <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100">
//           {selectedCategory === 'All' ? 'All Products' : selectedCategory}
//         </h1>
//         <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm">
//           {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
//           {searchTerm && ` matching "${searchTerm}"`}
//         </p>
//       </div>

//       <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 mb-6">
//         <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
//           <div className="flex gap-2 overflow-x-auto w-full lg:w-auto pb-1 -mb-1">
//             {categoriesWithCount.map(({ name, count }) => {
//               const active = selectedCategory === name;
//               return (
//                 <button
//                   key={name}
//                   onClick={() => setSelectedCategory(name)}
//                   className={`group flex items-center gap-2 px-4 py-2 rounded-full font-medium whitespace-nowrap text-sm transition-all border ${
//                     active
//                       ? 'bg-blue-600 text-white border-blue-600 shadow-md'
//                       : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 border-gray-200 dark:border-gray-600 hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400'
//                   }`}
//                 >
//                   <span>{name}</span>
//                   <span className={`text-xs font-bold px-1.5 py-0.5 rounded-full ${
//                     active
//                       ? 'bg-white/25 text-white'
//                       : 'bg-gray-100 dark:bg-gray-600 text-gray-500 dark:text-gray-300 group-hover:bg-blue-50 group-hover:text-blue-600'
//                   }`}>
//                     {count}
//                   </span>
//                 </button>
//               );
//             })}
//           </div>

//           <div className="flex items-center gap-2 shrink-0">
//             <button
//               onClick={() => setShowMobileFilters((v) => !v)}
//               className="lg:hidden flex items-center gap-1.5 px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-sm font-medium text-gray-700 dark:text-gray-200"
//             >
//               <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L14 13.414V19a1 1 0 01-1.447.894l-4-2A1 1 0 018 17v-3.586L3.293 6.707A1 1 0 013 6V4z" />
//               </svg>
//               Filters
//             </button>
//             <label className="text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap">
//               Sort by
//             </label>
//             <select
//               value={sortBy}
//               onChange={(e) => setSortBy(e.target.value)}
//               className="px-3 py-2 rounded-lg bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-sm text-gray-800 dark:text-gray-100 outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
//             >
//               <option value="newest">Newest</option>
//               <option value="price-low">Price: Low → High</option>
//               <option value="price-high">Price: High → Low</option>
//               <option value="rating">Top Rated</option>
//               <option value="name">Name A–Z</option>
//             </select>
//           </div>
//         </div>

//         {searchTerm && (
//           <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-700 flex items-center gap-2 flex-wrap">
//             <span className="text-xs text-gray-500 dark:text-gray-400">Active search:</span>
//             <button
//               onClick={() => setSearchTerm('')}
//               className="flex items-center gap-1 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-medium px-3 py-1 rounded-full hover:bg-blue-100 dark:hover:bg-blue-900/50 transition"
//             >
//               "{searchTerm}" <span className="font-bold">×</span>
//             </button>
//           </div>
//         )}
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6">
//         <aside className={`${showMobileFilters ? 'block' : 'hidden'} lg:block`}>
//           <FilterPanel
//             products={products}
//             filters={filters}
//             setFilters={setFilters}
//           />
//         </aside>

//         <div
//           ref={gridRef}
//           className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6"
//         >
//           {filteredProducts.length > 0 ? (
//             filteredProducts.map((product) => (
//               <ProductCard key={product.id} product={product} />
//             ))
//           ) : (
//             <div className="col-span-full text-center py-20">
//               <div className="text-6xl mb-4">🔍</div>
//               <h3 className="text-2xl font-bold text-gray-400">No products found</h3>
//               <p className="text-gray-400 mt-2">
//                 Try adjusting your filters or search.
//               </p>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProductGrid;


import { useState, useEffect, useRef, useMemo } from 'react';
import ProductCard from './ProductCard';
import FilterPanel from './FilterPanel';
import { useProducts } from '../context/ProductContext';
import { getDiscount } from '../data/products';
import gsap from 'gsap';

const ProductGrid = ({ initialSearch = '', initialCategory = 'All' }) => {
  const { products } = useProducts();

  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState('newest');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const maxProductPrice = Math.max(...products.map((p) => p.price), 100);

  const [filters, setFilters] = useState({
    minPrice: 0,
    maxPrice: maxProductPrice,
    minRating: 0,
    inStockOnly: false,
    onSaleOnly: false,
  });

  useEffect(() => { setSearchTerm(initialSearch); }, [initialSearch]);
  useEffect(() => { setSelectedCategory(initialCategory); }, [initialCategory]);

  const gridRef = useRef(null);
  const pillsContainerRef = useRef(null);

  const categoriesWithCount = useMemo(() => {
    const map = new Map();
    products.forEach((p) => {
      const c = p.category || 'Uncategorized';
      map.set(c, (map.get(c) || 0) + 1);
    });
    return [
      { name: 'All', count: products.length },
      ...Array.from(map.entries())
        .sort((a, b) => a[0].localeCompare(b[0]))
        .map(([name, count]) => ({ name, count })),
    ];
  }, [products]);

  const filteredProducts = useMemo(() => {
    let list = products.filter((product) => {
      const name = (product.name || '').toLowerCase();
      const matchesSearch = name.includes(searchTerm.toLowerCase().trim());
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;
      const matchesPrice =
        product.price >= filters.minPrice && product.price <= filters.maxPrice;
      const matchesRating = (product.rating || 0) >= filters.minRating;
      const matchesStock = !filters.inStockOnly || product.stock > 0;
      const matchesSale = !filters.onSaleOnly || getDiscount(product) > 0;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesPrice &&
        matchesRating &&
        matchesStock &&
        matchesSale
      );
    });

    switch (sortBy) {
      case 'price-low': list = [...list].sort((a, b) => a.price - b.price); break;
      case 'price-high': list = [...list].sort((a, b) => b.price - a.price); break;
      case 'rating': list = [...list].sort((a, b) => (b.rating || 0) - (a.rating || 0)); break;
      case 'name': list = [...list].sort((a, b) => a.name.localeCompare(b.name)); break;
      default: break;
    }
    return list;
  }, [products, searchTerm, selectedCategory, sortBy, filters]);

  useEffect(() => {
    if (!gridRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        gridRef.current.children,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.04,
          duration: 0.4,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }
      );
    }, gridRef);
    return () => ctx.revert();
  }, [filteredProducts]);

  useEffect(() => {
    if (!pillsContainerRef.current) return;

    const container = pillsContainerRef.current;
    const activePill = container.querySelector('[data-active="true"]');

    if (!activePill) return;

    const containerRect = container.getBoundingClientRect();
    const pillRect = activePill.getBoundingClientRect();

    const scrollLeft =
      container.scrollLeft +
      (pillRect.left - containerRect.left) -
      containerRect.width / 2 +
      pillRect.width / 2;

    container.scrollTo({ left: scrollLeft, behavior: 'smooth' });
  }, [selectedCategory]);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100">
          {selectedCategory === 'All' ? 'All Products' : selectedCategory}
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm">
          {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
          {searchTerm && ` matching "${searchTerm}"`}
        </p>
      </div>

      <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 mb-6">
        <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
          <div
            ref={pillsContainerRef}
            className="flex gap-2 overflow-x-auto w-full lg:w-auto pb-1 -mb-1 no-scrollbar scroll-smooth"
          >
            {categoriesWithCount.map(({ name, count }) => {
              const active = selectedCategory === name;
              return (
                <button
                  key={name}
                  data-active={active}
                  onClick={() => setSelectedCategory(name)}
                  className={`group flex items-center gap-2 px-4 py-2 rounded-full font-medium whitespace-nowrap text-sm transition-all border ${
                    active
                      ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                      : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 border-gray-200 dark:border-gray-600 hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400'
                  }`}
                >
                  <span>{name}</span>
                  <span className={`text-xs font-bold px-1.5 py-0.5 rounded-full ${
                    active
                      ? 'bg-white/25 text-white'
                      : 'bg-gray-100 dark:bg-gray-600 text-gray-500 dark:text-gray-300 group-hover:bg-blue-50 group-hover:text-blue-600'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setShowMobileFilters((v) => !v)}
              className="lg:hidden flex items-center gap-1.5 px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-sm font-medium text-gray-700 dark:text-gray-200"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L14 13.414V19a1 1 0 01-1.447.894l-4-2A1 1 0 018 17v-3.586L3.293 6.707A1 1 0 013 6V4z" />
              </svg>
              Filters
            </button>
            <label className="text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap">
              Sort by
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 rounded-lg bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-sm text-gray-800 dark:text-gray-100 outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer w-full"
            >
              <option value="newest">Newest</option>
              <option value="price-low">Price: Low → High</option>
              <option value="price-high">Price: High → Low</option>
              <option value="rating">Top Rated</option>
              <option value="name">Name A–Z</option>
            </select>
          </div>
        </div>

        {searchTerm && (
          <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-700 flex items-center gap-2 flex-wrap">
            <span className="text-xs text-gray-500 dark:text-gray-400">Active search:</span>
            <button
              onClick={() => setSearchTerm('')}
              className="flex items-center gap-1 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-medium px-3 py-1 rounded-full hover:bg-blue-100 dark:hover:bg-blue-900/50 transition"
            >
              "{searchTerm}" <span className="font-bold">×</span>
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6">
        <aside className={`${showMobileFilters ? 'block' : 'hidden'} lg:block`}>
          <FilterPanel
            products={products}
            filters={filters}
            setFilters={setFilters}
          />
        </aside>

        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6"
        >
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <div className="col-span-full text-center py-20">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-bold text-gray-400">No products found</h3>
              <p className="text-gray-400 mt-2">
                Try adjusting your filters or search.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductGrid;
