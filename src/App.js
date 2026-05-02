import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Cart from './components/Cart';
import Home from './pages/Home';
import Order from './pages/Order';
import Admin from './pages/Admin';
import Login from './pages/Login';
import OrderHistory from './pages/OrderHistory';
import About from './pages/About';
import Contact from './pages/Contact';

function AdminGuard() {
  const isAuth = localStorage.getItem('adminAuth') === 'true';
  return isAuth ? <Admin /> : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="*" element={
            <>
              <Navbar />
              <Cart />
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/order" element={<Order />} />
                <Route path="/order-history" element={<OrderHistory />} />
                <Route path="/admin" element={<AdminGuard />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
              </Routes>
            </>
          } />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}
