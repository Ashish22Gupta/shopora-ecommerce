import { useState } from 'react';

const FilterPanel = ({ products, filters, setFilters }) => {
  const maxPrice = Math.max(...products.map((p) => p.price), 100);
  const minPrice = 0;

  const clearAll = () => {
    setFilters({
      minPrice,
      maxPrice,
      minRating: 0,
      inStockOnly: false,
      onSaleOnly: false,
    });
  };

  const hasActiveFilters =
    filters.minPrice > minPrice ||
    filters.maxPrice < maxPrice ||
    filters.minRating > 0 ||
    filters.inStockOnly ||
    filters.onSaleOnly;

  return (
    <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 sticky top-30">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100">
          Filters
        </h3>
        {hasActiveFilters && (
          <button
            onClick={clearAll}
            className="text-xs text-blue-600 dark:text-blue-400 hover:underline font-medium"
          >
            Clear all
          </button>
        )}
      </div>

      <div className="mb-6">
        <h4 className="text-sm font-bold text-gray-700 dark:text-gray-300 mb-3">
          Price Range
        </h4>
        <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 mb-2">
          <span>${filters.minPrice}</span>
          <span>${filters.maxPrice}</span>
        </div>
        <input
          type="range"
          min={minPrice}
          max={maxPrice}
          step={5}
          value={filters.maxPrice}
          onChange={(e) =>
            setFilters((f) => ({ ...f, maxPrice: Number(e.target.value) }))
          }
          className="w-full accent-blue-600"
        />
        <input
          type="range"
          min={minPrice}
          max={maxPrice}
          step={5}
          value={filters.minPrice}
          onChange={(e) =>
            setFilters((f) => ({
              ...f,
              minPrice: Math.min(Number(e.target.value), f.maxPrice),
            }))
          }
          className="w-full accent-blue-600"
        />
      </div>

      <div className="mb-6">
        <h4 className="text-sm font-bold text-gray-700 dark:text-gray-300 mb-3">
          Customer Rating
        </h4>
        <div className="space-y-2">
          {[4, 3, 2, 0].map((r) => (
            <label
              key={r}
              className="flex items-center gap-2 cursor-pointer text-sm text-gray-700 dark:text-gray-300"
            >
              <input
                type="radio"
                name="rating"
                checked={filters.minRating === r}
                onChange={() => setFilters((f) => ({ ...f, minRating: r }))}
                className="accent-blue-600"
              />
              {r === 0 ? (
                <span>All ratings</span>
              ) : (
                <span className="flex items-center gap-1">
                  <span className="text-yellow-500">
                    {'★'.repeat(r)}
                    <span className="text-gray-300 dark:text-gray-600">
                      {'★'.repeat(5 - r)}
                    </span>
                  </span>
                  <span className="text-xs text-gray-500">& up</span>
                </span>
              )}
            </label>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <h4 className="text-sm font-bold text-gray-700 dark:text-gray-300 mb-3">
          Availability
        </h4>
        <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-700 dark:text-gray-300 mb-2">
          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={(e) =>
              setFilters((f) => ({ ...f, inStockOnly: e.target.checked }))
            }
            className="accent-blue-600"
          />
          In stock only
        </label>
        <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-700 dark:text-gray-300">
          <input
            type="checkbox"
            checked={filters.onSaleOnly}
            onChange={(e) =>
              setFilters((f) => ({ ...f, onSaleOnly: e.target.checked }))
            }
            className="accent-blue-600"
          />
          On sale
        </label>
      </div>
    </div>
  );
};

export default FilterPanel;