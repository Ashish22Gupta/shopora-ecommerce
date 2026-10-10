import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from 'recharts';
import { useProducts } from '../context/ProductContext';
import { useToast } from '../context/ToastContext';
import AddProductModal from '../components/AddProductModal';
import ProductCard from '../components/ProductCard';
import EditProductModal from '../components/EditProductModal';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AdminDashboard = () => {
  const { products, addProduct, updateProduct, deleteProduct } = useProducts();
  const [editingProduct, setEditingProduct] = useState(null);
  const { addToast } = useToast();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const statsRef = useRef(null);
  const chartsRef = useRef(null);
  const navigate = useNavigate();
  const { user, logout, isAdmin } = useAuth();

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (statsRef.current) {
        gsap.fromTo(
          statsRef.current.children,
          { scale: 0.8, opacity: 0 },
          {
            scale: 1, opacity: 1, stagger: 0.1, duration: 0.6,
            ease: 'back.out(1.7)', clearProps: 'transform,opacity',
          }
        );
      }
      if (chartsRef.current) {
        gsap.fromTo(
          chartsRef.current.children,
          { y: 40, opacity: 0 },
          {
            y: 0, opacity: 1, stagger: 0.2, duration: 0.7,
            ease: 'power3.out', delay: 0.3, clearProps: 'transform,opacity',
          }
        );
      }
    });
    return () => ctx.revert();
  }, []);

  const totalProducts = products.length;
  const inStock = products.filter((p) => p.stock > 0).length;
  const outOfStock = products.filter((p) => p.stock === 0).length;
  const inventoryValue = products.reduce((sum, p) => sum + p.price * p.stock, 0);

  const stats = [
    { title: 'Total Products', value: totalProducts.toString(), color: 'bg-blue-500' },
    { title: 'In Stock', value: inStock.toString(), color: 'bg-green-500' },
    { title: 'Out of Stock', value: outOfStock.toString(), color: 'bg-red-500' },
    { title: 'Inventory Value', value: `$${inventoryValue.toFixed(0)}`, color: 'bg-purple-500' },
  ];

  const revenueData = [
    { name: 'Jan', revenue: 4000 }, { name: 'Feb', revenue: 3000 },
    { name: 'Mar', revenue: 5000 }, { name: 'Apr', revenue: 4500 },
    { name: 'May', revenue: 6000 }, { name: 'Jun', revenue: 7500 },
  ];

  const categoryMap = products.reduce((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + 1;
    return acc;
  }, {});
  const categoryData = Object.entries(categoryMap).map(([name, value]) => ({ name, value }));

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg border border-gray-100 dark:border-gray-700">
          <p className="text-sm font-bold text-gray-800 dark:text-gray-100">{label}</p>
          <p className="text-sm text-blue-600 dark:text-blue-400">${payload[0].value}</p>
        </div>
      );
    }
    return null;
  };

  const handleAddProduct = (newProduct) => {
    addProduct(newProduct);
    addToast('Product added successfully!', 'success');
  };

  const handleDeleteProduct = (id) => {
    deleteProduct(id);
    addToast('Product deleted', 'success');
  };

  return (
    <div className="w-full">
      <div className="bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300 text-center py-2 text-sm">
        🔒 Store Owner View — not visible to customers
      </div>

      <div className="w-full max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100">
              Admin Dashboard
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Signed in as <strong>{user?.email}</strong>
            </p>
          </div>
          <div className="flex gap-3 flex-wrap">
            <button
              onClick={() => navigate('/')}
              className="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-100 px-5 py-2.5 rounded-xl font-semibold hover:bg-gray-200 dark:hover:bg-gray-600 transition flex items-center gap-2"
            >
              ← Back to Store
            </button>
            <Link
              to="/admin/coupons"
              className="bg-purple-600 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-purple-700 transition shadow-md flex items-center gap-2"
            >
              🎟 Manage Coupons
            </Link>
             <button
                onClick={() => {
                  if (
                    window.confirm(
                      'Reset all products to the default list? This will discard all your changes (added/edited/deleted products) and cannot be undone.'
                    )
                  ) {
                    localStorage.removeItem('products');
                    localStorage.removeItem('productsVersion');
                    addToast('Products reset to defaults. Reloading...', 'info');
                    setTimeout(() => window.location.reload(), 600);
                  }
                }}
                className="bg-amber-500 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-amber-600 transition shadow-md flex items-center gap-2"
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
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                  />
                </svg>
                Reset Products
              </button>
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-blue-700 transition shadow-md flex items-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
              </svg>
              Add Product
            </button>
            <button
              onClick={() => {
                if (window.confirm('Logout from admin panel?')) {
                  logout();
                  navigate('/');
                }
              }}
              className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 px-5 py-2.5 rounded-xl font-semibold hover:bg-red-100 dark:hover:bg-red-900/40 transition flex items-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Logout
            </button>
          </div>
        </div>
        <div ref={statsRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700"
            >
              <div className={`w-12 h-12 ${stat.color} rounded-lg mb-4 flex items-center justify-center text-white font-bold text-xl`}>
                {stat.title.charAt(0)}
              </div>
              <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium">{stat.title}</h3>
              <p className="text-3xl font-bold text-gray-800 dark:text-gray-100 mt-2">{stat.value}</p>
            </div>
          ))}
        </div>

        <div ref={chartsRef} className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
          <div className="lg:col-span-2 bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700">
            <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-6">Revenue Over Time</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v}`} />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={3} dot={{ r: 5, fill: '#3b82f6' }} activeDot={{ r: 7 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700">
            <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-6">Products by Category</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={categoryData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={5} dataKey="value">
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <section className="mt-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
                Product Management
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                Hover a card and click the red button to delete.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onDelete={handleDeleteProduct}
                onEdit={(p) => setEditingProduct(p)}
              />
            ))}
          </div>
        </section>
      </div>

      <AddProductModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddProduct}
      />

      <EditProductModal
        isOpen={!!editingProduct}
        onClose={() => setEditingProduct(null)}
        product={editingProduct}
        onSave={(id, updates) => {
          updateProduct(id, updates);
          addToast('Product updated!', 'success');
        }}
      />
    </div>
  );
};

export default AdminDashboard;