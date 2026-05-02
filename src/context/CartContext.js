import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

const DEFAULT_PRODUCTS = [
  { id: 1, name: 'Ragi Laddu', category: 'Snacks', price: 180, emoji: '🟤', img: '/ragi-laddu.jpg', desc: 'Traditional finger millet sweet balls' },
  { id: 2, name: 'Jowar Murukku', category: 'Snacks', price: 120, emoji: '🌀', desc: 'Crispy sorghum spirals, lightly spiced' },
  { id: 3, name: 'Bajra Chikki', category: 'Snacks', price: 100, emoji: '🍫', desc: 'Pearl millet jaggery brittle' },
  { id: 4, name: 'Foxtail Millet Idli Mix', category: 'Ready Mixes', price: 220, emoji: '🫙', desc: 'Just add water, steam and serve' },
  { id: 5, name: 'Kodo Millet Dosa Mix', category: 'Ready Mixes', price: 200, emoji: '🥞', desc: 'Crispy dosas in minutes' },
  { id: 6, name: 'Little Millet Upma Mix', category: 'Ready Mixes', price: 190, emoji: '🍲', desc: 'Wholesome breakfast in a pack' },
  { id: 7, name: 'Organic Foxtail Millet', category: 'Organic Grains', price: 150, emoji: '🌾', desc: '500g - Stone-milled, unpolished' },
  { id: 8, name: 'Organic Barnyard Millet', category: 'Organic Grains', price: 160, emoji: '🌿', desc: '500g - Rich in iron and fibre' },
  { id: 9, name: 'Organic Proso Millet', category: 'Organic Grains', price: 140, emoji: '🫘', desc: '500g - High protein grain' },
];

function load(key, fallback) {
  try {
    const v = localStorage.getItem(key);
    if (!v) return fallback;
    const parsed = JSON.parse(v);
    return parsed !== null && parsed !== undefined ? parsed : fallback;
  } catch { return fallback; }
}

function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => load('cart', []));
  const [cartOpen, setCartOpen] = useState(false);
  const [orders, setOrders] = useState(() => load('orders', []));
  const [products, setProducts] = useState(() => load('products', DEFAULT_PRODUCTS));

  useEffect(() => { save('cart', cart); }, [cart]);
  useEffect(() => { save('orders', orders); }, [orders]);
  useEffect(() => { save('products', products); }, [products]);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
    setCartOpen(true);
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(i => i.id !== id));

  const updateQty = (id, qty) => {
    if (qty < 1) return removeFromCart(id);
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty } : i));
  };

  const addProduct = (product) => setProducts(prev => [...prev, { ...product, id: Date.now(), price: Number(product.price) }]);
  const removeProduct = (id) => setProducts(prev => prev.filter(p => p.id !== id));

  const syncToSheet = (order) => {
    const url = process.env.REACT_APP_GOOGLE_SHEET_URL;
    if (url && url !== 'paste_your_apps_script_url_here') {
      fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(order) }).catch(() => {});
    }
  };

  const updateOrderStatus = (id, status) => {
    setOrders(prev => {
      const updated = prev.map(o => o.id === id ? {
        ...o, status,
        [`${status.toLowerCase()}At`]: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
      } : o);
      save('orders', updated);
      const changedOrder = updated.find(o => o.id === id);
      if (changedOrder) syncToSheet(changedOrder);
      return updated;
    });
  };

  const saveOrder = (form, cartItems, cartTotal) => {
    const now = new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
    const newOrder = {
      id: Date.now(),
      orderName: 'ORD-' + Date.now().toString().slice(-6),
      name: form.name, phone: form.phone, email: form.email,
      address: form.address, notes: form.notes,
      items: cartItems, total: cartTotal,
      date: now, placedAt: now,
      status: 'Placed',
    };
    setOrders(prev => {
      const updated = [newOrder, ...prev];
      save('orders', updated);
      return updated;
    });
    syncToSheet(newOrder);
  };

  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <CartContext.Provider value={{ cart, setCart, addToCart, removeFromCart, updateQty, total, cartOpen, setCartOpen, orders, saveOrder, updateOrderStatus, products, addProduct, removeProduct }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
