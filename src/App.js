import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Cart from './components/Cart';
import Home from './pages/Home';
import Order from './pages/Order';
import Admin from './pages/Admin';
import Login from './pages/Login';
import OrderHistory from './pages/OrderHistory';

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
                <Route path="/admin" element={<Admin />} />
              </Routes>
            </>
          } />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}
