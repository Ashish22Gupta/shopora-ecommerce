import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import Icon from './Icon';

const BADGE_OPTIONS = [
  { value: '', label: 'No badge' },
  { value: 'Best Seller', label: 'Best Seller' },
  { value: 'Trending', label: 'Trending' },
  { value: 'Deal', label: 'Deal' },
  { value: 'Top Rated', label: 'Top Rated' },
  { value: 'Hot', label: 'Hot' },
  { value: 'Low Stock', label: 'Low Stock' },
];

const EditProductModal = ({ isOpen, onClose, product, onSave }) => {
  const modalRef = useRef(null);
  const backdropRef = useRef(null);

  const [formData, setFormData] = useState(() => ({
    name: product?.name || '',
    price: product?.price?.toString() || '',
    originalPrice: product?.originalPrice?.toString() || '',
    category: product?.category || 'Electronics',
    stock: product?.stock?.toString() || '',
    image: product?.image || '',
    description: product?.description || '',
    badge: product?.badge || '',
  }));

  const [additionalImages, setAdditionalImages] = useState(() => {
    const imgs = Array.isArray(product?.images) ? product.images : [];
    const primary = product?.image || '';
    const extras = imgs.filter((u) => u && u !== primary);
    return extras.length > 0 ? extras : [''];
  });

  useEffect(() => {
    if (!isOpen) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(backdropRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3 });
      gsap.fromTo(
        modalRef.current,
        { scale: 0.85, opacity: 0, y: 40 },
        {
          scale: 1, opacity: 1, y: 0, duration: 0.4,
          ease: 'back.out(1.7)', clearProps: 'transform,opacity',
        }
      );
    });
    return () => ctx.revert();
  }, [isOpen]);

  // ─── Lock background scroll while modal is open ───────────────
  useEffect(() => {
    if (!isOpen) return;
    const scrollY = window.scrollY;
    document.body.style.top = `-${scrollY}px`;
    document.body.classList.add('no-scroll');
    return () => {
      document.body.classList.remove('no-scroll');
      document.body.style.top = '';
      window.scrollTo(0, scrollY);
    };
  }, [isOpen]);

  if (!isOpen || !product) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAdditionalChange = (index, value) => {
    setAdditionalImages((prev) => {
      const next = [...prev];
      next[index] = value;
      return next;
    });
  };

  const addAdditionalImageField = () => {
    setAdditionalImages((prev) => [...prev, '']);
  };

  const removeAdditionalImageField = (index) => {
    setAdditionalImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const price = parseFloat(formData.price);
    const originalPrice = formData.originalPrice
      ? parseFloat(formData.originalPrice)
      : price;

    const primaryImage = formData.image.trim();
    const extras = additionalImages
      .map((u) => (u || '').trim())
      .filter(Boolean);

    const allImages = primaryImage ? [primaryImage, ...extras] : extras;
    const uniqueImages = Array.from(new Set(allImages));

    onSave(product.id, {
      name: formData.name.trim(),
      price,
      originalPrice,
      category: formData.category,
      stock: parseInt(formData.stock, 10),
      image: uniqueImages[0] || product.image,
      images: uniqueImages.length > 0 ? uniqueImages : [product.image],
      description: formData.description.trim(),
      badge: formData.badge || null,
    });
    onClose();
  };

  const inputClass =
    'w-full px-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none';
  const labelClass = 'block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1';

  return (
    <div
      ref={backdropRef}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[70] p-4"
      onClick={(e) => e.target === backdropRef.current && onClose()}
    >
      <div
        ref={modalRef}
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-lg p-6 max-h-[90vh] overflow-y-auto"
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
            Edit Product
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 text-2xl font-bold"
            aria-label="Close"
          >
            <Icon name="close" size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className={labelClass}>Product Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Price ($)</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                required
                step="0.01"
                min="0"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Original Price ($)</label>
              <input
                type="number"
                name="originalPrice"
                value={formData.originalPrice}
                onChange={handleChange}
                step="0.01"
                min="0"
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Stock</label>
              <input
                type="number"
                name="stock"
                value={formData.stock}
                onChange={handleChange}
                required
                min="0"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="Electronics">Electronics</option>
                <option value="Accessories">Accessories</option>
                <option value="Clothing">Clothing</option>
                <option value="Home">Home</option>
              </select>
            </div>
          </div>

          <div>
            <label className={labelClass}>Badge (Optional)</label>
            <select
              name="badge"
              value={formData.badge}
              onChange={handleChange}
              className={inputClass}
            >
              {BADGE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Shows on the product card as a colored pill (e.g. "Best Seller", "Deal").
            </p>
          </div>

          <div>
            <label className={labelClass}>Primary Image URL</label>
            <input
              type="url"
              name="image"
              value={formData.image}
              onChange={handleChange}
              className={inputClass}
              placeholder="https://..."
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Used as the card thumbnail and the first image in the gallery.
            </p>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className={labelClass + ' mb-0'}>
                Additional Images (Optional)
              </label>
              <button
                type="button"
                onClick={addAdditionalImageField}
                className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
              >
                <Icon name="add" size={14} />
                Add image
              </button>
            </div>

            <div className="space-y-2">
              {additionalImages.map((url, index) => (
                <div key={index} className="flex items-center gap-2">
                  <input
                    type="url"
                    value={url}
                    onChange={(e) =>
                      handleAdditionalChange(index, e.target.value)
                    }
                    className={inputClass}
                    placeholder={`Additional image ${index + 1} URL`}
                  />
                  {additionalImages.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeAdditionalImageField(index)}
                      className="shrink-0 w-9 h-9 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 flex items-center justify-center hover:bg-red-100 dark:hover:bg-red-900/40 transition"
                      aria-label="Remove image"
                    >
                      <Icon name="close" size={16} />
                    </button>
                  )}
                </div>
              ))}
            </div>

            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              These appear in the ImageGallery on the product page (swipe/click to view).
            </p>
          </div>

          <div>
            <label className={labelClass}>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows="3"
              className={`${inputClass} resize-none`}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition shadow-md mt-2"
          >
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditProductModal;