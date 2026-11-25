import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { ToastProvider } from './context/ToastContext';
import { ThemeProvider } from './context/ThemeContext';
import { ProductProvider } from './context/ProductContext';
import { RecentlyViewedProvider } from './context/RecentlyViewedContext';
import { WishlistProvider } from './context/WishlistContext';
import { OrderProvider } from './context/OrderContext';
import { CompareProvider } from './context/CompareContext';
import { ReviewProvider } from './context/ReviewContext';
import { CouponProvider } from './context/CouponContext';
import { AuthProvider } from './context/AuthContext';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';
import Orders from './pages/Orders';
import OrderDetails from './pages/OrderDetails';
import Wishlist from './pages/Wishlist';
import Compare from './pages/Compare';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import AdminDashboard from './pages/AdminDashboard';
import AdminCoupons from './pages/AdminCoupons';
import NotFound from './pages/NotFound';
import ScrollToTop from './components/ScrollToTop';
import Contact from './pages/Contact';
import Returns from './pages/Returns';
import Shipping from './pages/Shipping';
import About from './pages/About';
import Careers from './pages/Careers';
import AdminLogin from './pages/AdminLogin';
import ProtectedRoute from './components/ProtectedRoute';
import ReturnRequest from './pages/ReturnRequest';
import AdminReturns from './pages/AdminReturns';

function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <ProductProvider>
          <RecentlyViewedProvider>
            <WishlistProvider>
              <CompareProvider>
                <ReviewProvider>
                  <CouponProvider>
                    <OrderProvider>
                      <AuthProvider>
                        <CartProvider>
                          <BrowserRouter>
                            <ScrollToTop /> 
                            <Routes>
                              <Route path="/" element={<MainLayout />}>
                                <Route index element={<Home />} />
                                <Route path="products" element={<Products />} />
                                <Route path="products/:id" element={<ProductDetails />} />
                                <Route path="cart" element={<Cart />} />
                                <Route path="checkout" element={<Checkout />} />
                                <Route path="order-success/:id" element={<OrderSuccess />} />
                                <Route path="orders" element={<Orders />} />
                                <Route path="orders/:id" element={<OrderDetails />} />
                                <Route path="orders/:id/return" element={<ReturnRequest />} />
                                <Route path="wishlist" element={<Wishlist />} />
                                <Route path="compare" element={<Compare />} />
                                <Route path="login" element={<Login />} />
                                <Route path="register" element={<Register />} />
                                <Route path="profile" element={<Profile />} />
                                <Route path="contact" element={<Contact />} />
                                <Route path="returns" element={<Returns />} />
                                <Route path="shipping" element={<Shipping />} />
                                <Route path="careers" element={<Careers />} />
                                <Route path="about" element={<About />} />
                                <Route path="admin/returns" element={
                                    <ProtectedRoute>
                                      <AdminReturns/>
                                    </ProtectedRoute>
                                  }
                                />
                                <Route path="admin/login" element={<AdminLogin />} />
                                <Route path="admin" 
                                  element={
                                    <ProtectedRoute>
                                      <AdminDashboard />
                                    </ProtectedRoute>
                                  }
                                />
                                <Route path="admin/coupons"
                                  element={
                                    <ProtectedRoute>
                                      <AdminCoupons />
                                    </ProtectedRoute>
                                  }
                                />
                                <Route path="*" element={<NotFound />} />
                              </Route>
                            </Routes>
                          </BrowserRouter>
                        </CartProvider>
                      </AuthProvider>
                    </OrderProvider>
                  </CouponProvider>
                </ReviewProvider>
              </CompareProvider>
            </WishlistProvider>
          </RecentlyViewedProvider>
        </ProductProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;