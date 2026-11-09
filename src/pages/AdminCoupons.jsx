import { useState } from 'react';
import { useCoupons } from '../context/CouponContext';
import { useToast } from '../context/ToastContext';

const AdminCoupons = () => {
  const { coupons, addCoupon, deleteCoupon, toggleCoupon } = useCoupons();
  const { addToast } = useToast();

  const [form, setForm] = useState({
    code: '',
    type: 'percent',
    value: '',
    label: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.code || !form.value) {
      addToast('Code and value required', 'error');
      return;
    }
    const label =
      form.label ||
      (form.type === 'percent'
        ? `${form.value}% off`
        : form.type === 'flat'
        ? `$${form.value} off`
        : 'Free shipping');

    const res = addCoupon({ ...form, label });
    if (res.ok) {
      addToast(res.message, 'success');
      setForm({ code: '', type: 'percent', value: '', label: '' });
    } else {
      addToast(res.message, 'error');
    }
  };

  const inputClass =
    'w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg outline-none text-sm text-gray-800 dark:text-gray-100 focus:ring-2 focus:ring-blue-500';

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-2">
        Coupon Management
      </h1>
      <p className="text-gray-500 dark:text-gray-400 mb-8">
        Create and manage discount codes
      </p>

      <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 mb-8">
        <h2 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-4">
          Add New Coupon
        </h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <input
            type="text"
            placeholder="CODE (e.g. SAVE30)"
            value={form.code}
            onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })}
            className={inputClass}
          />
          <select
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
            className={inputClass}
          >
            <option value="percent">Percent off</option>
            <option value="flat">Flat amount</option>
            <option value="shipping">Free shipping</option>
          </select>
          <input
            type="number"
            placeholder={form.type === 'percent' ? '10' : form.type === 'flat' ? '50' : '0'}
            value={form.value}
            onChange={(e) => setForm({ ...form, value: e.target.value })}
            min="0"
            className={inputClass}
          />
          <button
            type="submit"
            className="bg-blue-600 text-white font-bold px-4 rounded-lg hover:bg-blue-700 transition"
          >
            Add Coupon
          </button>
        </form>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
        <div className='overflow-y-scroll'>
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr className="text-left text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">
                <th className="px-5 py-3">Code</th>
                <th className="px-5 py-3">Label</th>
                <th className="px-5 py-3">Type</th>
                <th className="px-5 py-3">Value</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {Object.values(coupons).map((c) => (
                <tr
                  key={c.code}
                  className="border-t border-gray-100 dark:border-gray-700 text-sm"
                >
                  <td className="px-5 py-3 font-mono font-bold text-gray-800 dark:text-gray-100">
                    {c.code}
                  </td>
                  <td className="px-5 py-3 text-gray-600 dark:text-gray-300">
                    {c.label}
                  </td>
                  <td className="px-5 py-3 text-gray-600 dark:text-gray-300 capitalize">
                    {c.type}
                  </td>
                  <td className="px-5 py-3 text-gray-600 dark:text-gray-300">
                    {c.type === 'percent' ? `${c.value}%` : c.type === 'flat' ? `$${c.value}` : '—'}
                  </td>
                  <td className="px-5 py-3">
                    <span
                      className={`text-xs font-bold px-2 py-1 rounded-full ${
                        c.active
                          ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                          : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                      }`}
                    >
                      {c.active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-center space-x-2 flex justify-center">
                    <button
                      onClick={() => toggleCoupon(c.code)}
                      className="text-xs font-semibold text-blue-600 hover:underline"
                    >
                      {c.active ? 'Disable' : 'Enable'}
                    </button>
                    <button
                      onClick={() => {
                        if (window.confirm(`Delete coupon ${c.code}?`)) {
                          deleteCoupon(c.code);
                          addToast('Coupon deleted', 'success');
                        }
                      }}
                      className="text-xs font-semibold text-red-600 hover:underline"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminCoupons;